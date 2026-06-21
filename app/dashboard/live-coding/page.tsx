"use client"

import { useState } from "react"

import { motion, AnimatePresence } from "framer-motion"

import Editor from "@monaco-editor/react"

import ReactMarkdown from "react-markdown"

import remarkGfm from "remark-gfm"

import rehypeHighlight from "rehype-highlight"

import "highlight.js/styles/github-dark.css"

import {
    Loader2,
    ArrowUpRight,
    Target,
    ShieldCheck,
    Code2,
    Cpu,
    Bot,
    CheckCircle2,
    BarChart3,
    Terminal,
    Braces,
} from "lucide-react"

export default function LiveCodingPage() {
    const [role, setRole] =
        useState("")

    const [question, setQuestion] =
        useState("")

    const [code, setCode] =
        useState(`// Write your solution here

function solve() {

}`)
    const [feedback, setFeedback] =
        useState("")

    const [loading, setLoading] =
        useState(false)

    async function generateQuestion() {
        if (!role) return

        setLoading(true)

        try {
            const response =
                await fetch(
                    "/api/live-coding/question",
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

            setQuestion(
                data.question
            )

            setFeedback("")
        } catch (error) {
            console.error(error)
        }

        setLoading(false)
    }

    async function evaluateCode() {
        if (!code) return

        setLoading(true)

        try {
            const response =
                await fetch(
                    "/api/live-coding/evaluate",
                    {
                        method: "POST",

                        headers: {
                            "Content-Type":
                                "application/json",
                        },

                        body: JSON.stringify({
                            role,
                            question,
                            code,
                        }),
                    }
                )

            const data =
                await response.json()

            setFeedback(
                data.feedback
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
                    <Terminal className="w-4 h-4 text-zinc-400" />

                    <span className="text-sm text-zinc-400">
                        Technical Code Evaluation
                    </span>
                </div>

                <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-10">
                    <div>
                        <h1 className="text-6xl lg:text-7xl font-black leading-none tracking-tight mb-6">
                            Live
                            <span className="block text-zinc-100">
                                Coding
                            </span>
                        </h1>

                        <p className="text-zinc-400 text-xl leading-9 max-w-3xl">
                            Practice realistic software engineering
                            coding interviews with real-time feedback, code quality analysis, 
                            and optimization recommendations.
                        </p>
                    </div>

                    {/* Stats */}
                    <div className="grid grid-cols-2 gap-5">
                        <div className="rounded-3xl border border-zinc-900 bg-zinc-900/10 p-6 min-w-[180px]">
                            <p className="text-zinc-400 text-sm mb-2">
                                Problems
                            </p>

                            <h3 className="text-5xl font-black text-white">
                                500+
                            </h3>
                        </div>

                        <div className="rounded-3xl border border-zinc-900 bg-zinc-900/10 p-6 min-w-[180px]">
                            <p className="text-zinc-400 text-sm mb-2">
                                Difficulty
                            </p>

                            <h3 className="text-5xl font-black text-white">
                                Medium+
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
                className="relative overflow-hidden rounded-[40px] border border-zinc-900 bg-zinc-900/10"
            >
                {/* Header */}
                <div className="relative z-10 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-8 px-8 py-8 border-b border-zinc-900">
                    <div className="flex items-center gap-5">
                        <div className="relative">
                            <div className="relative w-20 h-20 rounded-[28px] bg-zinc-900 flex items-center justify-center border border-zinc-800">
                                <Code2 className="w-10 h-10 text-white" />
                            </div>
                        </div>

                        <div>
                            <h2 className="text-3xl font-black">
                                Coding Arena
                            </h2>

                            <p className="text-zinc-400 mt-2">
                                Real-time engineering coding
                                interview simulator
                            </p>
                        </div>
                    </div>

                    <div className="flex items-center gap-3 px-5 py-3 rounded-2xl border border-zinc-900 bg-zinc-900/10">
                        <div className="w-3 h-3 rounded-full bg-zinc-500" />

                        <span className="text-sm font-semibold text-zinc-400">
                            Environment Ready
                        </span>
                    </div>
                </div>

                {/* Content */}
                <div className="relative z-10 p-8 grid lg:grid-cols-3 gap-8">

                    {/* Left Side */}
                    <div className="lg:col-span-2 space-y-8">

                        {/* Role */}
                        <div className="rounded-[32px] border border-zinc-900 bg-zinc-950 p-8">

                            <div className="flex items-center gap-4 mb-6">
                                <div className="w-14 h-14 rounded-2xl bg-zinc-900 border border-zinc-800 flex items-center justify-center">
                                    <Target className="w-7 h-7 text-zinc-400" />
                                </div>

                                <div>
                                    <h3 className="text-2xl font-bold">
                                        Engineering Role
                                    </h3>

                                    <p className="text-zinc-400 mt-1">
                                        Choose your interview
                                        target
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
                                    placeholder="Frontend Engineer"
                                    className="flex-1 rounded-3xl border border-zinc-900 bg-zinc-900/10 p-6 text-white placeholder:text-zinc-500 outline-none focus:border-zinc-800 transition text-lg"
                                />

                                <button
                                    onClick={
                                        generateQuestion
                                    }
                                    disabled={
                                        loading
                                    }
                                    className="group relative overflow-hidden px-8 py-5 rounded-3xl bg-white text-black text-lg font-black transition-all duration-300 hover:scale-[1.02]"
                                >
                                    <div className="relative flex items-center justify-center gap-4">
                                        {loading ? (
                                            <>
                                                <Loader2 className="w-5 h-5 animate-spin" />

                                                Generating...
                                            </>
                                        ) : (
                                            <>
                                                Generate
                                                Problem

                                                <ArrowUpRight className="w-5 h-5 group-hover:-translate-y-1 group-hover:translate-x-1 transition" />
                                            </>
                                        )}
                                    </div>
                                </button>
                            </div>
                        </div>

                        {/* Question */}
                        <AnimatePresence>
                            {question && (
                                <motion.div
                                    initial={{
                                        opacity: 0,
                                        y: 20,
                                    }}
                                    animate={{
                                        opacity: 1,
                                        y: 0,
                                    }}
                                    className="rounded-[36px] border border-zinc-900 bg-zinc-950 overflow-hidden"
                                >
                                    {/* Header */}
                                    <div className="flex items-center gap-4 px-8 py-6 border-b border-zinc-900">
                                        <div className="w-16 h-16 rounded-3xl bg-zinc-900 border border-zinc-800 flex items-center justify-center">
                                            <Bot className="w-8 h-8 text-zinc-400" />
                                        </div>

                                        <div>
                                            <h2 className="text-3xl font-black">
                                                Coding Problem
                                            </h2>

                                            <p className="text-zinc-400 mt-1">
                                                Curated engineering challenge
                                            </p>
                                        </div>
                                    </div>

                                    {/* Question */}
                                    <div className="p-8">
                                        <div className="rounded-[28px] border border-zinc-900 bg-zinc-900/10 p-8">
                                            <p className="text-zinc-200 whitespace-pre-wrap leading-9 text-lg">
                                                {
                                                    question
                                                }
                                            </p>
                                        </div>
                                    </div>
                                </motion.div>
                            )}
                        </AnimatePresence>

                        {/* Code Editor */}
                        <div className="rounded-[36px] border border-zinc-900 bg-zinc-950 overflow-hidden">

                            {/* Header */}
                            <div className="flex items-center justify-between px-8 py-6 border-b border-zinc-900">

                                <div className="flex items-center gap-4">
                                    <div className="w-16 h-16 rounded-3xl bg-zinc-900 border border-zinc-800 flex items-center justify-center">
                                        <Terminal className="w-8 h-8 text-zinc-400" />
                                    </div>

                                    <div>
                                        <h2 className="text-3xl font-black">
                                            Code Editor
                                        </h2>

                                        <p className="text-zinc-400 mt-1">
                                            Write your
                                            engineering
                                            solution
                                        </p>
                                    </div>
                                </div>

                                <div className="hidden lg:flex items-center gap-3 px-5 py-3 rounded-2xl border border-zinc-900 bg-zinc-900/10">
                                    <Braces className="w-5 h-5 text-zinc-400" />

                                    <span className="font-semibold text-zinc-400">
                                        JavaScript
                                    </span>
                                </div>
                            </div>

                            {/* Editor */}
                            <div className="overflow-hidden rounded-b-[36px] border-t border-zinc-900">
                                <Editor
                                    height="600px"
                                    defaultLanguage="javascript"
                                    theme="vs-dark"
                                    value={code}
                                    onChange={(
                                        value
                                    ) =>
                                        setCode(
                                            value ||
                                            ""
                                        )
                                    }
                                    options={{
                                        fontSize: 16,
                                        minimap: {
                                            enabled:
                                                false,
                                        },
                                        padding: {
                                            top: 24,
                                        },
                                        smoothScrolling: true,
                                        cursorBlinking:
                                            "smooth",
                                        roundedSelection: true,
                                        scrollBeyondLastLine: false,
                                    }}
                                />
                            </div>
                        </div>

                        {/* Evaluate Button */}
                        <button
                            onClick={
                                evaluateCode
                            }
                            disabled={
                                loading
                            }
                            className="group relative overflow-hidden w-full lg:w-auto px-10 py-5 rounded-3xl bg-white text-black text-xl font-black transition-all duration-300 hover:scale-[1.02]"
                        >
                            <div className="relative flex items-center justify-center gap-4">
                                {loading ? (
                                    <>
                                        <Loader2 className="w-6 h-6 animate-spin" />

                                        Evaluating...
                                    </>
                               ) : (
                                    <>
                                        Evaluate Code

                                        <ArrowUpRight className="w-6 h-6 group-hover:-translate-y-1 group-hover:translate-x-1 transition" />
                                    </>
                                )}
                            </div>
                        </button>
                    </div>

                    {/* Right Side */}
                    <div className="space-y-6">

                        <div className="rounded-[32px] border border-zinc-900 bg-zinc-950 p-8">
                            <div className="w-16 h-16 rounded-3xl bg-zinc-900 border border-zinc-800 flex items-center justify-center text-3xl mb-6 shadow-2xl">
                                🚀
                            </div>

                            <h3 className="text-2xl font-bold mb-4">
                                Engineering Arena
                            </h3>

                            <p className="text-zinc-300 leading-8">
                                Practice realistic coding
                                interviews with advanced
                                code analysis and engineering
                                feedback.
                            </p>
                        </div>

                        <div className="rounded-[32px] border border-zinc-900 bg-zinc-950 p-8">

                            <div className="flex items-center gap-4 mb-6">
                                <Cpu className="w-7 h-7 text-zinc-400" />

                                <h3 className="text-xl font-bold">
                                    Evaluation Areas
                                </h3>
                            </div>

                            <div className="space-y-5">
                                {[
                                    "Code Quality",
                                    "Optimization",
                                    "Scalability",
                                    "Architecture",
                                    "Engineering Logic",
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

                {/* Feedback */}
                <AnimatePresence>
                    {feedback && (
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
                            <div className="relative overflow-hidden rounded-[36px] border border-zinc-900 bg-zinc-950">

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
                                                Code Review Report
                                            </h3>

                                            <p className="text-zinc-400 mt-2">
                                                Detailed engineering analysis report
                                            </p>
                                        </div>
                                    </div>

                                    <div className="flex items-center gap-3 px-5 py-3 rounded-2xl border border-zinc-900 bg-zinc-900/10">
                                        <div className="w-3 h-3 rounded-full bg-zinc-500" />

                                        <span className="font-semibold text-zinc-400">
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

                                                        <div className="w-28 h-1 rounded-full bg-zinc-750" />
                                                    </div>
                                                ),

                                                h2: ({
                                                    children,
                                                }) => (
                                                    <div className="mt-12 mb-6 flex items-center gap-4">
                                                        <div className="w-12 h-12 rounded-2xl border border-zinc-900 bg-zinc-900/10 flex items-center justify-center">
                                                            <ShieldCheck className="w-5 h-5 text-zinc-450" />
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
                                                    <h3 className="text-2xl font-bold text-zinc-300 mt-10 mb-5">
                                                        {
                                                            children
                                                        }
                                                    </h3>
                                                ),

                                                p: ({
                                                    children,
                                                }) => (
                                                    <p className="text-zinc-305 leading-9 mb-6 text-[15px]">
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
                                                    <li className="flex items-start gap-4 rounded-2xl border border-zinc-900 bg-zinc-900/10 px-5 py-4 hover:bg-zinc-900/20 transition-all duration-300">
                                                        <div className="mt-2 w-2.5 h-2.5 rounded-full bg-zinc-750 shrink-0" />

                                                        <span className="text-zinc-300 leading-8">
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
                                                            <div className="flex items-center gap-2 border-b border-zinc-900 px-5 py-4 bg-zinc-900/20">
                                                                <div className="w-3 h-3 rounded-full bg-zinc-850" />

                                                                <div className="w-3 h-3 rounded-full bg-zinc-850" />

                                                                <div className="w-3 h-3 rounded-full bg-zinc-850" />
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
                                                        <code className="rounded-lg border border-zinc-900 bg-zinc-900/30 px-2 py-1 text-zinc-300 text-sm">
                                                            {
                                                                children
                                                            }
                                                        </code>
                                                    )
                                                },
                                            }}
                                        >
                                            {
                                                feedback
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