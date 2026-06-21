"use client"

import { useState } from "react"

import { motion, AnimatePresence } from "framer-motion"

import ReactMarkdown from "react-markdown"

import remarkGfm from "remark-gfm"

import rehypeHighlight from "rehype-highlight"

import "highlight.js/styles/github-dark.css"

import {
    Sparkles,
    Send,
    Bot,
    User,
    BrainCircuit,
    Loader2,
    Zap,
    Stars,
    TrendingUp,
} from "lucide-react"

import { supabase } from "@/lib/supabase"

export default function MentorPage() {
    const [message, setMessage] =
        useState("")

    const [loading, setLoading] =
        useState(false)

    const [messages, setMessages] =
        useState<
            {
                role: string
                content: string
            }[]
        >([])

    async function sendMessage() {
        if (!message || loading)
            return

        const userMessage = {
            role: "user",
            content: message,
        }

        setMessages((prev) => [
            ...prev,
            userMessage,
        ])

        setLoading(true)

        const currentMessage =
            message

        setMessage("")

        try {
            const response =
                await fetch(
                    "/api/chat",
                    {
                        method: "POST",

                        headers: {
                            "Content-Type":
                                "application/json",
                        },

                        body: JSON.stringify(
                            {
                                message:
                                    currentMessage,
                            }
                        ),
                    }
                )

            if (!response.ok) {
                throw new Error(
                    "Failed to get AI response"
                )
            }

            const data =
                await response.json()

            // Save history
            const {
                data: { user },
            } = await supabase.auth.getUser()

            if (user?.email) {
                await fetch(
                    "/api/save-history",
                    {
                        method: "POST",

                        headers: {
                            "Content-Type":
                                "application/json",
                        },

                        body: JSON.stringify({
                            userEmail:
                                user.email,

                            feature:
                                "AI Mentor",

                            input:
                                currentMessage,

                            response:
                                data.response,
                        }),
                    }
                )
            }

            setMessages((prev) => [
                ...prev,

                {
                    role: "assistant",

                    content:
                        data.response,
                },
            ])

            // Save AI Memory
            await fetch(
                "/api/memory/save",
                {
                    method: "POST",

                    headers: {
                        "Content-Type":
                            "application/json",
                    },

                    body: JSON.stringify({
                        content: `
User: ${currentMessage}

AI: ${data.response}
`,
                    }),
                }
            )
        } catch (error) {
            console.error(error)

            setMessages((prev) => [
                ...prev,

                {
                    role: "assistant",

                    content:
                        "Something went wrong. Please try again.",
                },
            ])
        }

        setLoading(false)
    }

    return (
        <div className="relative max-w-6xl mx-auto w-full min-h-screen text-white">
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
                className="relative z-10 mb-10"
            >
                <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-zinc-900 bg-zinc-900/10 mb-8">
                    <TrendingUp className="w-4 h-4 text-zinc-400" />

                    <span className="text-sm text-zinc-400">
                        Interactive Career Mentorship
                    </span>
                </div>

                <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-10">
                    <div>
                        <h1 className="text-6xl lg:text-7xl font-black leading-none tracking-tight mb-6">
                            Career
                            <span className="block text-zinc-400">
                                Mentor
                            </span>
                        </h1>

                        <p className="text-zinc-400 text-xl leading-9 max-w-3xl">
                            Your interactive mentor for career guidance, resume improvement, interview preparation, roadmap planning, and engineering growth.
                        </p>
                    </div>

                    {/* Stats */}
                    <div className="grid grid-cols-2 gap-5">
                        <div className="rounded-3xl border border-zinc-900 bg-zinc-900/10 p-6 min-w-[180px]">
                            <p className="text-zinc-400 text-sm mb-2">
                                Success Rate
                            </p>

                            <h3 className="text-5xl font-black">
                                98%
                            </h3>
                        </div>

                        <div className="rounded-3xl border border-zinc-900 bg-zinc-900/10 p-6 min-w-[180px]">
                            <p className="text-zinc-400 text-sm mb-2">
                                Database
                            </p>

                            <h3 className="text-5xl font-black">
                                RAG
                            </h3>
                        </div>
                    </div>
                </div>
            </motion.div>

            {/* Main Chat */}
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
                {/* Top Bar */}
                <div className="relative z-10 flex items-center justify-between px-8 py-6 border-b border-zinc-900">
                    <div className="flex items-center gap-4">
                        <div className="relative">
                            <div className="relative w-16 h-16 rounded-3xl bg-zinc-900 border border-zinc-800 flex items-center justify-center">
                                <BrainCircuit className="w-8 h-8 text-white" />
                            </div>
                        </div>

                        <div>
                            <h2 className="text-2xl font-black">
                                Career Mentor Assistant
                            </h2>

                            <p className="text-zinc-400 mt-1">
                                Real-time career guidance system
                            </p>
                        </div>
                    </div>

                    <div className="hidden lg:flex items-center gap-3 px-5 py-3 rounded-2xl border border-zinc-900 bg-zinc-900/10">
                        <div className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse" />

                        <span className="text-sm font-semibold text-zinc-400">
                            Mentor Online
                        </span>
                    </div>
                </div>

                {/* Messages */}
                <div className="relative z-10 h-[650px] overflow-y-auto px-6 py-8 space-y-6">
                    {messages.length === 0 && (
                        <motion.div
                            initial={{
                                opacity: 0,
                            }}
                            animate={{
                                opacity: 1,
                            }}
                            className="h-full flex flex-col items-center justify-center text-center"
                        >
                            <div className="relative mb-10">
                                <div className="relative w-32 h-32 rounded-[40px] bg-zinc-900 border border-zinc-850 flex items-center justify-center">
                                    <Bot className="w-16 h-16 text-white" />
                                </div>
                            </div>

                            <h2 className="text-5xl font-black mb-6 text-white">
                                Start A
                                <span className="block text-zinc-450">
                                    Professional Chat
                                </span>
                            </h2>

                            <p className="text-zinc-400 text-lg leading-8 max-w-2xl">
                                Ask about careers, resume reviews, interview prep, learning roadmaps, engineering growth, projects, or hiring strategies.
                            </p>

                            {/* Suggestions */}
                            <div className="grid md:grid-cols-2 gap-5 mt-12 w-full max-w-4xl">
                                {[
                                    "How can I become an AI Engineer?",
                                    "Analyze my frontend career path",
                                    "Best projects for placements?",
                                    "How to improve system design?",
                                ].map(
                                    (
                                        suggestion
                                    ) => (
                                        <button
                                            key={
                                                suggestion
                                            }
                                            onClick={() =>
                                                setMessage(
                                                    suggestion
                                                )
                                            }
                                            className="group text-left rounded-3xl border border-zinc-900 bg-zinc-900/10 p-6 hover:bg-zinc-900/20 transition-all duration-300"
                                        >
                                            <div className="flex items-start gap-4">
                                                <div className="w-12 h-12 rounded-2xl bg-zinc-900 border border-zinc-800 flex items-center justify-center shrink-0">
                                                    <Zap className="w-5 h-5 text-white" />
                                                </div>

                                                <div>
                                                    <p className="font-semibold text-lg mb-2">
                                                        {
                                                            suggestion
                                                        }
                                                    </p>

                                                    <p className="text-zinc-450 text-sm">
                                                        Ask Mentor
                                                    </p>
                                                </div>
                                            </div>
                                        </button>
                                    )
                                )}
                            </div>
                        </motion.div>
                    )}

                    <AnimatePresence>
                        {messages.map(
                            (
                                msg,
                                index
                            ) => (
                                <motion.div
                                    key={index}
                                    initial={{
                                        opacity: 0,
                                        y: 20,
                                    }}
                                    animate={{
                                        opacity: 1,
                                        y: 0,
                                    }}
                                    className={`flex ${msg.role ===
                                        "user"
                                        ? "justify-end"
                                        : "justify-start"
                                        }`}
                                >
                                    <div
                                        className={`relative max-w-[85%] rounded-[30px] px-6 py-5 shadow-2xl ${msg.role ===
                                            "user"
                                            ? "bg-white text-black"
                                            : "border border-zinc-900 bg-zinc-900/10 text-white"
                                            }`}
                                    >
                                        {/* Header */}
                                        <div className="flex items-center gap-3 mb-4">
                                            <div
                                                className={`w-10 h-10 rounded-2xl flex items-center justify-center ${msg.role ===
                                                    "user"
                                                    ? "bg-black text-white"
                                                    : "bg-zinc-900 border border-zinc-800"
                                                    }`}
                                            >
                                                {msg.role ===
                                                    "user" ? (
                                                    <User className="w-5 h-5 text-zinc-400" />
                                                ) : (
                                                    <Stars className="w-5 h-5 text-zinc-400" />
                                                )}
                                            </div>

                                            <span className="font-bold">
                                                {msg.role ===
                                                    "user"
                                                    ? "You"
                                                    : "Career Mentor"}
                                            </span>
                                        </div>

                                        <div className="ai-markdown">
                                            <ReactMarkdown
                                                remarkPlugins={[remarkGfm]}
                                                rehypePlugins={[rehypeHighlight]}
                                                components={{
                                                    h1: ({
                                                        children,
                                                    }) => (
                                                        <div className="mt-10 mb-6">
                                                            <h1 className="text-4xl font-black tracking-tight text-white mb-3">
                                                                {children}
                                                            </h1>

                                                            <div className="w-20 h-1 rounded-full bg-zinc-800" />
                                                        </div>
                                                    ),

                                                    h2: ({
                                                        children,
                                                    }) => (
                                                        <div className="mt-10 mb-5 flex items-center gap-3">
                                                            <div className="w-10 h-10 rounded-2xl bg-zinc-900 border border-zinc-800 flex items-center justify-center">
                                                                <Sparkles className="w-4 h-4 text-zinc-400" />
                                                            </div>

                                                            <h2 className="text-2xl font-black text-white">
                                                                {children}
                                                            </h2>
                                                        </div>
                                                    ),

                                                    h3: ({
                                                        children,
                                                    }) => (
                                                        <h3 className="text-xl font-bold text-zinc-200 mt-8 mb-4">
                                                            {children}
                                                        </h3>
                                                    ),

                                                    p: ({
                                                        children,
                                                    }) => (
                                                        <p className="text-zinc-400 leading-9 mb-5 text-[15px]">
                                                            {children}
                                                        </p>
                                                    ),

                                                    ul: ({
                                                        children,
                                                    }) => (
                                                        <ul className="space-y-3 my-6">
                                                            {children}
                                                        </ul>
                                                    ),

                                                    ol: ({
                                                        children,
                                                    }) => (
                                                        <ol className="space-y-3 my-6">
                                                            {children}
                                                        </ol>
                                                    ),

                                                    li: ({
                                                        children,
                                                    }) => (
                                                        <li className="flex items-start gap-4 rounded-2xl border border-zinc-900 bg-zinc-950/40 px-4 py-3">
                                                            <div className="mt-2 w-2 h-2 rounded-full bg-zinc-500 shrink-0" />

                                                            <span className="text-zinc-350 leading-8">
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
                                                        <blockquote className="border-l-4 border-zinc-700 bg-zinc-900/10 rounded-r-2xl px-6 py-5 my-8 text-zinc-400 italic">
                                                            {children}
                                                        </blockquote>
                                                    ),

                                                    code({
                                                        inline,
                                                        children,
                                                        ...props
                                                    }: any) {
                                                        return !inline ? (
                                                            <div className="my-8 overflow-hidden rounded-3xl border border-zinc-900 bg-zinc-950">
                                                                <div className="flex items-center gap-2 border-b border-zinc-900 px-5 py-4 bg-zinc-900/50">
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
                                                            <code className="rounded-lg border border-zinc-900 bg-zinc-900/30 px-2 py-1 text-zinc-200 text-sm">
                                                                {children}
                                                            </code>
                                                        )
                                                    },

                                                    hr: () => (
                                                        <div className="my-10 h-px bg-zinc-800" />
                                                    ),
                                                }}
                                            >
                                                {msg.content}
                                            </ReactMarkdown>
                                        </div>
                                    </div>
                                </motion.div>
                            )
                        )}
                    </AnimatePresence>

                    {/* Loading */}
                    {loading && (
                        <motion.div
                            initial={{
                                opacity: 0,
                            }}
                            animate={{
                                opacity: 1,
                            }}
                            className="flex justify-start"
                        >
                            <div className="border border-zinc-900 bg-zinc-900/10 rounded-[30px] px-6 py-5">
                                <div className="flex items-center gap-4">
                                    <div className="w-12 h-12 rounded-2xl bg-zinc-900 border border-zinc-800 flex items-center justify-center">
                                        <Loader2 className="w-5 h-5 animate-spin" />
                                    </div>

                                    <div>
                                        <p className="font-semibold">
                                            Mentor is Thinking...
                                        </p>

                                        <p className="text-zinc-400 text-sm mt-1">
                                            Generating response
                                        </p>
                                    </div>
                                </div>
                            </div>
                        </motion.div>
                    )}
                </div>

                {/* Input */}
                <div className="relative z-10 border-t border-zinc-900 p-6">
                    <div className="relative flex items-center gap-4 rounded-[32px] border border-zinc-900 bg-zinc-950 p-4">
                        <input
                            value={message}
                            onChange={(e) =>
                                setMessage(
                                    e.target
                                        .value
                                )
                            }
                            onKeyDown={(
                                e
                            ) => {
                                if (
                                    e.key ===
                                    "Enter"
                                ) {
                                    sendMessage()
                                }
                            }}
                            placeholder="Ask your mentor anything..."
                            className="flex-1 bg-transparent px-3 text-white placeholder:text-zinc-650 outline-none text-lg"
                        />

                        <button
                            onClick={
                                sendMessage
                            }
                            disabled={
                                loading
                            }
                            className="group relative overflow-hidden px-7 py-4 rounded-2xl bg-white text-black font-bold hover:bg-zinc-200 transition-all duration-300 disabled:opacity-50 disabled:hover:scale-100"
                        >
                            <div className="relative flex items-center gap-3">
                                {loading ? (
                                    <>
                                        <Loader2 className="w-5 h-5 animate-spin" />

                                        Thinking
                                    </>
                                ) : (
                                    <>
                                        Send

                                        <Send className="w-5 h-5 group-hover:translate-x-1 transition" />
                                    </>
                                )}
                            </div>
                        </button>
                    </div>
                </div>
            </motion.div>
        </div>
    )
}