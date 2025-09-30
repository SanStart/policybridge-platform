import { type NextRequest, NextResponse } from "next/server"
import { saveSpeech, getEvidenceContent } from "@/lib/neon-db"
import { verifyAuth } from "@/lib/auth"

export async function POST(request: NextRequest) {
  try {
    const user = await verifyAuth(request)
    if (!user) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
    }

    const body = await request.json()
    const { evidenceContentId, speechType, language, audience } = body

    if (!evidenceContentId || !speechType || !language || !audience) {
      return NextResponse.json({ error: "Missing required fields" }, { status: 400 })
    }

    // Get the evidence content
    const content = await getEvidenceContent()
    const selectedContent = content.find((c: any) => c.id === Number.parseInt(evidenceContentId))

    if (!selectedContent) {
      return NextResponse.json({ error: "Content not found" }, { status: 404 })
    }

    // Generate speech based on content and parameters
    const generatedSpeech = generateSpeechContent(selectedContent, speechType, language, audience)

    // Save the speech to database
    const savedSpeech = await saveSpeech({
      userId: user.userId,
      evidenceContentId: Number.parseInt(evidenceContentId),
      speechType,
      language,
      audience,
      generatedSpeech,
    })

    return NextResponse.json({
      success: true,
      message: "Speech generated successfully",
      data: {
        id: savedSpeech.id,
        speech: generatedSpeech,
        createdAt: savedSpeech.created_at,
      },
    })
  } catch (error) {
    console.error("Error generating speech:", error)
    return NextResponse.json({ error: "Failed to generate speech" }, { status: 500 })
  }
}

function generateSpeechContent(content: any, speechType: string, language: string, audience: string): string {
  const contentTitle = content.title
  const contentSummary = content.summary

  if (language === "swahili") {
    return `Mheshimiwa Spika, Waheshimiwa Wabunge, Raia Wenzangu,

Leo nasimama mbele yenu kujadili suala muhimu la afya linaloathiri jamii zetu - ${contentTitle.toLowerCase()}.

Utangulizi:
${contentSummary}

Mambo Muhimu ya Kuchukua Hatua:
• Kuongeza huduma za afya katika maeneo ya vijijini
• Kuimarisha mifumo ya afya ya jamii
• Kuboresha elimu ya afya kwa umma
• Kuongeza bajeti ya afya

Ushahidi unaonyesha kuwa tunapowekeza katika mipango ya kina ya afya, tunaweza kupunguza matatizo kwa asilimia 60 ndani ya miaka miwili.

Waheshimiwa wabunge, ushahidi ni wazi, na wakati wa kuchukua hatua ni sasa.

Asante.`
  } else {
    return `Honorable Speaker, Distinguished Members, Fellow Citizens,

Today I stand before you to address a critical issue that affects the health and wellbeing of our communities - ${contentTitle.toLowerCase()}.

Background:
${contentSummary}

Key Points for Action:
• Strengthen community health programs for early detection
• Improve access to quality healthcare services
• Enhance public education on health prevention
• Increase healthcare infrastructure investment

The evidence shows that when we invest in comprehensive health programs, we can reduce health challenges by up to 60% within two years. This is not just about health statistics - this is about protecting our families, our children, and our future.

Fellow colleagues, the evidence is clear, the solutions are proven, and the time for action is now.

Thank you.`
  }
}
