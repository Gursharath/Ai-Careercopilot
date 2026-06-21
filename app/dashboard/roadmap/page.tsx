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
    Rocket,
    Loader2,
    ArrowUpRight,
    Target,
    Stars,
    CheckCircle2,
    Zap,
    TrendingUp,
    Activity,
    Briefcase,
    Compass,
} from "lucide-react"

export default function RoadmapPage() {
    const [skills, setSkills] =
        useState("")

    const [targetRole, setTargetRole] =
        useState("")

    const [loading, setLoading] =
        useState(false)

    const [result, setResult] =
        useState("")

    async function generateRoadmap() {
        if (!skills || !targetRole)
            return

        setLoading(true)

        try {
            const response =
                await fetch(
                    "/api/roadmap",
                    {
                        method: "POST",

                        headers: {
                            "Content-Type":
                                "application/json",
                        },

                        body: JSON.stringify(
                            {
                                skills,
                                targetRole,
                            }
                        ),
                    }
                )

            const data =
                await response.json()

            setResult(
                data.roadmap
            )
        } catch (error) {
            console.error(error)
        }

        setLoading(false)
    }

    return (
        <div className="relative max-w-6xl mx-auto w-full text-white overflow-hidden">
            {/* Background Glow */}
            <div className="absolute inset-0 overflow-hidden pointer-events-none -z-10 bg-zinc-950" />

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
                <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-slate-800 bg-slate-900/50 mb-8">
                    <Activity className="w-4 h-4 text-indigo-400" />

                    <span className="text-sm text-slate-400 font-medium">
                        Career Planning Engine
                    </span>
                </div>

                <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-10">
                    <div>
                        <h1 className="text-6xl lg:text-7xl font-black leading-none tracking-tight mb-6">
                            Career
                            <span className="block bg-gradient-to-r from-zinc-200 via-zinc-450 to-white bg-clip-text text-transparent">
                                Roadmap
                            </span>
                        </h1>

                        <p className="text-zinc-400 text-xl leading-9 max-w-3xl">
                            Generate a personalized
                            roadmap with skill-gap analysis,
                            learning paths, projects,
                            interview preparation, and
                            industry-ready guidance.
                        </p>
                    </div>

                    {/* Stats */}
                    <div className="grid grid-cols-2 gap-5">
                        <div className="rounded-3xl border border-zinc-900 bg-zinc-900/20 p-6 min-w-[180px]">
                            <p className="text-zinc-400 text-sm mb-2">
                                Precision
                            </p>

                            <h3 className="text-5xl font-black">
                                96%
                            </h3>
                        </div>

                        <div className="rounded-3xl border border-zinc-900 bg-zinc-900/20 p-6 min-w-[180px]">
                            <p className="text-zinc-400 text-sm mb-2">
                                Roadmaps
                            </p>

                            <h3 className="text-5xl font-black">
                                10K+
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
                transition={{
                    delay: 0.1,
                }}
                className="relative overflow-hidden rounded-[40px] border border-zinc-900 bg-zinc-900/10"
            >
                {/* Header */}
                <div className="relative z-10 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-8 px-8 py-8 border-b border-zinc-900">
                    <div className="flex items-center gap-5">
                        <div className="relative w-20 h-20 rounded-[28px] bg-zinc-900 border border-zinc-800 flex items-center justify-center shadow-2xl">
                            <Briefcase className="w-10 h-10 text-zinc-300" />
                        </div>

                        <div>
                            <h2 className="text-3xl font-black">
                                Roadmap Generator
                            </h2>

                            <p className="text-zinc-400 mt-2">
                                Personalized engineering
                                growth planner
                            </p>
                        </div>
                    </div>

                    <div className="flex items-center gap-3 px-5 py-3 rounded-2xl border border-emerald-500/20 bg-emerald-500/10">
                        <div className="w-3 h-3 rounded-full bg-emerald-400 animate-pulse" />

                        <span className="text-sm font-semibold text-emerald-400">
                            System Ready
                        </span>
                    </div>
                </div>

                {/* Content */}
                <div className="relative z-10 p-8 grid lg:grid-cols-3 gap-8">
                    {/* Left Form */}
                    <div className="lg:col-span-2 space-y-8">
                        {/* Skills */}
                        <div className="rounded-[32px] border border-white/10 bg-black/20 backdrop-blur-2xl p-8">
                            <div className="flex items-center gap-4 mb-6">
                                <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-indigo-600 to-emerald-500 flex items-center justify-center">
                                    <Zap className="w-7 h-7 text-white" />
                                </div>

                                <div>
                                    <h3 className="text-2xl font-bold">
                                        Current Skills
                                    </h3>

                                    <p className="text-slate-400 mt-1">
                                        List your current technical
                                        stack
                                    </p>
                                </div>
                            </div>

                            <textarea
                                value={skills}
                                onChange={(e) =>
                                    setSkills(
                                        e.target
                                            .value
                                    )
                                }
                                placeholder="React, Next.js, Python, Tailwind CSS, Machine Learning..."
                                className="w-full h-40 rounded-3xl border border-zinc-900 bg-zinc-900/10 p-6 text-white placeholder:text-zinc-500 outline-none focus:border-zinc-750 transition resize-none text-lg leading-8"
                            />
                        </div>

                        {/* Target Role */}
                        <div className="rounded-[32px] border border-zinc-900 bg-zinc-900/10 p-8">
                            <div className="flex items-center gap-4 mb-6">
                                <div className="w-14 h-14 rounded-2xl bg-zinc-900 border border-zinc-800 flex items-center justify-center">
                                    <Target className="w-7 h-7 text-white" />
                                </div>

                                <div>
                                    <h3 className="text-2xl font-bold">
                                        Target Role
                                    </h3>

                                    <p className="text-zinc-400 mt-1">
                                        Choose your dream
                                        career position
                                    </p>
                                </div>
                            </div>

                            <input
                                value={
                                    targetRole
                                }
                                onChange={(e) =>
                                    setTargetRole(
                                        e.target
                                            .value
                                    )
                                }
                                placeholder="Lead Software Engineer"
                                className="w-full rounded-3xl border border-zinc-900 bg-zinc-900/10 p-6 text-white placeholder:text-zinc-500 outline-none focus:border-zinc-750 transition text-lg"
                            />
                        </div>

                        {/* Button */}
                        <button
                            onClick={
                                generateRoadmap
                            }
                            disabled={
                                loading
                            }
                            className="group relative overflow-hidden w-full lg:w-auto px-10 py-5 rounded-3xl bg-indigo-600 text-white text-xl font-black transition-all duration-300 hover:bg-indigo-500 disabled:opacity-50 shadow-lg shadow-indigo-950/20"
                        >
                            <div className="relative flex items-center justify-center gap-4">
                                {loading ? (
                                    <>
                                        <Loader2 className="w-6 h-6 animate-spin" />

                                        Generating...
                                    </>
                                ) : (
                                    <>
                                        Generate Roadmap

                                        <ArrowUpRight className="w-6 h-6 group-hover:-translate-y-1 group-hover:translate-x-1 transition" />
                                    </>
                                )}
                            </div>
                        </button>
                    </div>

                    {/* Right Side Cards */}
                    <div className="space-y-6">
                        <div className="rounded-[32px] border border-zinc-900 bg-zinc-900/20 p-8">
                            <div className="w-16 h-16 rounded-3xl bg-zinc-900 border border-zinc-850 flex items-center justify-center text-3xl mb-6 shadow-2xl">
                                🚀
                            </div>

                            <h3 className="text-2xl font-bold mb-4">
                                Planning Engine
                            </h3>

                            <p className="text-zinc-350 leading-8">
                                Smart consolidated analysis generates
                                step-by-step learning paths,
                                project ideas, interview prep,
                                and hiring strategies.
                            </p>
                        </div>

                        <div className="rounded-[32px] border border-slate-900 bg-slate-900/15 p-8">
                            <div className="flex items-center gap-4 mb-6">
                                <TrendingUp className="w-7 h-7 text-indigo-400" />

                                <h3 className="text-xl font-bold">
                                    What You Get
                                </h3>
                            </div>

                            <div className="space-y-5">
                                {[
                                    "Skill Gap Analysis",
                                    "Consolidated Learning Path",
                                    "Project Recommendations",
                                    "Interview Preparation",
                                    "Industry Roadmap",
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
                                            <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0" />

                                            <span className="text-zinc-350">
                                                {
                                                    item
                                                }
                                            </span>
                                        </div>
                                    )
                                )}
                            </div>
                        </div>
                    </div>
                </div>

                {/* Loading */}
                {loading && (
                    <motion.div
                        initial={{
                            opacity: 0,
                        }}
                        animate={{
                            opacity: 1,
                        }}
                        className="px-8 pb-8"
                    >
                        <div className="rounded-[32px] border border-zinc-900 bg-zinc-900/15 p-8">
                            <div className="flex items-center gap-5">
                                <div className="w-16 h-16 rounded-3xl bg-zinc-900 border border-zinc-850 flex items-center justify-center">
                                    <Loader2 className="w-8 h-8 animate-spin text-zinc-300" />
                                </div>

                                <div>
                                    <h3 className="text-2xl font-bold mb-2">
                                        Generating your roadmap...
                                    </h3>

                                    <p className="text-zinc-400 leading-7">
                                        Building personalized
                                        learning paths,
                                        projects, and career
                                        milestones.
                                    </p>
                                </div>
                            </div>
                        </div>
                    </motion.div>
                )}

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
                            className="relative z-10 p-8 pt-0"
                        >
                            <div className="relative overflow-hidden rounded-[36px] border border-zinc-900 bg-zinc-900/15">
                                {/* Header */}
                                <div className="flex items-center justify-between px-8 py-6 border-b border-zinc-900">
                                    <div className="flex items-center gap-4">
                                        <div className="w-16 h-16 rounded-3xl bg-zinc-900 border border-zinc-800 flex items-center justify-center shadow-2xl">
                                            <Compass className="w-8 h-8 text-white" />
                                        </div>

                                        <div>
                                            <h2 className="text-3xl font-black">
                                                Career Roadmap
                                            </h2>

                                            <p className="text-zinc-400 mt-1">
                                                Personalized
                                                career growth
                                                strategy
                                            </p>
                                        </div>
                                    </div>

                                    <div className="hidden lg:flex items-center gap-3 px-5 py-3 rounded-2xl border border-zinc-850 bg-zinc-900/50">
                                        <Rocket className="w-5 h-5 text-zinc-400" />

                                        <span className="font-semibold text-zinc-300">
                                            Future Ready
                                        </span>
                                    </div>
                                </div>

                                {/* Content */}
                                <div className="relative overflow-hidden bg-zinc-950">

                                    {/* AI Header */}
                                    <div className="relative z-10 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6 border-b border-zinc-900 px-8 py-7 mb-8">

                                        <div className="flex items-center gap-5">
                                            <div className="relative w-16 h-16 rounded-3xl bg-zinc-905 border border-zinc-800 flex items-center justify-center shadow-2xl">
                                                <Briefcase className="w-8 h-8 text-zinc-300" />
                                            </div>

                                            <div>
                                                <h3 className="text-3xl font-black text-white">
                                                    Career Strategy Report
                                                </h3>

                                                <p className="text-zinc-400 mt-2">
                                                    Personalized Growth Analysis
                                                </p>
                                            </div>
                                        </div>

                                        <div className="flex items-center gap-3 px-5 py-3 rounded-2xl border border-emerald-500/20 bg-emerald-500/10">
                                            <div className="w-3 h-3 rounded-full bg-emerald-400 animate-pulse" />

                                            <span className="font-semibold text-emerald-400">
                                                Roadmap Generated
                                            </span>
                                        </div>
                                    </div>

                                    {/* Markdown Content */}
                                    <div className="relative z-10 px-8 pb-8">
                                        <div className="prose prose-invert max-w-none prose-pre:p-0 prose-pre:bg-transparent">

                                            <ReactMarkdown
                                                remarkPlugins={[remarkGfm]}
                                                rehypePlugins={[rehypeHighlight]}
                                                components={{

                                                    h1: ({
                                                        children,
                                                    }) => (
                                                        <div className="mt-14 mb-8 first:mt-0">
                                                            <h1 className="text-5xl font-black tracking-tight text-white mb-4">
                                                                {children}
                                                            </h1>

                                                            <div className="w-28 h-1 rounded-full bg-zinc-800" />
                                                        </div>
                                                    ),

                                                    h2: ({
                                                        children,
                                                    }) => (
                                                        <div className="mt-12 mb-6 flex items-center gap-4">

                                                            <div className="w-12 h-12 rounded-2xl border border-zinc-800 bg-zinc-900 flex items-center justify-center">
                                                                <Rocket className="w-5 h-5 text-zinc-300" />
                                                            </div>

                                                            <h2 className="text-3xl font-black text-white">
                                                                {children}
                                                            </h2>
                                                        </div>
                                                    ),

                                                    h3: ({
                                                        children,
                                                    }) => (
                                                        <h3 className="text-2xl font-bold text-zinc-300 mt-10 mb-5">
                                                            {children}
                                                        </h3>
                                                    ),

                                                    h4: ({
                                                        children,
                                                    }) => (
                                                        <h4 className="text-xl font-bold text-zinc-400 mt-8 mb-4">
                                                            {children}
                                                        </h4>
                                                    ),

                                                    p: ({
                                                        children,
                                                    }) => (
                                                        <p className="text-zinc-350 leading-9 mb-6 text-[15px]">
                                                            {children}
                                                        </p>
                                                    ),

                                                    ul: ({
                                                        children,
                                                    }) => (
                                                        <ul className="space-y-4 my-8">
                                                            {children}
                                                        </ul>
                                                    ),

                                                    ol: ({
                                                        children,
                                                    }) => (
                                                        <ol className="space-y-4 my-8">
                                                            {children}
                                                        </ol>
                                                    ),

                                                    li: ({
                                                        children,
                                                    }) => (
                                                        <li className="flex items-start gap-4 rounded-2xl border border-zinc-900 bg-zinc-900/10 px-5 py-4 hover:bg-zinc-900/20 transition-all duration-300">

                                                            <div className="mt-2 w-2.5 h-2.5 rounded-full bg-zinc-700 shrink-0" />

                                                            <span className="text-zinc-355 leading-8">
                                                                {children}
                                                            </span>
                                                        </li>
                                                    ),

                                                    strong: ({
                                                        children,
                                                    }) => (
                                                        <strong className="font-bold text-white">
                                                            {children}
                                                        </strong>
                                                    ),

                                                    blockquote: ({
                                                        children,
                                                    }) => (
                                                        <blockquote className="border-l-4 border-zinc-700 bg-zinc-900/10 rounded-r-3xl px-6 py-5 my-8 text-zinc-350 italic">
                                                            {children}
                                                        </blockquote>
                                                    ),

                                                    code({
                                                        inline,
                                                        children,
                                                        ...props
                                                    }: any) {

                                                        return !inline ? (
                                                            <div className="my-10 overflow-hidden rounded-3xl border border-zinc-900 bg-zinc-950 shadow-2xl">

                                                                {/* Fake Editor Header */}
                                                                <div className="flex items-center gap-2 border-b border-zinc-900 px-5 py-4 bg-zinc-900/20">
                                                                    <div className="w-3 h-3 rounded-full bg-zinc-800" />

                                                                    <div className="w-3 h-3 rounded-full bg-zinc-800" />

                                                                    <div className="w-3 h-3 rounded-full bg-zinc-800" />
                                                                </div>

                                                                <pre className="overflow-x-auto p-6 text-sm">
                                                                    <code {...props}>
                                                                        {children}
                                                                    </code>
                                                                </pre>
                                                            </div>
                                                        ) : (
                                                            <code className="rounded-lg border border-zinc-900 bg-zinc-900/30 px-2 py-1 text-zinc-300 text-sm">
                                                                {children}
                                                            </code>
                                                        )
                                                    },

                                                    table: ({
                                                        children,
                                                    }) => (
                                                        <div className="overflow-x-auto my-10 rounded-3xl border border-zinc-900">
                                                            <table className="w-full border-collapse">
                                                                {children}
                                                            </table>
                                                        </div>
                                                    ),

                                                    thead: ({
                                                        children,
                                                    }) => (
                                                        <thead className="bg-zinc-900/30">
                                                            {children}
                                                        </thead>
                                                    ),

                                                    th: ({
                                                        children,
                                                    }) => (
                                                        <th className="border-b border-zinc-900 px-6 py-4 text-left text-white font-bold">
                                                            {children}
                                                        </th>
                                                    ),

                                                    td: ({
                                                        children,
                                                    }) => (
                                                        <td className="border-b border-zinc-900 px-6 py-4 text-zinc-350">
                                                            {children}
                                                        </td>
                                                    ),

                                                    hr: () => (
                                                        <div className="my-12 h-px bg-gradient-to-r from-transparent via-zinc-800 to-transparent" />
                                                    ),
                                                }}
                                            >
                                                {result}
                                            </ReactMarkdown>
                                        </div>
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