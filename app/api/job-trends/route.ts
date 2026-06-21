import { NextResponse } from "next/server"

import Groq from "groq-sdk"

const groq = new Groq({
    apiKey:
        process.env.GROQ_API_KEY,
})

export async function POST(
    req: Request
) {
    try {
        const { role } =
            await req.json()

        const prompt = `
Analyze the 2026 job market trends for this role:

${role}

Provide:

1. Current Hiring Demand
2. Future Growth Prediction
3. Top Required Skills
4. Salary Trends
5. Competition Level
6. Best Countries
7. Remote Job Availability
8. Recommended Learning Path
9. Industry Outlook
10. AI Impact on This Role

Be realistic and data-driven.
`

        const completion =
            await groq.chat.completions.create(
                {
                    messages: [
                        {
                            role: "system",

                            content:
                                "You are an expert labor market analyst and AI career strategist.",
                        },

                        {
                            role: "user",

                            content:
                                prompt,
                        },
                    ],

                    model:
                        "llama-3.3-70b-versatile",
                }
            )

        return NextResponse.json({
            analysis:
                completion
                    .choices[0]
                    .message.content,
        })
    } catch (error: any) {
        console.error(error)

        return NextResponse.json(
            {
                error:
                    error.message,
            },
            {
                status: 500,
            }
        )
    }
}