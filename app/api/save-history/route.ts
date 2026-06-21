import { NextResponse } from "next/server"

import { supabase } from "@/lib/supabase"

export async function POST(
    req: Request
) {
    try {
        const {
            userEmail,
            feature,
            input,
            response,
        } = await req.json()

        console.log(
            "Saving history..."
        )

        const { data, error } =
            await supabase
                .from("ai_history")
                .insert([
                    {
                        user_email:
                            userEmail,

                        feature,

                        input,

                        response,
                    },
                ])

        if (error) {
            console.error(
                "SUPABASE ERROR:",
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

        console.log(
            "Saved successfully"
        )

        return NextResponse.json({
            success: true,
        })
    } catch (error: any) {
        console.error(
            "SAVE ERROR:",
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