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
            role,
            level,
            skills,
        } = await req.json()

        const prompt = `
Target Role:
${role}

Experience Level:
${level}

Current Skills:
${skills}

Recommend 5 strong portfolio projects.

For each project provide:

1. Project Name
2. Description
3. Difficulty
4. Tech Stack
5. Hiring Impact
6. Learning Outcome

Make projects modern and industry relevant for 2026.
`

        const completion =
            await groq.chat.completions.create(
                {
                    messages: [
                        {
                            role: "system",

                            content:
                                "You are an expert software engineering mentor helping students build outstanding portfolio projects.",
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
            projects:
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