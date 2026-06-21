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
Generate ONE realistic coding interview problem.

Role:
${role}

Requirements:
- modern interview style
- realistic for 2026
- medium difficulty
- include examples
- include constraints
`

        const completion =
            await groq.chat.completions.create(
                {
                    messages: [
                        {
                            role: "system",

                            content:
                                "You are an expert coding interviewer.",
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
            question:
                completion
                    .choices[0]
                    .message.content,
        })
    } catch (error: any) {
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