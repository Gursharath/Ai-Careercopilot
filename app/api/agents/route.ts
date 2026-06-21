import { NextResponse } from "next/server"

import Groq from "groq-sdk"

import { getAgent } from "@/lib/agents/router"

const groq = new Groq({
    apiKey:
        process.env.GROQ_API_KEY,
})

export async function POST(
    req: Request
) {
    try {
        const {
            type,
            message,
        } = await req.json()

        const systemPrompt =
            getAgent(type)

        const completion =
            await groq.chat.completions.create(
                {
                    messages: [
                        {
                            role: "system",

                            content:
                                systemPrompt,
                        },

                        {
                            role: "user",

                            content:
                                message,
                        },
                    ],

                    model:
                        "llama-3.3-70b-versatile",
                }
            )

        return NextResponse.json({
            response:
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