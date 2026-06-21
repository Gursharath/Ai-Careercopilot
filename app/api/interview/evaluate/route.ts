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

Interview Question:
${question}

Candidate Answer:
${answer}

Evaluate the answer.

Provide:

1. Technical Accuracy Score
2. Communication Score
3. Problem Solving Score
4. Strengths
5. Weaknesses
6. Improvements
7. Final Verdict

Be realistic and professional.
`

        const completion =
            await groq.chat.completions.create(
                {
                    messages: [
                        {
                            role: "system",

                            content:
                                "You are an expert technical interviewer and evaluator.",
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