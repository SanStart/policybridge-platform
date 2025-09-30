import { neon } from "@neondatabase/serverless"

// Get database URL from environment
const databaseUrl = process.env.DATABASE_URL

if (!databaseUrl) {
  throw new Error("DATABASE_URL environment variable is not set")
}

// Create SQL client with error handling
const sql = neon(databaseUrl, {
  disableWarningInBrowsers: true,
})

export async function createUser(userData: {
  email: string
  password: string
  firstName: string
  lastName: string
  role: string
  organization: string
  phone: string
  bio?: string
}) {
  try {
    const hashedPassword = await hashPassword(userData.password)

    const result = await sql`
      INSERT INTO bridgh_users (email, password_hash, first_name, last_name, role, organization, phone, bio, created_at)
      VALUES (${userData.email}, ${hashedPassword}, ${userData.firstName}, ${userData.lastName}, 
              ${userData.role}, ${userData.organization}, ${userData.phone}, ${userData.bio || ""}, NOW())
      RETURNING id, email, first_name, last_name, role, organization, created_at
    `

    return result[0]
  } catch (error) {
    console.error("Database error in createUser:", error)
    throw error
  }
}

export async function authenticateUser(email: string, password: string, role: string) {
  try {
    console.log(`Attempting login for: ${email} as ${role}`)

    const user = await sql`
      SELECT id, email, password_hash, first_name, last_name, role, organization, is_verified
      FROM bridgh_users 
      WHERE email = ${email} AND role = ${role}
    `

    console.log(`Found ${user.length} users`)

    if (user.length === 0) return null

    const hashedPassword = await hashPassword(password)
    console.log(`Password hash: ${hashedPassword}`)
    console.log(`Stored hash: ${user[0].password_hash}`)

    const isValid = hashedPassword === user[0].password_hash
    console.log(`Password valid: ${isValid}`)

    if (!isValid) return null

    return {
      id: user[0].id,
      email: user[0].email,
      firstName: user[0].first_name,
      lastName: user[0].last_name,
      role: user[0].role,
      organization: user[0].organization,
      isVerified: user[0].is_verified,
    }
  } catch (error) {
    console.error("Database error in authenticateUser:", error)
    throw error
  }
}

export async function getEvidenceContent(filters?: { theme?: string; search?: string }) {
  try {
    let query = `
      SELECT ec.*, ta.name as theme_name, ta.color_class,
             u.first_name || ' ' || u.last_name as author_name
      FROM evidence_content ec
      JOIN thematic_areas ta ON ec.theme_id = ta.id
      JOIN bridgh_users u ON ec.author_id = u.id
      WHERE ec.status = 'approved'
    `

    const params: any[] = []

    if (filters?.theme) {
      query += ` AND ta.name = $${params.length + 1}`
      params.push(filters.theme)
    }

    if (filters?.search) {
      query += ` AND (ec.title ILIKE $${params.length + 1} OR ec.summary ILIKE $${params.length + 1})`
      params.push(`%${filters.search}%`)
    }

    query += ` ORDER BY ec.created_at DESC`

    return await sql(query, params)
  } catch (error) {
    console.error("Database error in getEvidenceContent:", error)
    throw error
  }
}

export async function submitEvidenceContent(contentData: {
  title: string
  content: string
  summary: string
  authorId: number
  themeId: number
  fileUrl?: string
}) {
  try {
    const result = await sql`
      INSERT INTO evidence_content (title, content, summary, author_id, theme_id, file_url, status, created_at)
      VALUES (${contentData.title}, ${contentData.content}, ${contentData.summary}, 
              ${contentData.authorId}, ${contentData.themeId}, ${contentData.fileUrl || null}, 'pending', NOW())
      RETURNING id, title, status, created_at
    `

    return result[0]
  } catch (error) {
    console.error("Database error in submitEvidenceContent:", error)
    throw error
  }
}

export async function getContentForReview(reviewerId?: number) {
  try {
    return await sql`
      SELECT ec.*, ta.name as theme_name,
             u.first_name || ' ' || u.last_name as author_name,
             EXTRACT(DAY FROM NOW() - ec.created_at) as days_waiting
      FROM evidence_content ec
      JOIN thematic_areas ta ON ec.theme_id = ta.id
      JOIN bridgh_users u ON ec.author_id = u.id
      WHERE ec.status = 'pending' OR (ec.assigned_reviewer_id = ${reviewerId} AND ec.status = 'under_review')
      ORDER BY ec.created_at ASC
    `
  } catch (error) {
    console.error("Database error in getContentForReview:", error)
    throw error
  }
}

export async function updateContentReview(
  contentId: number,
  reviewData: {
    status: "approved" | "revision_requested" | "rejected"
    reviewComments: string
    reviewerId: number
  },
) {
  try {
    const result = await sql`
      UPDATE evidence_content 
      SET status = ${reviewData.status}, 
          review_comments = ${reviewData.reviewComments},
          assigned_reviewer_id = ${reviewData.reviewerId},
          reviewed_at = NOW()
      WHERE id = ${contentId}
      RETURNING id, title, status
    `

    return result[0]
  } catch (error) {
    console.error("Database error in updateContentReview:", error)
    throw error
  }
}

export async function getThematicAreas() {
  try {
    return await sql`
      SELECT ta.*, 
             COUNT(ec.id) as content_count
      FROM thematic_areas ta
      LEFT JOIN evidence_content ec ON ta.id = ec.theme_id AND ec.status = 'approved'
      WHERE ta.is_active = true
      GROUP BY ta.id, ta.name, ta.description, ta.color_class
      ORDER BY ta.name
    `
  } catch (error) {
    console.error("Database error in getThematicAreas:", error)
    throw error
  }
}

export async function getUserStats(userId: number, role: string) {
  try {
    if (role === "actionmaker") {
      const result = await sql`
        SELECT 
          (SELECT COUNT(*) FROM user_activity WHERE user_id = ${userId} AND activity_type = 'content_view') as content_accessed,
          (SELECT COUNT(*) FROM speeches WHERE user_id = ${userId}) as speeches_generated,
          (SELECT COALESCE(SUM(tokens_earned), 0) FROM user_activity WHERE user_id = ${userId}) as total_tokens,
          (SELECT COUNT(*) FROM evidence_content WHERE author_id = ${userId}) as contributions
      `
      return result[0]
    } else if (role === "collaborator") {
      const result = await sql`
        SELECT 
          (SELECT COUNT(*) FROM evidence_content WHERE author_id = ${userId}) as briefs_submitted,
          (SELECT COUNT(*) FROM evidence_content WHERE author_id = ${userId} AND status = 'approved') as briefs_approved,
          (SELECT COALESCE(SUM(downloads), 0) FROM evidence_content WHERE author_id = ${userId} AND status = 'approved') as total_downloads,
          (SELECT COUNT(DISTINCT s.user_id) FROM speeches s JOIN evidence_content ec ON s.evidence_content_id = ec.id WHERE ec.author_id = ${userId}) as mp_usage
      `
      return result[0]
    } else if (role === "reviewer") {
      const result = await sql`
        SELECT 
          (SELECT COUNT(*) FROM evidence_content WHERE assigned_reviewer_id = ${userId} AND status IN ('approved', 'rejected', 'revision_requested')) as briefs_reviewed,
          (SELECT COUNT(*) FROM evidence_content WHERE assigned_reviewer_id = ${userId} AND status = 'pending') as pending_reviews,
          (SELECT ROUND(COUNT(CASE WHEN status = 'approved' THEN 1 END) * 100.0 / NULLIF(COUNT(*), 0), 0) FROM evidence_content WHERE assigned_reviewer_id = ${userId} AND status IN ('approved', 'rejected')) as approval_rate,
          (SELECT ROUND(AVG(EXTRACT(DAY FROM reviewed_at - created_at)), 1) FROM evidence_content WHERE assigned_reviewer_id = ${userId} AND reviewed_at IS NOT NULL) as avg_review_days
      `
      return result[0]
    }

    return null
  } catch (error) {
    console.error("Database error in getUserStats:", error)
    throw error
  }
}

export async function getMySubmittedContent(authorId: number) {
  try {
    return await sql`
      SELECT ec.*, ta.name as theme_name, ta.color_class,
             EXTRACT(DAY FROM NOW() - ec.created_at) as days_since_submission
      FROM evidence_content ec
      JOIN thematic_areas ta ON ec.theme_id = ta.id
      WHERE ec.author_id = ${authorId}
      ORDER BY ec.created_at DESC
    `
  } catch (error) {
    console.error("Database error in getMySubmittedContent:", error)
    throw error
  }
}

export async function saveSpeech(speechData: {
  userId: number
  evidenceContentId: number
  speechType: string
  language: string
  audience: string
  generatedSpeech: string
}) {
  try {
    const result = await sql`
      INSERT INTO speeches (user_id, evidence_content_id, speech_type, language, audience, generated_speech, created_at)
      VALUES (${speechData.userId}, ${speechData.evidenceContentId}, ${speechData.speechType}, 
              ${speechData.language}, ${speechData.audience}, ${speechData.generatedSpeech}, NOW())
      RETURNING id, created_at
    `

    // Record user activity
    await sql`
      INSERT INTO user_activity (user_id, activity_type, description, tokens_earned, created_at)
      VALUES (${speechData.userId}, 'speech_generated', 'Generated AI speech', 10, NOW())
    `

    return result[0]
  } catch (error) {
    console.error("Database error in saveSpeech:", error)
    throw error
  }
}

// Simple SHA-1 hash function for demo purposes
async function hashPassword(password: string): Promise<string> {
  try {
    const encoder = new TextEncoder()
    const data = encoder.encode(password)
    const hash = await crypto.subtle.digest("SHA-1", data)
    return Array.from(new Uint8Array(hash))
      .map((b) => b.toString(16).padStart(2, "0"))
      .join("")
  } catch (error) {
    console.error("Error hashing password:", error)
    throw error
  }
}
