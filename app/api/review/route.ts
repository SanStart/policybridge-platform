import { type NextRequest, NextResponse } from "next/server"
import { getContentForReview, updateContentReview } from "@/lib/neon-db"
import { verifyAuth } from "@/lib/auth"

export async function GET(request: NextRequest) {
  try {
    const user = await verifyAuth(request)
    if (!user || user.role !== "reviewer") {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
    }

    const content = await getContentForReview(user.userId)

    return NextResponse.json({
      success: true,
      data: content,
    })
  } catch (error) {
    console.error("Error fetching review content:", error)
    return NextResponse.json({ error: "Failed to fetch content" }, { status: 500 })
  }
}

export async function POST(request: NextRequest) {
  try {
    const user = await verifyAuth(request)
    if (!user || user.role !== "reviewer") {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
    }

    const body = await request.json()
    const { contentId, status, reviewComments } = body

    if (!contentId || !status || !reviewComments) {
      return NextResponse.json({ error: "Missing required fields" }, { status: 400 })
    }

    const validStatuses = ["approved", "revision_requested", "rejected"]
    if (!validStatuses.includes(status)) {
      return NextResponse.json({ error: "Invalid status" }, { status: 400 })
    }

    const updatedContent = await updateContentReview(Number.parseInt(contentId), {
      status,
      reviewComments,
      reviewerId: user.userId,
    })

    return NextResponse.json({
      success: true,
      message: "Review submitted successfully",
      data: updatedContent,
    })
  } catch (error) {
    console.error("Error submitting review:", error)
    return NextResponse.json({ error: "Failed to submit review" }, { status: 500 })
  }
}
