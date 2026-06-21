"use client"

import { useState } from "react"

import { motion, AnimatePresence } from "framer-motion"

import ReactMarkdown from "react-markdown"

import remarkGfm from "remark-gfm"

import rehypeHighlight from "rehype-highlight"

import "highlight.js/styles/github-dark.css"

import {
    Upload,
    FileText,
    Loader2,
    ShieldCheck,
    CheckCircle2,
    ArrowUpRight,
} from "lucide-react"

export default function ResumePage() {
    const [file, setFile] =
        useState<File | null>(null)

    const [loading, setLoading] =
        useState(false)

    const [result, setResult] =
        useState("")

    async function analyzeResume() {
        if (!file) return

        setLoading(true)

        const formData =
            new FormData()

        formData.append(
            "resume",
            file
        )

        try {
            const response =
                await fetch(
                    "/api/resume",
                    {
                        method: "POST",

                        body: formData,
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
                    <FileText className="w-4 h-4 text-zinc-400" />

                    <span className="text-sm text-zinc-400">
                        Resume Evaluation System
                    </span>
                </div>

                <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-10">
                    <div>
                        <h1 className="text-6xl lg:text-7xl font-black leading-none tracking-tight mb-6">
                            Resume
                            <span className="block text-zinc-100">
                                Analyzer
                            </span>
                        </h1>

                        <p className="text-zinc-400 text-xl leading-9 max-w-3xl">
                            Upload your resume and get
                            ATS suitability grading, skill
                            gap detection, and career
                            optimization insights.
                        </p>
                    </div>

                    {/* Stats */}
                    <div className="grid grid-cols-2 gap-5">
                        <div className="rounded-3xl border border-zinc-900 bg-zinc-900/10 p-6 min-w-[180px]">
                            <p className="text-zinc-400 text-sm mb-2">
                                ATS Grading
                            </p>

                            <h3 className="text-5xl font-black text-white">
                                ATS-Ready
                            </h3>
                        </div>

                        <div className="rounded-3xl border border-zinc-900 bg-zinc-900/10 p-6 min-w-[180px]">
                            <p className="text-zinc-400 text-sm mb-2">
                                Review Format
                            </p>

                            <h3 className="text-5xl font-black text-white">
                                PDF/TXT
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
                                <FileText className="w-10 h-10 text-white" />
                            </div>
                        </div>

                        <div>
                            <h2 className="text-3xl font-black">
                                Resume Scanner
                            </h2>

                            <p className="text-zinc-400 mt-2">
                                Real-time resume suitability evaluation
                            </p>
                        </div>
                    </div>

                    <div className="flex items-center gap-3 px-5 py-3 rounded-2xl border border-zinc-900 bg-zinc-900/10">
                        <div className="w-3 h-3 rounded-full bg-zinc-500" />

                        <span className="text-sm font-semibold text-zinc-400">
                            Scanner Ready
                        </span>
                    </div>
                </div>

                {/* Upload Section */}
                <div className="relative z-10 p-8">
                    <motion.label
                        whileHover={{
                            scale: 1.01,
                        }}
                        className="group relative flex flex-col items-center justify-center rounded-[36px] border-2 border-dashed border-zinc-900 bg-zinc-950 p-16 text-center cursor-pointer overflow-hidden transition-all duration-300 hover:border-zinc-800 hover:bg-zinc-900/10"
                    >
                        <input
                            type="file"
                            accept=".txt,.doc,.docx,.pdf"
                            onChange={(e) =>
                                setFile(
                                    e.target
                                        .files?.[0] ||
                                    null
                                )
                            }
                            className="hidden"
                        />

                        <div className="relative z-10">
                            <div className="relative mb-8">
                                <div className="relative w-28 h-28 rounded-[32px] bg-zinc-900 border border-zinc-800 flex items-center justify-center shadow-2xl mx-auto">
                                    <Upload className="w-14 h-14 text-white" />
                                </div>
                            </div>

                            <h3 className="text-4xl font-black mb-5">
                                Upload Your Resume
                            </h3>

                            <p className="text-zinc-400 text-lg leading-8 max-w-2xl mx-auto">
                                Drag and drop your resume or
                                click to browse files. The evaluation
                                will grade ATS suitability, keyword coverage, technical
                                skills, and formatting.
                            </p>

                            <div className="flex flex-wrap justify-center gap-4 mt-10">
                                <div className="px-5 py-3 rounded-2xl border border-zinc-900 bg-zinc-900/10 text-zinc-350 text-sm">
                                    PDF Supported
                                </div>

                                <div className="px-5 py-3 rounded-2xl border border-zinc-900 bg-zinc-900/10 text-zinc-350 text-sm">
                                    ATS Analysis
                                </div>

                                <div className="px-5 py-3 rounded-2xl border border-zinc-900 bg-zinc-900/10 text-zinc-350 text-sm">
                                    Format Optimization
                                </div>
                            </div>
                        </div>
                    </motion.label>

                    {/* File Preview */}
                    <AnimatePresence>
                        {file && (
                            <motion.div
                                initial={{
                                    opacity: 0,
                                    y: 20,
                                }}
                                animate={{
                                    opacity: 1,
                                    y: 0,
                                }}
                                exit={{
                                    opacity: 0,
                                }}
                                className="mt-8 flex items-center justify-between rounded-[30px] border border-zinc-900 bg-zinc-950 p-6"
                            >
                                <div className="flex items-center gap-5">
                                    <div className="w-16 h-16 rounded-3xl bg-zinc-900 border border-zinc-800 flex items-center justify-center shadow-2xl">
                                        <FileText className="w-8 h-8 text-zinc-405" />
                                    </div>

                                    <div>
                                        <h3 className="text-xl font-bold">
                                            {file.name}
                                        </h3>

                                        <p className="text-zinc-400 mt-1">
                                            Resume ready for evaluation
                                        </p>
                                    </div>
                                </div>

                                <CheckCircle2 className="w-8 h-8 text-zinc-405" />
                            </motion.div>
                        )}
                    </AnimatePresence>

                    {/* Analyze Button */}
                    <button
                        onClick={analyzeResume}
                        disabled={
                            loading || !file
                        }
                        className="group relative overflow-hidden mt-8 w-full lg:w-auto px-10 py-5 rounded-3xl bg-white text-black text-xl font-black transition-all duration-300 hover:scale-[1.02] disabled:opacity-50 disabled:hover:scale-100"
                    >
                        <div className="absolute inset-0 bg-gradient-to-r from-white via-zinc-200 to-white opacity-0 group-hover:opacity-100 transition duration-500" />

                        <div className="relative flex items-center justify-center gap-4">
                            {loading ? (
                                <>
                                    <Loader2 className="w-6 h-6 animate-spin" />

                                    Analyzing Resume...
                                </>
                            ) : (
                                <>
                                    Analyze Resume

                                    <ArrowUpRight className="w-6 h-6 group-hover:-translate-y-1 group-hover:translate-x-1 transition" />
                                </>
                            )}
                        </div>
                    </button>

                    {/* Loading State */}
                    {loading && (
                        <motion.div
                            initial={{
                                opacity: 0,
                            }}
                            animate={{
                                opacity: 1,
                            }}
                            className="mt-10 rounded-[32px] border border-zinc-900 bg-zinc-950 p-8"
                        >
                            <div className="flex items-center gap-5">
                                <div className="w-16 h-16 rounded-3xl bg-zinc-900 border border-zinc-800 flex items-center justify-center">
                                    <Loader2 className="w-8 h-8 animate-spin text-white" />
                                </div>

                                <div>
                                    <h3 className="text-2xl font-bold mb-2">
                                        Analyzing your resume...
                                    </h3>

                                    <p className="text-zinc-400 leading-7">
                                        Evaluating ATS suitability score, keyword matches, technical
                                        skills gap, layout formatting, and general readiness.
                                    </p>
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
                                className="relative overflow-hidden mt-10 rounded-[36px] border border-zinc-900 bg-zinc-950"
                            >
                                {/* Header */}
                                <div className="flex items-center justify-between px-8 py-6 border-b border-zinc-900">
                                    <div className="flex items-center gap-4">
                                        <div className="w-16 h-16 rounded-3xl bg-zinc-900 border border-zinc-800 flex items-center justify-center">
                                            <FileText className="w-8 h-8 text-white" />
                                        </div>

                                        <div>
                                            <h2 className="text-3xl font-black">
                                                Analysis Report
                                            </h2>

                                            <p className="text-zinc-400 mt-1">
                                                Resume review report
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

                                {/* Content */}
                                <div className="p-8">
                                    <div className="rounded-[30px] border border-zinc-900 bg-zinc-950 p-8">
                                        <div className="relative overflow-hidden">

                                            {/* Top Banner */}
                                            <div className="relative z-10 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6 border-b border-zinc-900 px-8 py-6 mb-8">

                                                <div className="flex items-center gap-5">
                                                    <div className="relative">
                                                        <div className="relative w-16 h-16 rounded-3xl bg-zinc-900 border border-zinc-800 flex items-center justify-center">
                                                            <FileText className="w-8 h-8 text-white" />
                                                        </div>
                                                    </div>

                                                    <div>
                                                        <h3 className="text-3xl font-black text-white">
                                                            Resume Suitability Analysis
                                                        </h3>

                                                        <p className="text-zinc-400 mt-2">
                                                            ATS + Hiring Suitability Report
                                                        </p>
                                                    </div>
                                                </div>

                                                <div className="flex items-center gap-3 px-5 py-3 rounded-2xl border border-zinc-900 bg-zinc-900/10">
                                                    <div className="w-3 h-3 rounded-full bg-zinc-500" />

                                                    <span className="font-semibold text-zinc-400">
                                                        Analysis Completed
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

                                                                    <div className="w-28 h-1 rounded-full bg-zinc-750" />
                                                                </div>
                                                            ),

                                                            h2: ({
                                                                children,
                                                            }) => (
                                                                <div className="mt-12 mb-6 flex items-center gap-4">
                                                                    <div className="w-12 h-12 rounded-2xl border border-zinc-900 bg-zinc-900/10 flex items-center justify-center">
                                                                        <FileText className="w-5 h-5 text-zinc-400" />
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
                                                                <blockquote className="border-l-4 border-zinc-700 bg-zinc-900/10 rounded-r-3xl px-6 py-5 my-8 text-zinc-300 italic">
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

                                                                        {/* Fake Window Header */}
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
                                                                <div className="my-12 h-px bg-zinc-900" />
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
                </div>
            </motion.div>
        </div>
    )
}