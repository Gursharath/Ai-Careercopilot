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
            code,
        } = await req.json()

        // Clean comments and whitespace to detect empty/placeholder submissions
        const cleanCode = code ? code.replace(/\/\*[\s\S]*?\/|\/\/.*|^\s*$/gm, "").trim() : "";
        const normalized = cleanCode.replace(/\s+/g, "");
        const isPlaceholderOnly = !cleanCode || 
            normalized === "functionsolve(){}" ||
            normalized === "functionsolve(){return;}" ||
            normalized === "functionsolve(){returnnull;}" ||
            normalized === "functionsolve(){returnundefined;}" ||
            normalized.length < 20;

        if (isPlaceholderOnly) {
            return NextResponse.json({
                feedback: `# Live Coding Evaluation

## 1. Correctness Score
**0/100**

## 2. Code Quality Score
**0/100**

## 3. Time Complexity
**N/A**

## 4. Space Complexity
**N/A**

## 5. Strengths
- None. No code implementation was submitted.

## 6. Weaknesses
- Candidate did not write any solution or submitted empty/unmodified template code.

## 7. Optimizations
- Please implement the requested solution logic within the editor.

## 8. Hiring Recommendation
**Strong Reject**`
            })
        }

        const prompt = `
Role:
${role}

Coding Question:
${question}

Candidate Code:
${code}

Evaluate the solution.

Provide:

1. Correctness Score
2. Code Quality Score
3. Time Complexity
4. Space Complexity
5. Strengths
6. Weaknesses
7. Optimizations
8. Hiring Recommendation

Be realistic like a real interviewer.
`

        const completion =
            await groq.chat.completions.create(
                {
                    messages: [
                        {
                            role: "system",

                            content:
                                "You are a senior software engineering interviewer.",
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