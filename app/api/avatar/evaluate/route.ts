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
            question,
            answer,
        } = await req.json()

        const prompt = `
Role:
${role}

Question:
${question}

Answer:
${answer}

Evaluate the interview response.

Provide:
1. Communication
2. Technical Depth
3. Confidence
4. Clarity
5. Improvements
6. Final Score

Be realistic and professional.
`

        const completion =
            await groq.chat.completions.create(
                {
                    messages: [
                        {
                            role: "system",

                            content:
                                "You are an expert AI interviewer.",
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
            feedback:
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