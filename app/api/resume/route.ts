export const runtime = "nodejs"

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
        const formData =
            await req.formData()

        const file =
            formData.get(
                "resume"
            ) as File

        if (!file) {
            return NextResponse.json(
                {
                    error:
                        "No file uploaded",
                },
                {
                    status: 400,
                }
            )
        }

        // Read text file directly
        const extractedText =
            await file.text()

        const completion =
            await groq.chat.completions.create(
                {
                    messages: [
                        {
                            role: "system",

                            content: `
You are an expert AI resume reviewer.

Analyze the resume and provide:

1. ATS Score
2. Technical Skills
3. Strengths
4. Weaknesses
5. Missing Skills
6. Career Suggestions
7. Improvements
`,
                        },

                        {
                            role: "user",

                            content:
                                extractedText,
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