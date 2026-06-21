import { NextResponse } from "next/server"
import { runGroqAgent } from "@/utils/copilot-helpers"

export async function POST(req: Request) {
    try {
        const { resumeText, targetRole } = await req.json()

        if (!resumeText || !targetRole) {
            return NextResponse.json(
                { error: "resumeText and targetRole are required" },
                { status: 400 }
            )
        }

        const systemPrompt = `You are a world-class ATS (Applicant Tracking System) optimizer and career coach.
Analyze the user's resume text against their target role and output a structured JSON analysis.
You MUST output raw JSON matching this format:
{
  "atsScore": 85,
  "matchLevel": "Good",
  "missingKeywords": ["Kubernetes", "gRPC", "CI/CD"],
  "strengths": ["Strong React background", "Proven track record with TypeScript"],
  "weaknesses": ["Lack of cloud infrastructure exposure", "Missing API optimization details"],
  "recommendations": ["Incorporate key metrics inside project descriptions", "Add cloud deployment certifications"]
}`

        const userPrompt = `Target Role: ${targetRole}\n\nResume Text:\n${resumeText}`

        const rawJson = await runGroqAgent(systemPrompt, userPrompt, { type: "json_object" })
        const parsedData = JSON.parse(rawJson)

        return NextResponse.json(parsedData)
    } catch (err: any) {
        console.error("ATS API ERROR:", err)
        return NextResponse.json(
            { error: err.message || "Failed to analyze ATS compatibility" },
            { status: 500 }
        )
    }
}
