import { type NextRequest, NextResponse } from "next/server"
import { getUserStats, getMySubmittedContent, getContentForReview } from "@/lib/neon-db"
import { verifyAuth } from "@/lib/auth"

export async function GET(request: NextRequest) {
  try {
    const user = await verifyAuth(request)
    if (!user) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
    }

    const stats = await getUserStats(user.userId, user.role)

    let additionalData = {}

    if (user.role === "collaborator") {
      const myContent = await getMySubmittedContent(user.userId)
      additionalData = { myContent }
    } else if (user.role === "reviewer") {
      const pendingContent = await getContentForReview(user.userId)
      additionalData = { pendingContent }
    }

    return NextResponse.json({
      success: true,
      data: {
        user: {
          id: user.userId,
          email: user.email,
          role: user.role,
        },
        stats,
        ...additionalData,
      },
    })
  } catch (error) {
    console.error("Error fetching dashboard data:", error)
    return NextResponse.json({ error: "Failed to fetch dashboard data" }, { status: 500 })
  }
}
