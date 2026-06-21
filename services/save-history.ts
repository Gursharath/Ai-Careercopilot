import { supabase } from "@/lib/supabase"

export async function saveHistory(
    userEmail: string,
    feature: string,
    input: string,
    response: string
) {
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
}