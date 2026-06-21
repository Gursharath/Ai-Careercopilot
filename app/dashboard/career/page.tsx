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
    Target,
    Zap,
    Stars,
    TrendingUp,
    Cpu,
    Briefcase,
    CheckCircle2,
    BarChart3,
} from "lucide-react"

export default function CareerPage() {
    const [skills, setSkills] =
        useState("")

    const [interests, setInterests] =
        useState("")

    const [workStyle, setWorkStyle] =
        useState("")

    const [loading, setLoading] =
        useState(false)

    const [result, setResult] =
        useState("")

    const [mlScores, setMlScores] =
        useState<any>(null)

    async function analyzeCareer() {
        if (
            !skills ||
            !interests ||
            !workStyle
        )
            return

        setLoading(true)

        try {
            const response =
                await fetch(
                    "/api/career",
                    {
                        method: "POST",

                        headers: {
                            "Content-Type":
                                "application/json",
                        },

                        body: JSON.stringify(
                            {
                                skills,
                                interests,
                                workStyle,
                            }
                        ),
                    }
                )

            const data =
                await response.json()

            setResult(
                data.result
            )

            setMlScores(
                data.mlPredictions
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
                        Career Intelligence Engine
                    </span>
                </div>

                <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-10">
                    <div>
                        <h1 className="text-6xl lg:text-7xl font-black leading-none tracking-tight mb-6">
                            Career
                            <span className="block text-zinc-400">
                                Recommendation
                            </span>
                        </h1>

                        <p className="text-zinc-400 text-xl leading-9 max-w-3xl">
                            Analyze your skills, personality, interests, and work style using advanced analysis tools to discover your ideal engineering career path.
                        </p>
                    </div>

                    {/* Stats */}
                    <div className="grid grid-cols-2 gap-5">
                        <div className="rounded-3xl border border-zinc-900 bg-zinc-900/10 p-6 min-w-[180px]">
                            <p className="text-zinc-400 text-sm mb-2">
                                Match Accuracy
                            </p>

                            <h3 className="text-5xl font-black">
                                97%
                            </h3>
                        </div>

                        <div className="rounded-3xl border border-zinc-900 bg-zinc-900/10 p-6 min-w-[180px]">
                            <p className="text-zinc-400 text-sm mb-2">
                                Career Roles
                            </p>

                            <h3 className="text-5xl font-black">
                                150+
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
                className="relative overflow-hidden rounded-[40px] border border-zinc-900 bg-zinc-950"
            >
                {/* Header */}
                <div className="relative z-10 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-8 px-8 py-8 border-b border-zinc-900">
                    <div className="flex items-center gap-5">
                        <div className="relative">
                            <div className="relative w-20 h-20 rounded-[28px] bg-zinc-900 border border-zinc-800 flex items-center justify-center">
                                <BrainCircuit className="w-10 h-10 text-white" />
                            </div>
                        </div>

                        <div>
                            <h2 className="text-3xl font-black">
                                Career Scanner
                            </h2>

                            <p className="text-zinc-400 mt-2">
                                Personalized engineering career analysis platform
                            </p>
                        </div>
                    </div>

                    <div className="flex items-center gap-3 px-5 py-3 rounded-2xl border border-zinc-900 bg-zinc-900/10">
                        <div className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse" />

                        <span className="text-sm font-semibold text-zinc-400">
                            Scanner Active
                        </span>
                    </div>
                </div>

                {/* Content */}
                <div className="relative z-10 p-8 grid lg:grid-cols-3 gap-8">
                    {/* Left Side */}
                    <div className="lg:col-span-2 space-y-8">
                        {/* Skills */}
                        <div className="rounded-[32px] border border-zinc-900 bg-zinc-900/10 p-8">
                            <div className="flex items-center gap-4 mb-6">
                                <div className="w-14 h-14 rounded-2xl bg-zinc-900 border border-zinc-800 flex items-center justify-center">
                                    <Zap className="w-7 h-7 text-white" />
                                </div>

                                <div>
                                    <h3 className="text-2xl font-bold">
                                        Technical Skills
                                    </h3>

                                    <p className="text-zinc-400 mt-1">
                                        Technologies and tools you know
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
                                placeholder="React, Python, AI, Machine Learning..."
                                className="w-full h-40 rounded-3xl border border-zinc-900 bg-zinc-950 p-6 text-white placeholder:text-zinc-650 outline-none focus:border-zinc-700 transition resize-none text-lg leading-8"
                            />
                        </div>

                        {/* Interests */}
                        <div className="rounded-[32px] border border-zinc-900 bg-zinc-900/10 p-8">
                            <div className="flex items-center gap-4 mb-6">
                                <div className="w-14 h-14 rounded-2xl bg-zinc-900 border border-zinc-800 flex items-center justify-center">
                                    <Rocket className="w-7 h-7 text-white" />
                                </div>

                                <div>
                                    <h3 className="text-2xl font-bold">
                                        Career Interests
                                    </h3>

                                    <p className="text-zinc-400 mt-1">
                                        What excites you most in tech
                                    </p>
                                </div>
                            </div>

                            <textarea
                                value={
                                    interests
                                }
                                onChange={(e) =>
                                    setInterests(
                                        e.target
                                            .value
                                    )
                                }
                                placeholder="AI, startups, backend systems, product engineering..."
                                className="w-full h-40 rounded-3xl border border-zinc-900 bg-zinc-950 p-6 text-white placeholder:text-zinc-655 outline-none focus:border-zinc-700 transition resize-none text-lg leading-8"
                            />
                        </div>

                        {/* Work Style */}
                        <div className="rounded-[32px] border border-zinc-900 bg-zinc-900/10 p-8">
                            <div className="flex items-center gap-4 mb-6">
                                <div className="w-14 h-14 rounded-2xl bg-zinc-900 border border-zinc-800 flex items-center justify-center">
                                    <Briefcase className="w-7 h-7 text-white" />
                                </div>

                                <div>
                                    <h3 className="text-2xl font-bold">
                                        Preferred Work Style
                                    </h3>

                                    <p className="text-zinc-400 mt-1">
                                        Your ideal engineering environment
                                    </p>
                                </div>
                            </div>

                            <select
                                value={
                                    workStyle
                                }
                                onChange={(e) =>
                                    setWorkStyle(
                                        e.target
                                            .value
                                    )
                                }
                                className="w-full rounded-3xl border border-zinc-900 bg-zinc-955 p-6 text-white outline-none focus:border-zinc-700 transition text-lg"
                            >
                                <option className="bg-zinc-950">
                                    Select work style
                                </option>

                                <option className="bg-zinc-950">
                                    Remote
                                </option>

                                <option className="bg-zinc-950">
                                    Hybrid
                                </option>

                                <option className="bg-zinc-950">
                                    Office
                                </option>
                            </select>
                        </div>

                        {/* Button */}
                        <button
                            onClick={
                                analyzeCareer
                            }
                            disabled={
                                loading
                            }
                            className="group relative overflow-hidden w-full lg:w-auto px-10 py-5 rounded-3xl bg-white text-black text-xl font-black transition-all duration-300 hover:bg-zinc-200 disabled:opacity-50"
                        >
                            <div className="relative flex items-center justify-center gap-4">
                                {loading ? (
                                    <>
                                        <Loader2 className="w-6 h-6 animate-spin" />

                                        Analyzing...
                                    </>
                                ) : (
                                    <>
                                        Analyze Career

                                        <ArrowUpRight className="w-6 h-6 group-hover:-translate-y-1 group-hover:translate-x-1 transition" />
                                    </>
                                )}
                            </div>
                        </button>
                    </div>

                    {/* Right Side */}
                    <div className="space-y-6">
                        <div className="rounded-[32px] border border-zinc-900 bg-zinc-900/10 p-8">
                            <div className="w-16 h-16 rounded-3xl bg-zinc-900 border border-zinc-800 flex items-center justify-center text-3xl mb-6">
                                <Rocket className="w-8 h-8 text-white" />
                            </div>

                            <h3 className="text-2xl font-bold mb-4">
                                Career Intelligence
                            </h3>

                            <p className="text-zinc-400 leading-8">
                                Discover your strongest engineering career path using skills mapping and custom prediction engines.
                            </p>
                        </div>

                        <div className="rounded-[32px] border border-zinc-900 bg-zinc-900/10 p-8">
                            <div className="flex items-center gap-4 mb-6">
                                <Cpu className="w-7 h-7 text-zinc-400" />

                                <h3 className="text-xl font-bold">
                                    Key Dimensions
                                </h3>
                            </div>

                            <div className="space-y-5">
                                {[
                                    "Career Fit",
                                    "Engineering Strength",
                                    "Technical Readiness",
                                    "Growth Potential",
                                    "Industry Alignment",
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
                        <div className="rounded-[32px] border border-zinc-900 bg-zinc-900/10 p-8">
                            <div className="flex items-center gap-5">
                                <div className="w-16 h-16 rounded-3xl bg-zinc-900 border border-zinc-800 flex items-center justify-center">
                                    <Loader2 className="w-8 h-8 animate-spin text-white" />
                                </div>

                                <div>
                                    <h3 className="text-2xl font-bold mb-2">
                                        Analyzing your career fit...
                                    </h3>

                                    <p className="text-zinc-400 leading-7">
                                        Evaluating skills, personality, engineering strengths, and future growth potential.
                                    </p>
                                </div>
                            </div>
                        </div>
                    </motion.div>
                )}

                {/* ML Scores */}
                <AnimatePresence>
                    {mlScores && (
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
                            <div className="rounded-[36px] border border-zinc-900 bg-zinc-900/10 overflow-hidden">
                                <div className="flex items-center gap-4 px-8 py-6 border-b border-zinc-900">
                                    <div className="w-16 h-16 rounded-3xl bg-zinc-900 border border-zinc-800 flex items-center justify-center">
                                        <BarChart3 className="w-8 h-8 text-white" />
                                    </div>

                                    <div>
                                        <h2 className="text-3xl font-black">
                                            Prediction Scores
                                        </h2>

                                        <p className="text-zinc-400 mt-1">
                                            Career compatibility analysis
                                        </p>
                                    </div>
                                </div>

                                <div className="p-8 space-y-8">
                                    {Object.entries(
                                        mlScores
                                    ).map(
                                        ([
                                            career,
                                            score,
                                        ]) => (
                                            <div
                                                key={
                                                    career
                                                }
                                            >
                                                <div className="flex items-center justify-between mb-4">
                                                    <span className="text-lg font-bold text-white">
                                                        {
                                                            career
                                                        }
                                                    </span>

                                                    <span className="text-zinc-300 font-bold text-lg">
                                                        {String(
                                                            score
                                                        )}
                                                        %
                                                    </span>
                                                </div>

                                                <div className="w-full h-5 rounded-full bg-zinc-900 overflow-hidden border border-zinc-850">
                                                    <motion.div
                                                        initial={{
                                                            width: 0,
                                                        }}
                                                        animate={{
                                                            width: `${score}%`,
                                                        }}
                                                        transition={{
                                                            duration: 1,
                                                        }}
                                                        className="h-full rounded-full bg-white"
                                                    />
                                                </div>
                                            </div>
                                        )
                                    )}
                                </div>
                            </div>
                        </motion.div>
                    )}
                </AnimatePresence>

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
                                                <Stars className="w-8 h-8 text-white" />
                                            </div>
                                        </div>

                                        <div>
                                            <h3 className="text-3xl font-black text-white">
                                                Career Report
                                            </h3>

                                            <p className="text-zinc-400 mt-2">
                                                Personalized engineering career strategy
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
                                                            <TrendingUp className="w-5 h-5 text-zinc-400" />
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