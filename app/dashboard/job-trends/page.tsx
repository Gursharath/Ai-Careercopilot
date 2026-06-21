"use client"

import { useState } from "react"

import { motion, AnimatePresence } from "framer-motion"

import ReactMarkdown from "react-markdown"

import remarkGfm from "remark-gfm"

import rehypeHighlight from "rehype-highlight"

import "highlight.js/styles/github-dark.css"

import {
    BrainCircuit,
    Sparkles,
    Loader2,
    ArrowUpRight,
    Rocket,
    TrendingUp,
    Zap,
    Stars,
    ShieldCheck,
    Cpu,
    BarChart3,
    Globe2,
    CheckCircle2,
    Briefcase,
    LineChart,
    Target,
    Activity,
} from "lucide-react"

export default function JobTrendsPage() {
    const [role, setRole] =
        useState("")

    const [loading, setLoading] =
        useState(false)

    const [result, setResult] =
        useState("")

    async function analyzeTrends() {
        if (!role) return

        setLoading(true)

        try {
            const response =
                await fetch(
                    "/api/job-trends",
                    {
                        method: "POST",

                        headers: {
                            "Content-Type":
                                "application/json",
                        },

                        body: JSON.stringify({
                            role,
                        }),
                    }
                )

            const data =
                await response.json()

            setResult(
                data.analysis
            )
        } catch (error) {
            console.error(error)
        }

        setLoading(false)
    }

    return (
        <div className="relative max-w-6xl mx-auto w-full text-white">
            {/* Hero */}
            <motion.div
                initial={{
                    opacity: 0,
                    y: 20,
                }}
                animate={{
                    opacity: 1,
                    y: 0,
                }}
                className="relative z-10 mb-12"
            >
                <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-zinc-900 bg-zinc-900/10 mb-8">
                    <TrendingUp className="w-4 h-4 text-zinc-400" />

                    <span className="text-sm text-zinc-400">
                        Market Intelligence
                    </span>
                </div>

                <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-10">
                    <div>
                        <h1 className="text-6xl lg:text-7xl font-black leading-none tracking-tight mb-6">
                            Job
                            <span className="block text-zinc-400">
                                Trends
                            </span>
                        </h1>

                        <p className="text-zinc-400 text-xl leading-9 max-w-3xl">
                            Analyze global engineering hiring
                            trends, salary growth, future
                            demand, market opportunities, and career growth potential.
                        </p>
                    </div>

                    {/* Stats */}
                    <div className="grid grid-cols-2 gap-5">
                        <div className="rounded-3xl border border-zinc-900 bg-zinc-900/10 p-6 min-w-[180px]">
                            <p className="text-zinc-400 text-sm mb-2">
                                Industries
                            </p>

                            <h3 className="text-5xl font-black text-white">
                                200+
                            </h3>
                        </div>

                        <div className="rounded-3xl border border-zinc-900 bg-zinc-900/10 p-6 min-w-[180px]">
                            <p className="text-zinc-400 text-sm mb-2">
                                Data Sources
                            </p>

                            <h3 className="text-5xl font-black text-white">
                                Global
                            </h3>
                        </div>
                    </div>
                </div>
            </motion.div>

            {/* Main Container */}
            <motion.div
                initial={{
                    opacity: 0,
                    y: 30,
                }}
                animate={{
                    opacity: 1,
                    y: 0,
                }}
                className="relative overflow-hidden rounded-[40px] border border-zinc-900 bg-zinc-950"
            >
                {/* Header */}
                <div className="relative z-10 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-8 px-8 py-8 border-b border-zinc-900">
                    <div className="flex items-center gap-5">
                        <div className="relative">
                            <div className="relative w-20 h-20 rounded-[28px] bg-zinc-900 border border-zinc-800 flex items-center justify-center">
                                <TrendingUp className="w-10 h-10 text-white" />
                            </div>
                        </div>

                        <div>
                            <h2 className="text-3xl font-black">
                                Market Analyzer
                            </h2>

                            <p className="text-zinc-400 mt-2">
                                Real-time engineering market intelligence platform
                            </p>
                        </div>
                    </div>

                    <div className="flex items-center gap-3 px-5 py-3 rounded-2xl border border-zinc-900 bg-zinc-900/10">
                        <div className="w-2.5 h-2.5 rounded-full bg-zinc-500" />

                        <span className="text-sm font-semibold text-zinc-400">
                            Tracking Markets
                        </span>
                    </div>
                </div>

                {/* Content */}
                <div className="relative z-10 p-8 grid lg:grid-cols-3 gap-8">

                    {/* Left Side */}
                    <div className="lg:col-span-2 space-y-8">

                        {/* Role */}
                        <div className="rounded-[32px] border border-zinc-900 bg-zinc-900/10 p-8">

                            <div className="flex items-center gap-4 mb-6">
                                <div className="w-14 h-14 rounded-2xl bg-zinc-900 border border-zinc-850 flex items-center justify-center">
                                    <Target className="w-7 h-7 text-white" />
                                </div>

                                <div>
                                    <h3 className="text-2xl font-bold">
                                        Target Role
                                    </h3>

                                    <p className="text-zinc-400 mt-1">
                                        Analyze demand and market opportunities
                                    </p>
                                </div>
                            </div>

                            <div className="flex flex-col lg:flex-row gap-5">

                                <input
                                    value={role}
                                    onChange={(e) =>
                                        setRole(
                                            e.target
                                                .value
                                        )
                                    }
                                    placeholder="Software Engineer"
                                    className="flex-1 rounded-3xl border border-zinc-900 bg-zinc-950 p-6 text-white placeholder:text-zinc-650 outline-none focus:border-zinc-700 transition text-lg"
                                />

                                <button
                                    onClick={
                                        analyzeTrends
                                    }
                                    disabled={
                                        loading
                                    }
                                    className="group relative overflow-hidden px-8 py-5 rounded-3xl bg-white text-black text-lg font-black transition-all duration-300 hover:bg-zinc-200"
                                >
                                    <div className="relative flex items-center justify-center gap-4">
                                        {loading ? (
                                            <>
                                                <Loader2 className="w-5 h-5 animate-spin" />

                                                Analyzing...
                                            </>
                                        ) : (
                                            <>
                                                Analyze Market

                                                <ArrowUpRight className="w-5 h-5 group-hover:-translate-y-1 group-hover:translate-x-1 transition" />
                                            </>
                                        )}
                                    </div>
                                </button>
                            </div>
                        </div>

                        {/* Loading */}
                        <AnimatePresence>
                            {loading && (
                                <motion.div
                                    initial={{
                                        opacity: 0,
                                    }}
                                    animate={{
                                        opacity: 1,
                                    }}
                                    className="rounded-[36px] border border-zinc-900 bg-zinc-900/10 p-10"
                                >
                                    <div className="flex items-center gap-6">

                                        <div className="w-20 h-20 rounded-3xl bg-zinc-900 border border-zinc-800 flex items-center justify-center">
                                            <Loader2 className="w-10 h-10 animate-spin text-white" />
                                        </div>

                                        <div>
                                            <h3 className="text-3xl font-black mb-3 text-white">
                                                Analyzing global market trends...
                                            </h3>

                                            <p className="text-zinc-400 text-lg leading-8">
                                                Evaluating hiring demand, salary growth, technology integration, industry adoption, and future engineering market opportunities.
                                            </p>
                                        </div>
                                    </div>
                                </motion.div>
                            )}
                        </AnimatePresence>
                    </div>

                    {/* Right Side */}
                    <div className="space-y-6">

                        <div className="rounded-[32px] border border-zinc-900 bg-zinc-900/10 p-8">
                            <div className="w-16 h-16 rounded-3xl bg-zinc-900 border border-zinc-800 flex items-center justify-center text-3xl mb-6">
                                <Briefcase className="w-8 h-8 text-white" />
                            </div>

                            <h3 className="text-2xl font-bold mb-4">
                                Market Intelligence
                            </h3>

                            <p className="text-zinc-400 leading-8">
                                Analyze worldwide engineering demand, automation impact, emerging technologies, and future hiring opportunities.
                            </p>
                        </div>

                        <div className="rounded-[32px] border border-zinc-900 bg-zinc-900/10 p-8">

                            <div className="flex items-center gap-4 mb-6">
                                <Cpu className="w-7 h-7 text-zinc-400" />

                                <h3 className="text-xl font-bold">
                                    Analysis Dimensions
                                </h3>
                            </div>

                            <div className="space-y-5">
                                {[
                                    "Hiring Demand",
                                    "Salary Growth",
                                    "Technology Impact",
                                    "Future Scope",
                                    "Industry Trends",
                                ].map(
                                    (
                                        item
                                    ) => (
                                        <div
                                            key={
                                                item
                                            }
                                            className="flex items-center gap-4"
                                        >
                                            <CheckCircle2 className="w-5 h-5 text-zinc-400 shrink-0" />

                                            <span className="text-zinc-300">
                                                {
                                                    item
                                                }
                                            </span>
                                        </div>
                                    )
                                )}
                            </div>
                        </div>

                        {/* Trend Cards */}
                        <div className="grid grid-cols-2 gap-5">

                            <div className="rounded-3xl border border-zinc-900 bg-zinc-900/10 p-6">
                                <Activity className="w-8 h-8 text-zinc-400 mb-4" />

                                <p className="text-zinc-400 text-sm mb-2">
                                    Hiring Growth
                                </p>

                                <h3 className="text-3xl font-black">
                                    +42%
                                </h3>
                            </div>

                            <div className="rounded-3xl border border-zinc-900 bg-zinc-900/10 p-6">
                                <Globe2 className="w-8 h-8 text-zinc-400 mb-4" />

                                <p className="text-zinc-400 text-sm mb-2">
                                    Global Demand
                                </p>

                                <h3 className="text-3xl font-black">
                                    High
                                </h3>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Result */}
                <AnimatePresence>
                    {result && (
                        <motion.div
                            initial={{
                                opacity: 0,
                                y: 30,
                            }}
                            animate={{
                                opacity: 1,
                                y: 0,
                            }}
                            className="px-8 pb-8"
                        >
                            <div className="relative overflow-hidden rounded-[36px] border border-zinc-900 bg-zinc-900/10">

                                {/* Header */}
                                <div className="relative z-10 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6 border-b border-zinc-900 px-8 py-7">

                                    <div className="flex items-center gap-5">
                                        <div className="relative">
                                            <div className="relative w-16 h-16 rounded-3xl bg-zinc-900 border border-zinc-800 flex items-center justify-center">
                                                <BarChart3 className="w-8 h-8 text-white" />
                                            </div>
                                        </div>

                                        <div>
                                            <h3 className="text-3xl font-black text-white">
                                                Market Report
                                            </h3>

                                            <p className="text-zinc-400 mt-2">
                                                Real-time engineering market analysis
                                            </p>
                                        </div>
                                    </div>

                                    <div className="flex items-center gap-3 px-5 py-3 rounded-2xl border border-zinc-850 bg-zinc-900">
                                        <div className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse" />

                                        <span className="font-semibold text-zinc-350 text-sm">
                                            Analysis Complete
                                        </span>
                                    </div>
                                </div>

                                {/* Markdown Renderer */}
                                <div className="relative z-10 px-8 py-10">
                                    <div className="prose prose-invert max-w-none prose-pre:p-0 prose-pre:bg-transparent">

                                        <ReactMarkdown
                                            remarkPlugins={[
                                                remarkGfm,
                                            ]}
                                            rehypePlugins={[
                                                rehypeHighlight,
                                            ]}
                                            components={{
                                                h1: ({
                                                    children,
                                                }) => (
                                                    <div className="mt-14 mb-8 first:mt-0">
                                                        <h1 className="text-5xl font-black tracking-tight text-white mb-4">
                                                            {
                                                                children
                                                            }
                                                        </h1>

                                                        <div className="w-28 h-1 rounded-full bg-zinc-800" />
                                                    </div>
                                                ),

                                                h2: ({
                                                    children,
                                                }) => (
                                                    <div className="mt-12 mb-6 flex items-center gap-4">
                                                        <div className="w-12 h-12 rounded-2xl border border-zinc-900 bg-zinc-900/50 flex items-center justify-center">
                                                            <LineChart className="w-5 h-5 text-zinc-400" />
                                                        </div>

                                                        <h2 className="text-3xl font-black text-white">
                                                            {
                                                                children
                                                            }
                                                        </h2>
                                                    </div>
                                                ),

                                                h3: ({
                                                    children,
                                                }) => (
                                                    <h3 className="text-2xl font-bold text-zinc-150 mt-10 mb-5">
                                                        {
                                                            children
                                                        }
                                                    </h3>
                                                ),

                                                p: ({
                                                    children,
                                                }) => (
                                                    <p className="text-zinc-400 leading-9 mb-6 text-[15px]">
                                                        {
                                                            children
                                                        }
                                                    </p>
                                                ),

                                                ul: ({
                                                    children,
                                                }) => (
                                                    <ul className="space-y-4 my-8">
                                                        {
                                                            children
                                                        }
                                                    </ul>
                                                ),

                                                li: ({
                                                    children,
                                                }) => (
                                                    <li className="flex items-start gap-4 rounded-2xl border border-zinc-900 bg-zinc-950/40 px-5 py-4 hover:bg-zinc-900/20 transition-all duration-300">
                                                        <div className="mt-2 w-2 h-2 rounded-full bg-zinc-500 shrink-0" />

                                                        <span className="text-zinc-350 leading-8">
                                                            {
                                                                children
                                                            }
                                                        </span>
                                                    </li>
                                                ),

                                                strong: ({
                                                    children,
                                                }) => (
                                                    <strong className="font-bold text-white">
                                                        {
                                                            children
                                                        }
                                                    </strong>
                                                ),

                                                code({
                                                    inline,
                                                    children,
                                                    ...props
                                                }: any) {
                                                    return !inline ? (
                                                        <div className="my-10 overflow-hidden rounded-3xl border border-zinc-900 bg-zinc-950 shadow-2xl">
                                                            <div className="flex items-center gap-2 border-b border-zinc-900 px-5 py-4 bg-zinc-900/50">
                                                                <div className="w-3 h-3 rounded-full bg-zinc-800" />

                                                                <div className="w-3 h-3 rounded-full bg-zinc-800" />

                                                                <div className="w-3 h-3 rounded-full bg-zinc-800" />
                                                            </div>

                                                            <pre className="overflow-x-auto p-6 text-sm">
                                                                <code
                                                                    {
                                                                    ...props
                                                                    }
                                                                >
                                                                    {
                                                                        children
                                                                    }
                                                                </code>
                                                            </pre>
                                                        </div>
                                                    ) : (
                                                        <code className="rounded-lg border border-zinc-900 bg-zinc-900/30 px-2 py-1 text-zinc-200 text-sm">
                                                            {
                                                                children
                                                            }
                                                        </code>
                                                    )
                                                },
                                            }}
                                        >
                                            {
                                                result
                                            }
                                        </ReactMarkdown>
                                    </div>
                                </div>
                            </div>
                        </motion.div>
                    )}
                </AnimatePresence>
            </motion.div>
        </div>
    )
}