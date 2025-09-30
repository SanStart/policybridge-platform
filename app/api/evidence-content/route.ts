import { type NextRequest, NextResponse } from "next/server"
import { getEvidenceContent, submitEvidenceContent } from "@/lib/neon-db"
import { verifyAuth } from "@/lib/auth"

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const theme = searchParams.get("theme")
    const search = searchParams.get("search")

    const content = await getEvidenceContent({
      theme: theme || undefined,
      search: search || undefined,
    })

    return NextResponse.json({
      success: true,
      data: content,
    })
  } catch (error) {
    console.error("Error fetching evidence content:", error)
    return NextResponse.json({ error: "Failed to fetch content" }, { status: 500 })
  }
}

export async function POST(request: NextRequest) {
  try {
    const user = await verifyAuth(request)
    if (!user) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
    }

    if (user.role !== "collaborator") {
      return NextResponse.json({ error: "Only collaborators can submit content" }, { status: 403 })
    }

    const body = await request.json()
    const { title, content, summary, themeId, fileUrl } = body

    if (!title || !content || !summary || !themeId) {
      return NextResponse.json({ error: "Missing required fields" }, { status: 400 })
    }

    const newContent = await submitEvidenceContent({
      title,
      content,
      summary,
      authorId: user.userId,
      themeId: Number.parseInt(themeId),
      fileUrl,
    })

    return NextResponse.json({
      success: true,
      message: "Content submitted successfully",
      data: newContent,
    })
  } catch (error) {
    console.error("Error submitting content:", error)
    return NextResponse.json({ error: "Failed to submit content" }, { status: 500 })
  }
}
