"use client"

import { useEffect } from "react"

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
} from "lucide-react"

import { supabase } from "@/lib/supabase"

import CareerChart from "@/components/dashboard/career-chart"

export default function DashboardPage() {
    const router = useRouter()

    useEffect(() => {
        checkUser()
    }, [])

    async function checkUser() {
        const {
            data: { user },
        } = await supabase.auth.getUser()

        if (!user) {
            router.push("/login")
        }
    }

    async function logout() {
        await supabase.auth.signOut()

        router.push("/login")
    }

    const stats = [
        {
            title: "Career Score",
            value: "84%",
            icon: Brain,
            gradient:
                "from-indigo-600 to-indigo-400",
        },
        {
            title: "Resume Score",
            value: "78%",
            icon: FileText,
            gradient:
                "from-emerald-600 to-emerald-400",
        },
        {
            title: "GitHub Score",
            value: "81%",
            icon: GitBranch,
            gradient:
                "from-indigo-500 to-emerald-500",
        },
        {
            title: "Hiring Readiness",
            value: "74%",
            icon: ShieldCheck,
            gradient:
                "from-emerald-600 to-emerald-400",
        },
    ]

    const insights = [
        "Your frontend development skills are becoming industry-ready.",
        "Improve backend scalability and distributed system knowledge.",
        "Build more AI-integrated full-stack projects for stronger hiring chances.",
        "Your GitHub contribution consistency improved by 32% this month.",
    ]

    return (
        <div className="relative max-w-6xl mx-auto w-full text-white overflow-hidden">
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
                                        className={`h-full rounded-full bg-gradient-to-r ${stat.gradient} w-[80%]`}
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
                            92%
                        </h2>

                        <p className="text-zinc-300 leading-8">
                            Your profile is highly aligned
                            with AI engineering and modern
                            frontend development roles.
                        </p>

                        <div className="mt-10 space-y-5">
                            <div>
                                <div className="flex justify-between text-sm mb-2">
                                    <span className="text-slate-400">
                                        Frontend
                                    </span>

                                    <span>
                                        91%
                                    </span>
                                </div>

                                <div className="h-3 bg-white/5 rounded-full overflow-hidden">
                                    <div className="h-full w-[91%] rounded-full bg-gradient-to-r from-indigo-500 to-indigo-300" />
                                </div>
                            </div>

                            <div>
                                <div className="flex justify-between text-sm mb-2">
                                    <span className="text-slate-400">
                                        Systems Architecture
                                    </span>

                                    <span>
                                        84%
                                    </span>
                                </div>

                                <div className="h-3 bg-white/5 rounded-full overflow-hidden">
                                    <div className="h-full w-[84%] rounded-full bg-gradient-to-r from-indigo-650 to-indigo-400" />
                                </div>
                            </div>

                            <div>
                                <div className="flex justify-between text-sm mb-2">
                                    <span className="text-slate-400">
                                        Backend
                                    </span>

                                    <span>
                                        69%
                                    </span>
                                </div>

                                <div className="h-3 bg-white/5 rounded-full overflow-hidden">
                                    <div className="h-full w-[69%] rounded-full bg-gradient-to-r from-emerald-600 to-emerald-450" />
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