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
    Bot,
    Zap,
    Stars,
    ShieldCheck,
    Cpu,
    BarChart3,
    Globe2,
    CheckCircle2,
    Briefcase,
    Target,
    Activity,
    MessageSquare,
    Sparkle,
    Workflow,
    Users,
    FileText,
    TrendingUp,
    Brain,
    BadgeCheck,
} from "lucide-react"

const agents = [
    {
        label: "Career Mentor",
        value: "career",
        icon: Briefcase,
        color: "from-zinc-700 to-zinc-900",
        description: "Career guidance and roadmap generation",
    },

    {
        label: "Resume Reviewer",
        value: "resume",
        icon: FileText,
        color: "from-zinc-600 to-zinc-800",
        description: "ATS optimization and resume analysis",
    },

    {
        label: "Interview Coach",
        value: "interview",
        icon: Users,
        color: "from-zinc-700 to-zinc-900",
        description: "Technical interview preparation",
    },

    {
        label: "Job Market Analyst",
        value: "job",
        icon: TrendingUp,
        color: "from-zinc-600 to-zinc-800",
        description: "Market demand and hiring trends",
    },

    {
        label: "Career Analyst",
        value: "ml",
        icon: Brain,
        color: "from-zinc-700 to-zinc-900",
        description: "Data-driven career intelligence",
    },
]

export default function AgentsPage() {
    const [type, setType] =
        useState("career")

    const [message, setMessage] =
        useState("")

    const [response, setResponse] =
        useState("")

    const [loading, setLoading] =
        useState(false)

    const activeAgent =
        agents.find(
            (agent) =>
                agent.value === type
        ) || agents[0]

    async function askAgent() {
        if (!message) return

        setLoading(true)

        try {
            const res =
                await fetch(
                    "/api/agents",
                    {
                        method: "POST",

                        headers: {
                            "Content-Type":
                                "application/json",
                        },

                        body: JSON.stringify({
                            type,
                            message,
                        }),
                    }
                )

            const data =
                await res.json()

            setResponse(
                data.response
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
                    <TrendingUp className="w-4 h-4 text-zinc-405" />

                    <span className="text-sm text-zinc-400">
                        Workspace Copilot Agents
                    </span>
                </div>

                <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-10">
                    <div>
                        <h1 className="text-6xl lg:text-7xl font-black leading-none tracking-tight mb-6">
                            Workspace
                            <span className="block text-zinc-400">
                                Assistants
                            </span>
                        </h1>

                        <p className="text-zinc-400 text-xl leading-9 max-w-3xl">
                            Interact with specialized domain assistants configured for career intelligence, resume optimization, mock interviews, and market analysis.
                        </p>
                    </div>

                    {/* Stats */}
                    <div className="grid grid-cols-2 gap-5">
                        <div className="rounded-3xl border border-zinc-900 bg-zinc-900/10 p-6 min-w-[180px]">
                            <p className="text-zinc-400 text-sm mb-2">
                                Active Assistants
                            </p>

                            <h3 className="text-5xl font-black">
                                5
                            </h3>
                        </div>

                        <div className="rounded-3xl border border-zinc-900 bg-zinc-900/10 p-6 min-w-[180px]">
                            <p className="text-zinc-400 text-sm mb-2">
                                Success Rate
                            </p>

                            <h3 className="text-5xl font-black">
                                99%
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
                                <Workflow className="w-10 h-10 text-white" />
                            </div>
                        </div>

                        <div>
                            <h2 className="text-3xl font-black">
                                Workspace Agent Panel
                            </h2>

                            <p className="text-zinc-400 mt-2">
                                Multi-assistant domain intelligence console
                            </p>
                        </div>
                    </div>

                    <div className="flex items-center gap-3 px-5 py-3 rounded-2xl border border-zinc-900 bg-zinc-900/10">
                        <div className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse" />

                        <span className="text-sm font-semibold text-zinc-400">
                            Workspace Online
                        </span>
                    </div>
                </div>

                {/* Content */}
                <div className="relative z-10 p-8 grid lg:grid-cols-3 gap-8">

                    {/* Left Side */}
                    <div className="lg:col-span-2 space-y-8">

                        {/* Agent Selector */}
                        <div className="rounded-[36px] border border-zinc-900 bg-zinc-900/10 overflow-hidden">

                            {/* Header */}
                            <div className="flex items-center gap-4 px-8 py-6 border-b border-zinc-900">

                                <div className="w-16 h-16 rounded-3xl bg-zinc-900 border border-zinc-800 flex items-center justify-center">
                                    <Bot className="w-8 h-8 text-white" />
                                </div>

                                <div>
                                    <h2 className="text-3xl font-black">
                                        Select Assistant
                                    </h2>

                                    <p className="text-zinc-400 mt-1">
                                        Choose a specialized workspace assistant
                                    </p>
                                </div>
                            </div>

                            {/* Agents */}
                            <div className="p-8 grid grid-cols-1 md:grid-cols-2 gap-5">

                                {agents.map(
                                    (
                                        agent
                                    ) => {
                                        const Icon =
                                            agent.icon

                                        const isActive =
                                            type ===
                                            agent.value

                                        return (
                                            <motion.button
                                                key={
                                                    agent.value
                                                }
                                                whileHover={{
                                                    scale: 1.02,
                                                }}
                                                whileTap={{
                                                    scale: 0.98,
                                                }}
                                                onClick={() =>
                                                    setType(
                                                        agent.value
                                                    )
                                                }
                                                className={`relative overflow-hidden rounded-[28px] border transition-all duration-300 p-6 text-left ${isActive
                                                        ? "border-zinc-700 bg-zinc-900/20"
                                                        : "border-zinc-900 bg-zinc-950/40 hover:bg-zinc-900/10"
                                                    }`}
                                            >
                                                {/* Glow */}
                                                {isActive && (
                                                    <div
                                                        className="absolute inset-0 bg-zinc-800/10"
                                                    />
                                                )}

                                                <div className="relative z-10">
                                                    <div
                                                        className="w-14 h-14 rounded-2xl bg-zinc-900 border border-zinc-800 flex items-center justify-center mb-5"
                                                    >
                                                        <Icon className="w-7 h-7 text-white" />
                                                    </div>

                                                    <h3 className="text-xl font-bold mb-2">
                                                        {
                                                            agent.label
                                                        }
                                                    </h3>

                                                    <p className="text-zinc-400 leading-7 text-sm">
                                                        {
                                                            agent.description
                                                        }
                                                    </p>

                                                    {isActive && (
                                                        <div className="flex items-center gap-2 mt-5 text-zinc-350">
                                                            <BadgeCheck className="w-5 h-5" />

                                                            <span className="font-semibold text-sm">
                                                                Active Agent
                                                            </span>
                                                        </div>
                                                    )}
                                                </div>
                                            </motion.button>
                                        )
                                    }
                                )}
                            </div>
                        </div>

                        {/* Message Box */}
                        <div className="rounded-[36px] border border-zinc-900 bg-zinc-900/10 overflow-hidden">

                            {/* Header */}
                            <div className="flex items-center gap-4 px-8 py-6 border-b border-zinc-900">

                                <div
                                    className="w-16 h-16 rounded-3xl bg-zinc-900 border border-zinc-800 flex items-center justify-center"
                                >
                                    <activeAgent.icon className="w-8 h-8 text-white" />
                                </div>

                                <div>
                                    <h2 className="text-3xl font-black">
                                        {
                                            activeAgent.label
                                        }
                                    </h2>

                                    <p className="text-zinc-400 mt-1">
                                        {
                                            activeAgent.description
                                        }
                                    </p>
                                </div>
                            </div>

                            {/* Input */}
                            <div className="p-8">

                                <textarea
                                    value={
                                        message
                                    }
                                    onChange={(e) =>
                                        setMessage(
                                            e.target
                                                .value
                                        )
                                    }
                                    placeholder="Type your query..."
                                    className="w-full h-52 rounded-3xl border border-zinc-900 bg-zinc-950 p-6 text-white placeholder:text-zinc-650 outline-none focus:border-zinc-700 transition resize-none text-lg leading-8"
                                />

                                {/* Buttons */}
                                <div className="flex flex-col lg:flex-row gap-5 mt-6">

                                    <button
                                        onClick={
                                            askAgent
                                        }
                                        disabled={
                                            loading
                                        }
                                        className="group relative overflow-hidden flex-1 px-10 py-5 rounded-3xl bg-white text-black text-xl font-black transition-all duration-300 hover:bg-zinc-200"
                                    >
                                        <div className="relative flex items-center justify-center gap-4">
                                            {loading ? (
                                                <>
                                                    <Loader2 className="w-6 h-6 animate-spin" />

                                                    Processing...
                                                </>
                                            ) : (
                                                <>
                                                    Run Agent Analysis

                                                    <ArrowUpRight className="w-6 h-6 group-hover:-translate-y-1 group-hover:translate-x-1 transition" />
                                                </>
                                            )}
                                        </div>
                                    </button>
                                </div>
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

                                        <div
                                            className="w-20 h-20 rounded-3xl bg-zinc-900 border border-zinc-800 flex items-center justify-center"
                                        >
                                            <Loader2 className="w-10 h-10 animate-spin text-white" />
                                        </div>

                                        <div>
                                            <h3 className="text-3xl font-black mb-3">
                                                {
                                                    activeAgent.label
                                                }{" "}
                                                is processing...
                                            </h3>

                                            <p className="text-zinc-400 text-lg leading-8">
                                                Evaluating search rules, logic graphs, and localized information maps.
                                            </p>
                                        </div>
                                    </div>
                                </motion.div>
                            )}
                        </AnimatePresence>
                    </div>

                    {/* Right Side */}
                    <div className="space-y-6">

                        {/* AI Card */}
                        <div className="rounded-[32px] border border-zinc-900 bg-zinc-900/10 p-8">

                            <div className="w-16 h-16 rounded-3xl bg-zinc-900 border border-zinc-800 flex items-center justify-center text-3xl mb-6">
                                <Bot className="w-8 h-8 text-white" />
                            </div>

                            <h3 className="text-2xl font-bold mb-4">
                                Domain Ecosystem
                            </h3>

                            <p className="text-zinc-405 leading-8">
                                Specialized assistants configured to work in coordination, delivering tailored evaluations, resume feedback, and mock interview prompts.
                            </p>
                        </div>

                        {/* AI Capabilities */}
                        <div className="rounded-[32px] border border-zinc-900 bg-zinc-900/10 p-8">

                            <div className="flex items-center gap-4 mb-6">
                                <Cpu className="w-7 h-7 text-zinc-400" />

                                <h3 className="text-xl font-bold">
                                    Agent Capabilities
                                </h3>
                            </div>

                            <div className="space-y-5">
                                {[
                                    "Deep Career Analysis",
                                    "Logic Processing",
                                    "Technical Evaluation",
                                    "Market Mapping",
                                    "Guidance Verification",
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

                        {/* AI Metrics */}
                        <div className="grid grid-cols-2 gap-5">

                            <div className="rounded-3xl border border-zinc-900 bg-zinc-900/10 p-6">
                                <Activity className="w-8 h-8 text-zinc-450 mb-4" />

                                <p className="text-zinc-400 text-sm mb-2">
                                    Active Agents
                                </p>

                                <h3 className="text-3xl font-black">
                                    5
                                </h3>
                            </div>

                            <div className="rounded-3xl border border-zinc-900 bg-zinc-900/10 p-6">
                                <Globe2 className="w-8 h-8 text-zinc-450 mb-4" />

                                <p className="text-zinc-400 text-sm mb-2">
                                    Target Schema
                                </p>

                                <h3 className="text-3xl font-black">
                                    Standard
                                </h3>
                            </div>
                        </div>
                    </div>
                </div>

                {/* AI Result */}
                <AnimatePresence>
                    {response && (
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
                                            <div
                                                className="relative w-16 h-16 rounded-3xl bg-zinc-900 border border-zinc-800 flex items-center justify-center"
                                            >
                                                <activeAgent.icon className="w-8 h-8 text-white" />
                                            </div>
                                        </div>

                                        <div>
                                            <h3 className="text-3xl font-black text-white">
                                                {
                                                    activeAgent.label
                                                }{" "}
                                                Response
                                            </h3>

                                            <p className="text-zinc-400 mt-2">
                                                Assistant output summary
                                            </p>
                                        </div>
                                    </div>

                                    <div className="flex items-center gap-3 px-5 py-3 rounded-2xl border border-zinc-850 bg-zinc-900">
                                        <div className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse" />

                                        <span className="font-semibold text-zinc-350 text-sm">
                                            Response Ready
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

                                                        <div className="w-28 h-1 rounded-full bg-zinc-850" />
                                                    </div>
                                                ),

                                                h2: ({
                                                    children,
                                                }) => (
                                                    <div className="mt-12 mb-6 flex items-center gap-4">
                                                        <div className="w-12 h-12 rounded-2xl border border-zinc-900 bg-zinc-900/50 flex items-center justify-center">
                                                            <Sparkle className="w-5 h-5 text-zinc-400" />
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
                                                response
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