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
            targetRole,
        } = await req.json()

        const prompt = `
Current Skills:
${skills}

Target Role:
${targetRole}

Generate:

1. Missing Skills
2. 3 Month Roadmap
3. Recommended Projects
4. Interview Preparation Plan
5. Career Advice

Be detailed and practical.
`

        const completion =
            await groq.chat.completions.create(
                {
                    messages: [
                        {
                            role: "system",

                            content:
                                "You are an expert AI career mentor helping students become top software engineers.",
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
            roadmap:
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