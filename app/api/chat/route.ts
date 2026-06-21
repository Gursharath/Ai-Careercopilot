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
        const { message } =
            await req.json()

        // =========================
        // SEARCH MEMORY
        // =========================

        const memoryResponse =
            await fetch(
                "http://localhost:3000/api/memory/search",
                {
                    method: "POST",

                    headers: {
                        "Content-Type":
                            "application/json",
                    },

                    body: JSON.stringify({
                        query: message,
                    }),
                }
            )

        const memoryData =
            await memoryResponse.json()

        const memoryContext =
            memoryData.memories
                ?.map(
                    (m: any) =>
                        m.content
                )
                .join("\n")

        // =========================
        // GROQ AI CALL
        // =========================

        const completion =
            await groq.chat.completions.create(
                {
                    messages: [
                        {
                            role: "system",

                            content: `
You are an AI career mentor.

Use previous user memories and context while responding.

Previous Memories:
${memoryContext}

Give practical career guidance, roadmap suggestions, project ideas, and interview advice.
`,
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
    } catch (error) {
        console.error(error)

        return NextResponse.json(
            {
                error:
                    "Something went wrong",
            },

            {
                status: 500,
            }
        )
    }
}