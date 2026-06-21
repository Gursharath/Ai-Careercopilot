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
        const { username } =
            await req.json()

        if (!username) {
            return NextResponse.json(
                {
                    error:
                        "GitHub username is required",
                },
                {
                    status: 400,
                }
            )
        }

        // =========================
        // FETCH PROFILE
        // =========================

        const profileResponse =
            await fetch(
                `https://api.github.com/users/${username}`,
                {
                    headers: {
                        Accept:
                            "application/vnd.github+json",
                    },

                    cache: "no-store",
                }
            )

        if (!profileResponse.ok) {
            return NextResponse.json(
                {
                    error:
                        "GitHub user not found",
                },
                {
                    status: 404,
                }
            )
        }

        const profile =
            await profileResponse.json()

        // =========================
        // FETCH REPOSITORIES
        // =========================

        const reposResponse =
            await fetch(
                `https://api.github.com/users/${username}/repos?sort=updated&per_page=100`,
                {
                    headers: {
                        Accept:
                            "application/vnd.github+json",
                    },

                    cache: "no-store",
                }
            )

        const repos =
            await reposResponse.json()

        // =========================
        // FILTER IMPORTANT REPOS
        // =========================

        const filteredRepos =
            repos
                .filter(
                    (repo: any) =>
                        !repo.fork
                )
                .sort(
                    (
                        a: any,
                        b: any
                    ) =>
                        b.stargazers_count -
                        a.stargazers_count
                )
                .slice(0, 12)

        // =========================
        // LANGUAGE ANALYSIS
        // =========================

        const languageMap:
            Record<
                string,
                number
            > = {}

        filteredRepos.forEach(
            (repo: any) => {
                if (
                    repo.language
                ) {
                    languageMap[
                        repo.language
                    ] =
                        (languageMap[
                            repo.language
                        ] || 0) + 1
                }
            }
        )

        const topLanguages =
            Object.entries(
                languageMap
            )
                .sort(
                    (
                        a,
                        b
                    ) =>
                        b[1] - a[1]
                )
                .map(
                    (
                        item
                    ) => item[0]
                )
                .join(", ")

        // =========================
        // REPO SUMMARY
        // =========================

        const repoSummary =
            filteredRepos
                .map(
                    (
                        repo: any,
                        index: number
                    ) => `
#${index + 1}

Repository:
${repo.name}

Description:
${repo.description || "No description"}

Primary Language:
${repo.language || "Unknown"}

Stars:
${repo.stargazers_count}

Forks:
${repo.forks_count}

Topics:
${repo.topics?.join(
                        ", "
                    ) || "None"}

Last Updated:
${repo.updated_at}
`
                )
                .join("\n")

        // =========================
        // ACTIVITY ANALYSIS
        // =========================

        const totalStars =
            filteredRepos.reduce(
                (
                    acc: number,
                    repo: any
                ) =>
                    acc +
                    repo.stargazers_count,
                0
            )

        const totalForks =
            filteredRepos.reduce(
                (
                    acc: number,
                    repo: any
                ) =>
                    acc +
                    repo.forks_count,
                0
            )

        // =========================
        // AI PROMPT
        // =========================

        const prompt = `
You are an elite senior software engineer, technical recruiter, AI architect, and GitHub portfolio reviewer.

Analyze this GitHub profile deeply and professionally.

=========================
GITHUB PROFILE
=========================

Username:
${profile.login}

Name:
${profile.name}

Bio:
${profile.bio}

Followers:
${profile.followers}

Following:
${profile.following}

Public Repositories:
${profile.public_repos}

Location:
${profile.location}

Company:
${profile.company}

Top Languages:
${topLanguages}

Total Repository Stars:
${totalStars}

Total Repository Forks:
${totalForks}

=========================
TOP REPOSITORIES
=========================

${repoSummary}

=========================
GENERATE DETAILED ANALYSIS
=========================

Return a professional report with these sections:

# Overall GitHub Score
Give score out of 100.

# Engineering Level
Beginner / Intermediate / Advanced / Industry Ready

# Profile Strengths
Analyze:
- project quality
- architecture
- technologies
- consistency
- portfolio quality
- engineering depth

# Weaknesses
Mention:
- missing skills
- weak portfolio areas
- missing engineering practices
- poor repo quality issues
- missing backend/system design

# Top Technologies Detected
List strongest technologies.

# Missing Technologies
Mention important missing skills for top software engineers.

# Best Career Roles
Recommend:
- frontend engineer
- AI engineer
- backend engineer
- full stack engineer
- ML engineer
- DevOps
etc

# Hiring Readiness
Explain:
- internship readiness
- placement readiness
- startup readiness
- FAANG readiness

# Recommended Projects
Generate 5 highly advanced project ideas personalized for this profile.

# GitHub Improvement Plan
Give actionable steps:
- commit consistency
- README improvements
- architecture
- deployment
- testing
- CI/CD
- open source
- scaling projects

# Final Verdict
Give brutally honest but motivational feedback.

Formatting Requirements:
- Use clean markdown
- Use headings
- Use bullet points
- Be detailed
- Be highly practical
- Sound like a top engineering mentor
`

        // =========================
        // AI COMPLETION
        // =========================

        const completion =
            await groq.chat.completions.create(
                {
                    model:
                        "llama-3.3-70b-versatile",

                    temperature: 0.7,

                    max_tokens: 4000,

                    messages: [
                        {
                            role: "system",

                            content:
                                `
You are a world-class senior software architect, engineering mentor, and GitHub reviewer.

Your reviews are:
- brutally honest
- highly intelligent
- industry-level
- practical
- technical
- actionable

You think like:
- FAANG interviewer
- startup CTO
- AI architect
- senior engineering manager
`,
                        },

                        {
                            role: "user",

                            content:
                                prompt,
                        },
                    ],
                }
            )

        const analysis =
            completion.choices[0]
                ?.message?.content

        return NextResponse.json({
            success: true,

            profile: {
                username:
                    profile.login,

                avatar:
                    profile.avatar_url,

                followers:
                    profile.followers,

                repositories:
                    profile.public_repos,

                topLanguages,
            },

            analysis,
        })
    } catch (error: any) {
        console.error(
            "GitHub Analysis Error:",
            error
        )

        return NextResponse.json(
            {
                success: false,

                error:
                    error.message ||
                    "Something went wrong",
            },

            {
                status: 500,
            }
        )
    }
}