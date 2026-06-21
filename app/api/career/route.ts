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
        const {
            skills,
            interests,
            workStyle,
        } = await req.json()

        // Call Python ML Service
        const mlResponse =
            await fetch(
                "http://127.0.0.1:8000/predict-career",
                {
                    method: "POST",

                    headers: {
                        "Content-Type":
                            "application/json",
                    },

                    body: JSON.stringify({
                        skills,
                        interests,
                    }),
                }
            )

        if (!mlResponse.ok) {
            throw new Error(
                "ML service failed"
            )
        }

        const mlData =
            await mlResponse.json()

        const prompt = `
Skills:
${skills}

Interests:
${interests}

Preferred Work Style:
${workStyle}

ML Prediction Scores:
${JSON.stringify(
            mlData.predictions,
            null,
            2
        )}

Analyze the user and recommend the TOP 5 career paths.

For each role provide:

1. Suitability Score
2. Salary Potential
3. Growth Potential
4. Why It Matches
5. Learning Roadmap
6. Hiring Difficulty

Use the ML prediction scores while generating the analysis.

Be practical and realistic for 2026 tech industry.
`

        const completion =
            await groq.chat.completions.create(
                {
                    messages: [
                        {
                            role: "system",

                            content:
                                "You are an expert AI career advisor and talent analyst.",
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
            result:
                completion
                    .choices[0]
                    .message.content,

            mlPredictions:
                mlData.scores,
        })
    } catch (error: any) {
        console.error(
            "CAREER API ERROR:",
            error
        )

        return NextResponse.json(
            {
                error:
                    error.message ||
                    "Something went wrong",
            },
            {
                status: 500,
            }
        )
    }
}