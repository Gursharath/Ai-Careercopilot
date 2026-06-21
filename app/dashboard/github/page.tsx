"use client"

import { useState } from "react"

import { motion, AnimatePresence } from "framer-motion"

import ReactMarkdown from "react-markdown"

import remarkGfm from "remark-gfm"

import rehypeHighlight from "rehype-highlight"

import "highlight.js/styles/github-dark.css"

import {
    GitBranch,
    Loader2,
    ArrowUpRight,
    Activity,
    ShieldCheck,
    TrendingUp,
    Cpu,
    CheckCircle2,
} from "lucide-react"

export default function GithubPage() {
    const [username, setUsername] =
        useState("")

    const [loading, setLoading] =
        useState(false)

    const [result, setResult] =
        useState("")

    async function analyzeGithub() {
        if (!username) return

        setLoading(true)

        try {
            const response =
                await fetch(
                    "/api/github",
                    {
                        method: "POST",

                        headers: {
                            "Content-Type":
                                "application/json",
                        },

                        body: JSON.stringify(
                            {
                                username,
                            }
                        ),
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
                    <GitBranch className="w-4 h-4 text-zinc-400" />

                    <span className="text-sm text-zinc-400">
                        GitHub Portfolio Evaluation
                    </span>
                </div>

                <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-10">
                    <div>
                        <h1 className="text-6xl lg:text-7xl font-black leading-none tracking-tight mb-6">
                            GitHub
                            <span className="block text-zinc-100">
                                Analyzer
                            </span>
                        </h1>

                        <p className="text-zinc-400 text-xl leading-9 max-w-3xl">
                            Analyze repositories, coding consistency, contribution quality, 
                            and portfolio readiness using public GitHub profiles.
                        </p>
                    </div>

                    {/* Stats */}
                    <div className="grid grid-cols-2 gap-5">
                        <div className="rounded-3xl border border-zinc-900 bg-zinc-900/10 p-6 min-w-[180px]">
                            <p className="text-zinc-400 text-sm mb-2">
                                ATS Standards
                            </p>

                            <h3 className="text-5xl font-black text-white">
                                Ready
                            </h3>
                        </div>

                        <div className="rounded-3xl border border-zinc-900 bg-zinc-900/10 p-6 min-w-[180px]">
                            <p className="text-zinc-400 text-sm mb-2">
                                Profiles Evaluated
                            </p>

                            <h3 className="text-5xl font-black text-white">
                                50K+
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
                        <div className="relative">
                            <div className="relative w-20 h-20 rounded-[28px] bg-zinc-900 border border-zinc-800 flex items-center justify-center">
                                <GitBranch className="w-10 h-10 text-white" />
                            </div>
                        </div>

                        <div>
                            <h2 className="text-3xl font-black">
                                GitHub Scanner
                            </h2>

                            <p className="text-zinc-400 mt-2">
                                Portfolio and repository evaluation system
                            </p>
                        </div>
                    </div>

                    <div className="flex items-center gap-3 px-5 py-3 rounded-2xl border border-zinc-900 bg-zinc-900/10">
                        <div className="w-3 h-3 rounded-full bg-zinc-500" />

                        <span className="text-sm font-semibold text-zinc-400">
                            Scanner Active
                        </span>
                    </div>
                </div>

                {/* Content */}
                <div className="relative z-10 p-8 grid lg:grid-cols-3 gap-8">
                    {/* Left Side */}
                    <div className="lg:col-span-2 space-y-8">
                        {/* Username Input */}
                        <div className="rounded-[32px] border border-zinc-900 bg-zinc-950 p-8">
                            <div className="flex items-center gap-4 mb-6">
                                <div className="w-14 h-14 rounded-2xl bg-zinc-900 border border-zinc-800 flex items-center justify-center">
                                    <GitBranch className="w-7 h-7 text-zinc-400" />
                                </div>

                                <div>
                                    <h3 className="text-2xl font-bold">
                                        GitHub Username
                                    </h3>

                                    <p className="text-zinc-400 mt-1">
                                        Enter your GitHub profile username
                                    </p>
                                </div>
                            </div>

                            <div className="flex flex-col lg:flex-row gap-5">
                                <input
                                    value={
                                        username
                                    }
                                    onChange={(
                                        e
                                    ) =>
                                        setUsername(
                                            e
                                                .target
                                                .value
                                        )
                                    }
                                    placeholder="Enter GitHub username..."
                                    className="flex-1 rounded-3xl border border-zinc-900 bg-zinc-900/10 p-6 text-white placeholder:text-zinc-500 outline-none focus:border-zinc-850 transition text-lg"
                                />

                                <button
                                    onClick={
                                        analyzeGithub
                                    }
                                    disabled={
                                        loading
                                    }
                                    className="group relative overflow-hidden px-10 py-5 rounded-3xl bg-white text-black text-xl font-black transition-all duration-300 hover:scale-[1.02] disabled:opacity-50 disabled:hover:scale-100"
                                >
                                    <div className="absolute inset-0 bg-gradient-to-r from-white via-zinc-200 to-white opacity-0 group-hover:opacity-100 transition duration-500" />

                                    <div className="relative flex items-center justify-center gap-4">
                                        {loading ? (
                                            <>
                                                <Loader2 className="w-6 h-6 animate-spin" />

                                                Analyzing...
                                            </>
                                        ) : (
                                            <>
                                                Analyze

                                                <ArrowUpRight className="w-6 h-6 group-hover:-translate-y-1 group-hover:translate-x-1 transition" />
                                            </>
                                        )}
                                    </div>
                                </button>
                            </div>
                        </div>

                        {/* Features */}
                        <div className="grid md:grid-cols-2 gap-6">
                            <div className="rounded-[32px] border border-zinc-900 bg-zinc-900/10 p-8">
                                <div className="w-16 h-16 rounded-3xl bg-zinc-900 border border-zinc-800 flex items-center justify-center text-3xl mb-6 shadow-2xl">
                                    🚀
                                </div>

                                <h3 className="text-2xl font-bold mb-4">
                                    Portfolio Analysis
                                </h3>

                                <p className="text-zinc-350 leading-8">
                                    Analyze project quality,
                                    consistency, commit
                                    history, and engineering
                                    strength.
                                </p>
                            </div>

                            <div className="rounded-[32px] border border-zinc-900 bg-zinc-950 p-8">
                                <div className="flex items-center gap-4 mb-5">
                                    <Activity className="w-7 h-7 text-zinc-400" />

                                    <h3 className="text-xl font-bold">
                                        Key Metrics
                                    </h3>
                                </div>

                                <div className="space-y-5">
                                    {[
                                        "Code Quality",
                                        "Commit Consistency",
                                        "Project Complexity",
                                        "Tech Stack Strength",
                                        "Hiring Readiness",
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
                                                <CheckCircle2 className="w-5 h-5 text-zinc-450 shrink-0" />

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

                    {/* Right Side */}
                    <div className="space-y-6">
                        <div className="rounded-[32px] border border-zinc-900 bg-zinc-950 p-8">
                            <div className="flex items-center gap-4 mb-5">
                                <Cpu className="w-7 h-7 text-zinc-400" />

                                <h3 className="text-xl font-bold">
                                    Market Insights
                                </h3>
                            </div>

                            <p className="text-zinc-400 leading-8">
                                Recruiters strongly evaluate
                                GitHub activity, real-world
                                projects, and contribution
                                consistency during technical
                                hiring.
                            </p>
                        </div>

                        <div className="rounded-[32px] border border-zinc-900 bg-zinc-900/10 p-8">
                            <div className="w-16 h-16 rounded-3xl bg-zinc-900 border border-zinc-800 flex items-center justify-center text-3xl mb-6 shadow-2xl">
                                💻
                            </div>

                            <h3 className="text-2xl font-bold mb-4">
                                Engineering Reputation
                            </h3>

                            <p className="text-zinc-300 leading-8">
                                Build stronger repositories,
                                improve contribution graphs,
                                and optimize your public
                                engineering portfolio.
                            </p>
                        </div>

                        <div className="rounded-[32px] border border-zinc-900 bg-zinc-950 p-8">
                            <div className="flex items-center gap-4 mb-5">
                                <TrendingUp className="w-7 h-7 text-zinc-405" />

                                <h3 className="text-xl font-bold">
                                    Hiring Recommendation
                                </h3>
                            </div>

                            <p className="text-zinc-400 leading-8">
                                Developers with advanced
                                GitHub profiles receive
                                significantly better
                                shortlisting opportunities
                                during placements.
                            </p>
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
                        <div className="rounded-[32px] border border-zinc-900 bg-zinc-950 p-8">
                            <div className="flex items-center gap-5">
                                <div className="w-16 h-16 rounded-3xl bg-zinc-900 border border-zinc-800 flex items-center justify-center">
                                    <Loader2 className="w-8 h-8 animate-spin text-white" />
                                </div>

                                <div>
                                    <h3 className="text-2xl font-bold mb-2">
                                        Analyzing GitHub profile...
                                    </h3>

                                    <p className="text-zinc-400 leading-7">
                                        Evaluating repositories, commits, technologies, contribution patterns, and engineering quality.
                                    </p>
                                </div>
                            </div>
                        </div>
                    </motion.div>
                )}

                {/* Results */}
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
                            <div className="relative overflow-hidden rounded-[36px] border border-zinc-900 bg-zinc-950">
                                {/* Header */}
                                <div className="flex items-center justify-between px-8 py-6 border-b border-zinc-900">
                                    <div className="flex items-center gap-4">
                                        <div className="w-16 h-16 rounded-3xl bg-zinc-900 border border-zinc-800 flex items-center justify-center">
                                            <GitBranch className="w-8 h-8 text-white" />
                                        </div>

                                        <div>
                                            <h2 className="text-3xl font-black">
                                                GitHub Analysis
                                            </h2>

                                            <p className="text-zinc-400 mt-1">
                                                Portfolio analysis report
                                            </p>
                                        </div>
                                    </div>

                                    <div className="hidden lg:flex items-center gap-3 px-5 py-3 rounded-2xl border border-zinc-900 bg-zinc-900/10">
                                        <ShieldCheck className="w-5 h-5 text-zinc-400" />

                                        <span className="font-semibold text-zinc-400">
                                            Verified
                                        </span>
                                    </div>
                                </div>

                                {/* Result Content */}
                                <div className="p-8">
                                    <div className="relative overflow-hidden rounded-[32px] border border-zinc-900 bg-zinc-900/10">

                                        {/* Top Bar */}
                                        <div className="relative z-10 flex items-center justify-between border-b border-zinc-900 px-8 py-5">
                                            <div className="flex items-center gap-4">
                                                <div className="w-12 h-12 rounded-2xl bg-zinc-900 border border-zinc-800 flex items-center justify-center">
                                                    <GitBranch className="w-6 h-6 text-white" />
                                                </div>

                                                <div>
                                                    <h3 className="text-xl font-bold text-white">
                                                        Engineering Report
                                                    </h3>

                                                    <p className="text-sm text-zinc-400">
                                                        GitHub Profile Analysis
                                                    </p>
                                                </div>
                                            </div>

                                            <div className="hidden lg:flex items-center gap-3 px-4 py-2 rounded-2xl border border-zinc-900 bg-zinc-900/10">
                                                <div className="w-2.5 h-2.5 rounded-full bg-zinc-500" />

                                                <span className="text-sm font-semibold text-zinc-400">
                                                    Analysis Complete
                                                </span>
                                            </div>
                                        </div>

                                        {/* Markdown Content */}
                                        <div className="relative z-10 p-10">
                                            <div className="prose prose-invert max-w-none prose-pre:p-0 prose-pre:bg-transparent">

                                                <ReactMarkdown
                                                    remarkPlugins={[remarkGfm]}
                                                    rehypePlugins={[rehypeHighlight]}
                                                    components={{
                                                        h1: ({
                                                            children,
                                                        }) => (
                                                            <div className="mt-12 mb-8 first:mt-0">
                                                                <h1 className="text-5xl font-black tracking-tight text-white mb-3">
                                                                    {children}
                                                                </h1>

                                                                <div className="w-24 h-1 rounded-full bg-zinc-750" />
                                                            </div>
                                                        ),

                                                        h2: ({
                                                            children,
                                                        }) => (
                                                            <div className="mt-12 mb-6 flex items-center gap-4">
                                                                <div className="w-12 h-12 rounded-2xl bg-zinc-900 border border-zinc-800 flex items-center justify-center">
                                                                    <GitBranch className="w-5 h-5 text-zinc-400" />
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
                                                            <p className="text-zinc-305 leading-9 mb-6 text-[15px]">
                                                                {children}
                                                            </p>
                                                        ),

                                                        ul: ({
                                                            children,
                                                        }) => (
                                                            <ul className="space-y-4 mb-8">
                                                                {children}
                                                            </ul>
                                                        ),

                                                        ol: ({
                                                            children,
                                                        }) => (
                                                            <ol className="space-y-4 mb-8">
                                                                {children}
                                                            </ol>
                                                        ),

                                                        li: ({
                                                            children,
                                                        }) => (
                                                            <li className="flex items-start gap-4 rounded-2xl border border-zinc-900 bg-zinc-900/10 px-5 py-4 hover:bg-zinc-900/20 transition-all duration-300">
                                                                <div className="mt-2 w-2.5 h-2.5 rounded-full bg-zinc-750 shrink-0" />

                                                                <span className="text-zinc-300 leading-8">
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
                                                            <blockquote className="border-l-4 border-zinc-700 bg-zinc-905 rounded-r-2xl px-6 py-5 my-8 text-zinc-300 italic">
                                                                {children}
                                                            </blockquote>
                                                        ),

                                                        code({
                                                            inline,
                                                            children,
                                                            ...props
                                                        }: any) {
                                                            return !inline ? (
                                                                <div className="my-8 overflow-hidden rounded-3xl border border-zinc-900 bg-zinc-950 shadow-2xl">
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
                                                            <div className="overflow-x-auto my-8 rounded-3xl border border-zinc-900">
                                                                <table className="w-full border-collapse">
                                                                    {children}
                                                                </table>
                                                            </div>
                                                        ),

                                                        thead: ({
                                                            children,
                                                        }) => (
                                                            <thead className="bg-zinc-900/20">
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
                                                            <td className="border-b border-zinc-900/40 px-6 py-4 text-zinc-300">
                                                                {children}
                                                            </td>
                                                        ),

                                                        hr: () => (
                                                            <div className="my-10 h-px bg-zinc-900" />
                                                        ),
                                                    }}
                                                >
                                                    {result}
                                                </ReactMarkdown>
                                            </div>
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