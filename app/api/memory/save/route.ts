import { NextResponse } from "next/server"

import { supabase } from "@/lib/supabase"

export async function POST(
    req: Request
) {
    try {
        const { content } =
            await req.json()

        // Generate embedding
        const embeddingResponse =
            await fetch(
                "http://127.0.0.1:8000/generate-embedding",
                {
                    method: "POST",

                    headers: {
                        "Content-Type":
                            "application/json",
                    },

                    body: JSON.stringify({
                        text: content,
                    }),
                }
            )

        const embeddingData =
            await embeddingResponse.json()

        // Save to Supabase
        const { error } =
            await supabase
                .from("ai_memory")
                .insert([
                    {
                        content,

                        embedding:
                            embeddingData.embedding,
                    },
                ])

        if (error) {
            throw error
        }

        return NextResponse.json({
            success: true,
        })
    } catch (error: any) {
        console.error(
            "MEMORY SAVE ERROR:",
            error
        )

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