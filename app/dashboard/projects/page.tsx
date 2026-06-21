"use client"

import { useState } from "react"

import { motion, AnimatePresence } from "framer-motion"

import ReactMarkdown from "react-markdown"

import remarkGfm from "remark-gfm"

import rehypeHighlight from "rehype-highlight"

import "highlight.js/styles/github-dark.css"

import {
    Rocket,
    Loader2,
    ArrowUpRight,
    FolderGit2,
    CheckCircle2,
    Target,
    Code2,
    Cpu,
    Lightbulb,
} from "lucide-react"

export default function ProjectsPage() {
    const [role, setRole] =
        useState("")

    const [level, setLevel] =
        useState("")

    const [skills, setSkills] =
        useState("")

    const [loading, setLoading] =
        useState(false)

    const [result, setResult] =
        useState("")

    async function generateProjects() {
        if (
            !role ||
            !level ||
            !skills
        )
            return

        setLoading(true)

        try {
            const response =
                await fetch(
                    "/api/projects",
                    {
                        method: "POST",

                        headers: {
                            "Content-Type":
                                "application/json",
                        },

                        body: JSON.stringify(
                            {
                                role,
                                level,
                                skills,
                            }
                        ),
                    }
                )

            const data =
                await response.json()

            setResult(
                data.projects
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
                    <FolderGit2 className="w-4 h-4 text-zinc-400" />

                    <span className="text-sm text-zinc-400">
                        Project Idea Generator
                    </span>
                </div>

                <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-10">
                    <div>
                        <h1 className="text-6xl lg:text-7xl font-black leading-none tracking-tight mb-6">
                            Project
                            <span className="block text-zinc-100">
                                Recommender
                            </span>
                        </h1>

                        <p className="text-zinc-400 text-xl leading-9 max-w-3xl">
                            Generate industry-level engineering
                            project ideas tailored to your
                            skills, experience level, and
                            dream engineering role.
                        </p>
                    </div>

                    {/* Stats */}
                    <div className="grid grid-cols-2 gap-5">
                        <div className="rounded-3xl border border-zinc-900 bg-zinc-900/10 p-6 min-w-[180px]">
                            <p className="text-zinc-400 text-sm mb-2">
                                Success Rate
                            </p>

                            <h3 className="text-5xl font-black text-white">
                                97%
                            </h3>
                        </div>

                        <div className="rounded-3xl border border-zinc-900 bg-zinc-900/10 p-6 min-w-[180px]">
                            <p className="text-zinc-400 text-sm mb-2">
                                Project Ideas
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
                                <FolderGit2 className="w-10 h-10 text-white" />
                            </div>
                        </div>

                        <div>
                            <h2 className="text-3xl font-black">
                                Project Recommender
                            </h2>

                            <p className="text-zinc-400 mt-2">
                                Personalized engineering project recommendations
                            </p>
                        </div>
                    </div>

                    <div className="flex items-center gap-3 px-5 py-3 rounded-2xl border border-zinc-900 bg-zinc-900/10">
                        <div className="w-3 h-3 rounded-full bg-zinc-500" />

                        <span className="text-sm font-semibold text-zinc-400">
                            System Ready
                        </span>
                    </div>
                </div>

                {/* Content */}
                <div className="relative z-10 p-8 grid lg:grid-cols-3 gap-8">
                    {/* Form Section */}
                    <div className="lg:col-span-2 space-y-8">
                        {/* Role */}
                        <div className="rounded-[32px] border border-zinc-900 bg-zinc-950 p-8">
                            <div className="flex items-center gap-4 mb-6">
                                <div className="w-14 h-14 rounded-2xl bg-zinc-900 border border-zinc-800 flex items-center justify-center">
                                    <Target className="w-7 h-7 text-zinc-400" />
                                </div>

                                <div>
                                    <h3 className="text-2xl font-bold">
                                        Target Role
                                    </h3>

                                    <p className="text-zinc-400 mt-1">
                                        Your dream engineering position
                                    </p>
                                </div>
                            </div>

                            <input
                                value={role}
                                onChange={(e) =>
                                    setRole(
                                        e.target
                                            .value
                                    )
                                }
                                placeholder="AI Engineer"
                                className="w-full rounded-3xl border border-zinc-900 bg-zinc-900/10 p-6 text-white placeholder:text-zinc-500 outline-none focus:border-zinc-800 transition text-lg"
                            />
                        </div>

                        {/* Level */}
                        <div className="rounded-[32px] border border-zinc-900 bg-zinc-950 p-8">
                            <div className="flex items-center gap-4 mb-6">
                                <div className="w-14 h-14 rounded-2xl bg-zinc-900 border border-zinc-800 flex items-center justify-center">
                                    <Rocket className="w-7 h-7 text-zinc-400" />
                                </div>

                                <div>
                                    <h3 className="text-2xl font-bold">
                                        Experience Level
                                    </h3>

                                    <p className="text-zinc-400 mt-1">
                                        Select your current expertise
                                    </p>
                                </div>
                            </div>

                            <select
                                value={level}
                                onChange={(e) =>
                                    setLevel(
                                        e.target
                                            .value
                                    )
                                }
                                className="w-full rounded-3xl border border-zinc-900 bg-zinc-900/10 p-6 text-white outline-none focus:border-zinc-800 transition text-lg"
                            >
                                <option className="bg-black">
                                    Select level
                                </option>

                                <option className="bg-black">
                                    Beginner
                                </option>

                                <option className="bg-black">
                                    Intermediate
                                </option>

                                <option className="bg-black">
                                    Advanced
                                </option>
                            </select>
                        </div>

                        {/* Skills */}
                        <div className="rounded-[32px] border border-zinc-900 bg-zinc-950 p-8">
                            <div className="flex items-center gap-4 mb-6">
                                <div className="w-14 h-14 rounded-2xl bg-zinc-900 border border-zinc-800 flex items-center justify-center">
                                    <Code2 className="w-7 h-7 text-zinc-400" />
                                </div>

                                <div>
                                    <h3 className="text-2xl font-bold">
                                        Current Skills
                                    </h3>

                                    <p className="text-zinc-400 mt-1">
                                        Technologies you already know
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
                                placeholder="React, Next.js, Python, Machine Learning..."
                                className="w-full h-40 rounded-3xl border border-zinc-900 bg-zinc-900/10 p-6 text-white placeholder:text-zinc-500 outline-none focus:border-zinc-800 transition resize-none text-lg leading-8"
                            />
                        </div>

                        {/* Button */}
                        <button
                            onClick={
                                generateProjects
                            }
                            disabled={
                                loading
                            }
                            className="group relative overflow-hidden w-full lg:w-auto px-10 py-5 rounded-3xl bg-white text-black text-xl font-black transition-all duration-300 hover:scale-[1.02] disabled:opacity-50 disabled:hover:scale-100"
                        >
                            <div className="absolute inset-0 bg-gradient-to-r from-white via-zinc-200 to-white opacity-0 group-hover:opacity-100 transition duration-500" />

                            <div className="relative flex items-center justify-center gap-4">
                                {loading ? (
                                    <>
                                        <Loader2 className="w-6 h-6 animate-spin" />

                                        Generating...
                                    </>
                                ) : (
                                    <>
                                        Generate Projects

                                        <ArrowUpRight className="w-6 h-6 group-hover:-translate-y-1 group-hover:translate-x-1 transition" />
                                    </>
                                )}
                            </div>
                        </button>
                    </div>

                    {/* Side Cards */}
                    <div className="space-y-6">
                        <div className="rounded-[32px] border border-zinc-900 bg-zinc-900/10 p-8">
                            <div className="w-16 h-16 rounded-3xl bg-zinc-900 border border-zinc-800 flex items-center justify-center text-3xl mb-6 shadow-2xl">
                                🚀
                            </div>

                            <h3 className="text-2xl font-bold mb-4">
                                Industry-Level Projects
                            </h3>

                            <p className="text-zinc-300 leading-8">
                                Generate portfolio-worthy
                                projects tailored for
                                placements, internships, and
                                engineering roles.
                            </p>
                        </div>

                        <div className="rounded-[32px] border border-zinc-900 bg-zinc-950 p-8">
                            <div className="flex items-center gap-4 mb-6">
                                <Cpu className="w-7 h-7 text-zinc-400" />

                                <h3 className="text-xl font-bold">
                                    Project Types
                                </h3>
                            </div>

                            <div className="space-y-5">
                                {[
                                    "Full Stack Projects",
                                    "System Architectures",
                                    "Resume Projects",
                                    "Real-world Apps",
                                    "Placement Projects",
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

                        <div className="rounded-[32px] border border-zinc-900 bg-zinc-950 p-8">
                            <div className="flex items-center gap-4 mb-5">
                                <Lightbulb className="w-7 h-7 text-zinc-400" />

                                <h3 className="text-xl font-bold">
                                    Market Insight
                                </h3>
                            </div>

                            <p className="text-zinc-400 leading-8">
                                Candidates with strong
                                real-world projects receive
                                significantly higher
                                shortlisting rates during
                                hiring.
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
                                        Generating projects...
                                    </h3>

                                    <p className="text-zinc-400 leading-7">
                                        Building personalized real-world engineering project ideas for your career path.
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
                                            <FolderGit2 className="w-8 h-8 text-white" />
                                        </div>

                                        <div>
                                            <h2 className="text-3xl font-black">
                                                Project Ideas
                                            </h2>

                                            <p className="text-zinc-400 mt-1">
                                                Personalized engineering project recommendations
                                            </p>
                                        </div>
                                    </div>

                                    <div className="hidden lg:flex items-center gap-3 px-5 py-3 rounded-2xl border border-zinc-900 bg-zinc-900/10">
                                        <FolderGit2 className="w-5 h-5 text-zinc-400" />

                                        <span className="font-semibold text-zinc-400">
                                            Generated
                                        </span>
                                    </div>
                                </div>

                                {/* Content */}
                                <div className="relative overflow-hidden">
                                    {/* Banner */}
                                    <div className="relative z-10 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6 border-b border-zinc-900 px-8 py-7 mb-8">

                                        <div className="flex items-center gap-5">
                                            <div className="relative">
                                                <div className="relative w-16 h-16 rounded-3xl bg-zinc-900 border border-zinc-800 flex items-center justify-center">
                                                    <FolderGit2 className="w-8 h-8 text-white" />
                                                </div>
                                            </div>

                                            <div>
                                                <h3 className="text-3xl font-black text-white">
                                                    Project Intelligence
                                                </h3>

                                                <p className="text-zinc-400 mt-2">
                                                    Personalized Engineering Project Strategy
                                                </p>
                                            </div>
                                        </div>

                                        <div className="flex items-center gap-3 px-5 py-3 rounded-2xl border border-zinc-900 bg-zinc-900/10">
                                            <div className="w-3 h-3 rounded-full bg-zinc-500" />

                                            <span className="font-semibold text-zinc-400">
                                                Projects Generated
                                            </span>
                                        </div>
                                    </div>

                                    {/* Markdown Renderer */}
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
                                                                <Rocket className="w-5 h-5 text-zinc-400" />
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
                                                        <li className="group flex items-start gap-4 rounded-2xl border border-zinc-900 bg-zinc-900/10 px-5 py-4 hover:bg-zinc-900/20 transition-all duration-300">

                                                            <div className="mt-2 w-2.5 h-2.5 rounded-full bg-zinc-750 shrink-0 group-hover:scale-125 transition" />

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

                                                                {/* Fake Window */}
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
                                                        <td className="border-b border-zinc-900/45 px-6 py-4 text-zinc-300">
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
                        </motion.div>
                    )}
                </AnimatePresence>
            </motion.div>
        </div>
    )
}