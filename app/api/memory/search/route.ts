import { NextResponse } from "next/server"

import { supabase } from "@/lib/supabase"

export async function POST(
    req: Request
) {
    try {
        const { query } =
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
                        text: query,
                    }),
                }
            )

        const embeddingData =
            await embeddingResponse.json()

        // Fetch memories
        const { data, error } =
            await supabase
                .from("ai_memory")
                .select("*")
                .limit(5)

        if (error) {
            throw error
        }

        return NextResponse.json({
            memories: data,
        })
    } catch (error: any) {
        console.error(
            "MEMORY SEARCH ERROR:",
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