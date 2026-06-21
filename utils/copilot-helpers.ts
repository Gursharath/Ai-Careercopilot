import { supabase } from "@/lib/supabase"
import Groq from "groq-sdk"
import { UserProfileData } from "@/types/copilot"

const groq = new Groq({
    apiKey: process.env.GROQ_API_KEY,
})

/**
 * Fetch the user's career profile:
 * 1. Checks `user_profiles` table.
 * 2. Falls back to parsing historical entries in `ai_history`.
 */
export async function getUserProfile(email: string): Promise<UserProfileData> {
    const profile: UserProfileData = { user_email: email }

    try {
        // 1. Try user_profiles table
        const { data, error } = await supabase
            .from("user_profiles")
            .select("*")
            .eq("user_email", email)
            .maybeSingle()

        if (!error && data) {
            return {
                user_email: email,
                github_username: data.github_username || undefined,
                resume_text: data.resume_text || undefined,
                skills: data.skills || undefined,
                interests: data.interests || undefined,
            }
        }
    } catch (err) {
        console.warn("user_profiles table not found or query failed, falling back to history search:", err)
    }

    // 2. Fallback: Parse from history
    try {
        const { data: historyData, error: historyError } = await supabase
            .from("ai_history")
            .select("*")
            .eq("user_email", email)
            .order("created_at", { ascending: false })

        if (!historyError && historyData && historyData.length > 0) {
            // Find latest Resume Analyzer
            const resumeEntry = historyData.find(h => h.feature === "Resume Analyzer")
            if (resumeEntry) {
                // Input or response may contain the resume text/analysis
                profile.resume_text = resumeEntry.input || undefined
            }

            // Find latest GitHub Analyzer
            const githubEntry = historyData.find(h => h.feature === "GitHub Analyzer")
            if (githubEntry) {
                // Usually input is username
                profile.github_username = githubEntry.input || undefined
            }

            // Find latest Career Recommendation or AI Mentor to grab skills/interests
            const careerEntry = historyData.find(h => h.feature === "Career Recommendation")
            if (careerEntry) {
                try {
                    // Try to parse input if it is JSON
                    const parsedInput = JSON.parse(careerEntry.input)
                    profile.skills = parsedInput.skills || profile.skills
                    profile.interests = parsedInput.interests || profile.interests
                } catch {
                    // Otherwise split/extract
                    profile.skills = careerEntry.input || profile.skills
                }
            }
        }
    } catch (historyErr) {
        console.error("Failed to fetch user profile from history fallback:", historyErr)
    }

    return profile;
}

/**
 * Executes a Groq LLM completion
 */
export async function runGroqAgent(
    systemPrompt: string,
    userPrompt: string,
    responseFormat?: { type: "json_object" }
): Promise<string> {
    const response = await groq.chat.completions.create({
        model: "llama-3.3-70b-versatile",
        messages: [
            { role: "system", content: systemPrompt },
            { role: "user", content: userPrompt }
        ],
        temperature: 0.3,
        response_format: responseFormat,
    })

    return response.choices[0]?.message?.content || ""
}

/**
 * Compiles a long-term memory RAG context for a user from their historical activities.
 */
export async function compileRAGContext(email: string): Promise<string> {
    try {
        const { data: historyData, error } = await supabase
            .from("ai_history")
            .select("*")
            .eq("user_email", email)
            .order("created_at", { ascending: false })
            .limit(25)

        if (error || !historyData || historyData.length === 0) {
            return "No previous long-term career memories found for this profile."
        }

        const compiled = historyData.map(item => {
            return `--- MEMORY ENTRY: ${item.feature} (${new Date(item.created_at).toLocaleDateString()}) ---
INPUT:
${item.input}

OUTPUT/INSIGHTS:
${item.response}
`
        }).join("\n\n")

        return compiled;
    } catch (err) {
        console.error("Error compiling RAG context:", err)
        return "Error loading long-term career memories."
    }
}
