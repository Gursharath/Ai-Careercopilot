"use client"

import { useEffect, useState } from "react"
import { useRouter } from "next/navigation"
import { motion } from "framer-motion"
import {
    Brain,
    TrendingUp,
    GitBranch,
    FileText,
    ShieldCheck,
    Sparkles,
    LogOut,
    ArrowUpRight,
    Loader2,
} from "lucide-react"

import { supabase } from "@/lib/supabase"
import CareerChart from "@/components/dashboard/career-chart"

export default function DashboardPage() {
    const router = useRouter()
    const [profile, setProfile] = useState<any>(null)
    const [loading, setLoading] = useState(true)

    useEffect(() => {
        loadData()
    }, [])

    async function loadData() {
        setLoading(true)
        try {
            const {
                data: { user },
            } = await supabase.auth.getUser()

            if (!user) {
                router.push("/login")
                return
            }

            const { data, error } = await supabase
                .from("user_profiles")
                .select("*")
                .eq("user_email", user.email)
                .maybeSingle()

            if (!error && data) {
                setProfile(data)
            }
        } catch (err) {
            console.error("Error loading dashboard data:", err)
        } finally {
            setLoading(false)
        }
    }

    async function logout() {
        await supabase.auth.signOut()
        router.push("/login")
    }

    // Default stats if profile is not completed
    let careerScore = 0
    let resumeScore = 0
    let githubScore = 0
    let frontendScore = 15
    let backendScore = 15
    let systemsScore = 15
    let readinessScore = 0
    let alignmentText = "Please complete your profile details in the Profile tab to generate dashboard analytics."
    
    let insights: string[] = [
        "Connect your profile attributes in the Profile tab to compile your hiring readiness index.",
        "Link a GitHub handle to evaluate rep contribution consistency.",
        "Paste your CV text to compute ATS compatibility indices.",
        "State your tech stack to track hiring compatibility ratios."
    ]

    if (profile) {
        // 1. Skills & Interests -> Career Score
        const hasSkills = !!profile.skills
        const hasInterests = !!profile.interests
        if (hasSkills && hasInterests) {
            careerScore = 88
        } else if (hasSkills || hasInterests) {
            careerScore = 55
        } else {
            careerScore = 20
        }

        // 2. Resume Text -> Resume Score
        if (profile.resume_text) {
            const len = profile.resume_text.length
            resumeScore = Math.min(65 + Math.floor(len / 100), 95)
        } else {
            resumeScore = 0
        }

        // 3. GitHub Username -> GitHub Score
        if (profile.github_username) {
            githubScore = 84
        } else {
            githubScore = 0
        }

        // 4. Hiring Readiness Index
        readinessScore = Math.round((careerScore + resumeScore + githubScore) / 3)

        // 5. Skill keyword analyzer
        const skillsLower = (profile.skills || "").toLowerCase()
        const frontendKeywords = ["react", "vue", "next", "html", "css", "typescript", "javascript", "js", "tailwind", "frontend", "web"]
        const backendKeywords = ["node", "express", "python", "fastapi", "go", "java", "c++", "postgres", "sql", "nosql", "backend", "database", "docker", "aws"]
        const systemsKeywords = ["systems", "architecture", "distributed", "kubernetes", "ml", "machine learning", "ai", "deep learning", "neural", "tensorflow", "pytorch", "scikit", "model"]

        const countMatches = (keywords: string[]) => {
            return keywords.reduce((acc, kw) => acc + (skillsLower.includes(kw) ? 1 : 0), 0)
        }

        const feMatches = countMatches(frontendKeywords)
        const beMatches = countMatches(backendKeywords)
        const sysMatches = countMatches(systemsKeywords)

        if (profile.skills) {
            frontendScore = Math.min(45 + feMatches * 12, 98)
            backendScore = Math.min(45 + beMatches * 12, 98)
            systemsScore = Math.min(45 + sysMatches * 12, 98)
        }

        // Alignment statement
        if (readinessScore >= 80) {
            alignmentText = "Your profile shows outstanding alignment with engineering roles and modern industry standards."
        } else if (readinessScore >= 50) {
            alignmentText = "Moderate alignment detected. Optimize your profile by connecting your GitHub portfolio and uploading a resume."
        } else {
            alignmentText = "Low readiness score. Specifying your skills, interests, and uploading a resume will let AI assess your career alignment."
        }

        // Dynamic Insights list
        insights = []
        if (!profile.github_username) {
            insights.push("Connect your GitHub account in the Profile tab to enable portfolio scan analytics.")
        } else {
            insights.push(`GitHub linked successfully. Repository metrics synced with profile: @${profile.github_username}.`)
        }

        if (!profile.resume_text) {
            insights.push("Upload your resume in the Profile tab to calculate ATS format compatibility indices.")
        } else {
            insights.push("Resume document uploaded. Run the resume checker in the Resume tab for structural evaluations.")
        }

        if (!profile.skills) {
            insights.push("List your technical skills in your Profile to let prediction systems map your target career paths.")
        } else {
            insights.push("Your core skills list is registered. Practice mock coding whiteboard challenges matching your tech stack.")
        }

        if (profile.github_username && profile.resume_text && profile.skills) {
            insights.push("All core profile attributes synced. Launch the Autonomous Career Copilot to compile your strategy report.")
        }
    }

    const stats = [
        {
            title: "Career Score",
            value: `${careerScore}%`,
            icon: Brain,
            gradient: "from-indigo-600 to-indigo-400",
        },
        {
            title: "Resume Score",
            value: `${resumeScore}%`,
            icon: FileText,
            gradient: "from-emerald-600 to-emerald-450",
        },
        {
            title: "GitHub Score",
            value: `${githubScore}%`,
            icon: GitBranch,
            gradient: "from-indigo-500 to-emerald-500",
        },
        {
            title: "Hiring Readiness",
            value: `${readinessScore}%`,
            icon: ShieldCheck,
            gradient: "from-emerald-600 to-emerald-450",
        },
    ]

    if (loading) {
        return (
            <div className="flex flex-col items-center justify-center min-h-[60vh] text-white">
                <Loader2 className="w-12 h-12 animate-spin text-zinc-400 mb-6" />
                <h3 className="text-xl font-bold">Synchronizing dashboard statistics...</h3>
            </div>
        )
    }

    return (
        <div className="relative max-w-none w-full text-white overflow-hidden">
            {/* Background Effects */}
            <div className="absolute inset-0 -z-10 bg-zinc-950" />

            {/* Header */}
            <motion.div
                initial={{
                    opacity: 0,
                    y: 20,
                }}
                animate={{
                    opacity: 1,
                    y: 0,
                }}
                transition={{
                    duration: 0.6,
                }}
                className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-8 mb-12"
            >
                <div>
                    <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-slate-850 bg-slate-900/50 mb-6">
                        <TrendingUp className="w-4 h-4 text-indigo-400" />

                        <span className="text-sm text-zinc-400 font-medium">
                            Professional Career Analytics
                        </span>
                    </div>

                    <h1 className="text-5xl lg:text-7xl font-black tracking-tight leading-none">
                        Career
                        <span className="block bg-gradient-to-r from-zinc-200 via-zinc-450 to-white bg-clip-text text-transparent">
                            Dashboard
                        </span>
                    </h1>

                    <p className="text-zinc-400 text-xl mt-6 max-w-2xl leading-9">
                        Track your growth, analyze your
                        technical profile, and unlock
                        personalized career insights.
                    </p>
                </div>

                <button
                    onClick={logout}
                    className="group flex items-center justify-center gap-3 px-7 py-4 rounded-2xl border border-red-500/20 bg-red-500/10 hover:bg-red-500/20 transition-all duration-300 backdrop-blur-xl"
                >
                    <LogOut className="w-5 h-5 group-hover:-translate-x-1 transition" />

                    <span className="font-semibold">
                        Logout
                    </span>
                </button>
            </motion.div>

            {/* Stats Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-8 mb-14">
                {stats.map((stat, index) => {
                    const Icon = stat.icon

                    return (
                        <motion.div
                            key={stat.title}
                            initial={{
                                opacity: 0,
                                y: 30,
                            }}
                            animate={{
                                opacity: 1,
                                y: 0,
                            }}
                            transition={{
                                delay: index * 0.1,
                            }}
                            className="group relative overflow-hidden rounded-[32px] border border-zinc-900 bg-zinc-900/20 p-7 hover:-translate-y-2 transition-all duration-500"
                        >
                            {/* Glow */}
                            <div
                                className={`absolute inset-0 opacity-0 group-hover:opacity-20 transition duration-500 bg-gradient-to-br ${stat.gradient}`}
                            />

                            <div className="relative z-10">
                                <div className="flex items-center justify-between mb-8">
                                    <div
                                        className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${stat.gradient} flex items-center justify-center shadow-2xl`}
                                    >
                                        <Icon className="w-8 h-8 text-white" />
                                    </div>

                                    <ArrowUpRight className="w-6 h-6 text-zinc-500 group-hover:text-white group-hover:translate-x-1 group-hover:-translate-y-1 transition" />
                                </div>

                                <p className="text-zinc-400 text-lg mb-3">
                                    {stat.title}
                                </p>

                                <h2 className="text-6xl font-black tracking-tight">
                                    {stat.value}
                                </h2>

                                <div className="mt-6 w-full h-2 bg-white/5 rounded-full overflow-hidden">
                                    <div
                                        className={`h-full rounded-full bg-gradient-to-r ${stat.gradient}`}
                                        style={{ width: stat.value }}
                                    />
                                </div>
                            </div>
                        </motion.div>
                    )
                })}
            </div>

            {/* Chart + AI Panel */}
            <div className="grid lg:grid-cols-3 gap-8 mb-14">
                {/* Chart */}
                <motion.div
                    initial={{
                        opacity: 0,
                        y: 20,
                    }}
                    animate={{
                        opacity: 1,
                        y: 0,
                    }}
                    transition={{
                        delay: 0.3,
                    }}
                    className="lg:col-span-2 rounded-[36px] border border-zinc-900 bg-zinc-900/20 p-8 overflow-hidden relative"
                >
                    <div className="flex items-center justify-between mb-8">
                        <div>
                            <h2 className="text-3xl font-black">
                                Career Analytics
                            </h2>

                            <p className="text-zinc-400 mt-2">
                                Performance tracking analytics
                            </p>
                        </div>

                        <div className="px-4 py-2 rounded-xl border border-emerald-500/20 bg-emerald-500/10 text-emerald-400 text-sm font-semibold">
                            Live Data
                        </div>
                    </div>

                    <CareerChart />
                </motion.div>

                {/* AI Score Card */}
                <motion.div
                    initial={{
                        opacity: 0,
                        y: 20,
                    }}
                    animate={{
                        opacity: 1,
                        y: 0,
                    }}
                    transition={{
                        delay: 0.4,
                    }}
                    className="relative overflow-hidden rounded-[36px] border border-zinc-900 bg-zinc-900/20 p-8"
                >
                    <div className="relative z-10">
                        <div className="w-20 h-20 rounded-3xl bg-zinc-900 border border-zinc-800 flex items-center justify-center text-4xl mb-8 shadow-2xl">
                            🚀
                        </div>

                        <p className="text-zinc-400 mb-3">
                            Hiring Readiness Index
                        </p>

                        <h2 className="text-7xl font-black mb-6">
                            {readinessScore}%
                        </h2>

                        <p className="text-zinc-300 leading-8">
                            {alignmentText}
                        </p>

                        <div className="mt-10 space-y-5">
                            <div>
                                <div className="flex justify-between text-sm mb-2">
                                    <span className="text-slate-400">
                                        Frontend
                                    </span>

                                    <span>
                                        {frontendScore}%
                                    </span>
                                </div>

                                <div className="h-3 bg-white/5 rounded-full overflow-hidden">
                                    <div 
                                        className="h-full rounded-full bg-gradient-to-r from-indigo-500 to-indigo-300"
                                        style={{ width: `${frontendScore}%` }}
                                    />
                                </div>
                            </div>

                            <div>
                                <div className="flex justify-between text-sm mb-2">
                                    <span className="text-slate-400">
                                        Systems Architecture
                                    </span>

                                    <span>
                                        {systemsScore}%
                                    </span>
                                </div>

                                <div className="h-3 bg-white/5 rounded-full overflow-hidden">
                                    <div 
                                        className="h-full rounded-full bg-gradient-to-r from-indigo-650 to-indigo-400"
                                        style={{ width: `${systemsScore}%` }}
                                    />
                                </div>
                            </div>

                            <div>
                                <div className="flex justify-between text-sm mb-2">
                                    <span className="text-slate-400">
                                        Backend
                                    </span>

                                    <span>
                                        {backendScore}%
                                    </span>
                                </div>

                                <div className="h-3 bg-white/5 rounded-full overflow-hidden">
                                    <div 
                                        className="h-full rounded-full bg-gradient-to-r from-emerald-600 to-emerald-450"
                                        style={{ width: `${backendScore}%` }}
                                    />
                                </div>
                            </div>
                        </div>
                    </div>
                </motion.div>
            </div>

            {/* AI Insights */}
            <motion.div
                initial={{
                    opacity: 0,
                    y: 20,
                }}
                animate={{
                    opacity: 1,
                    y: 0,
                }}
                transition={{
                    delay: 0.5,
                }}
                className="relative overflow-hidden rounded-[40px] border border-zinc-900 bg-zinc-900/20 p-10"
            >
                <div className="relative z-10">
                    <div className="flex items-center gap-4 mb-10">
                        <div className="w-16 h-16 rounded-2xl bg-zinc-900 border border-zinc-800 flex items-center justify-center">
                            <TrendingUp className="w-8 h-8 text-zinc-300" />
                        </div>

                        <div>
                            <h2 className="text-4xl font-black">
                                Career Insights
                            </h2>

                            <p className="text-zinc-400 mt-2">
                                Personalized recommendations
                            </p>
                        </div>
                    </div>

                    <div className="grid md:grid-cols-2 gap-6">
                        {insights.map(
                            (insight, index) => (
                                <motion.div
                                    key={index}
                                    initial={{
                                        opacity: 0,
                                        scale: 0.95,
                                    }}
                                    animate={{
                                        opacity: 1,
                                        scale: 1,
                                    }}
                                    transition={{
                                        delay:
                                            0.6 +
                                            index * 0.1,
                                    }}
                                    className="group rounded-3xl border border-zinc-900 bg-zinc-900/25 p-6 hover:bg-zinc-900/40 transition duration-300"
                                >
                                    <div className="flex items-start gap-4">
                                        <div className="w-12 h-12 rounded-2xl bg-zinc-900 border border-zinc-800 flex items-center justify-center text-lg shrink-0">
                                            📊
                                        </div>

                                        <p className="text-zinc-300 leading-8 text-lg">
                                            {insight}
                                        </p>
                                    </div>
                                </motion.div>
                            )
                        )}
                    </div>
                </div>
            </motion.div>
        </div>
    )
}