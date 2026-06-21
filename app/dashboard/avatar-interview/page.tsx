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
    Mic,
    MicOff,
    AudioLines,
    Video,
    Radar,
    ScanFace,
    Volume2,
    BadgeCheck,
} from "lucide-react"

export default function AvatarInterviewPage() {
    const [role, setRole] =
        useState("")

    const [question, setQuestion] =
        useState("")

    const [answer, setAnswer] =
        useState("")

    const [feedback, setFeedback] =
        useState("")

    const [loading, setLoading] =
        useState(false)

    const [isListening, setIsListening] =
        useState(false)

    async function startInterview() {
        if (!role) return

        setLoading(true)

        try {
            const response =
                await fetch(
                    "/api/avatar/question",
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

            speakText(
                data.question
            )
        } catch (error) {
            console.error(error)
        }

        setLoading(false)
    }

    function speakText(
        text: string
    ) {
        const speech =
            new SpeechSynthesisUtterance(
                text
            )

        speech.lang = "en-US"

        speech.rate = 1

        speech.pitch = 1

        window.speechSynthesis.speak(
            speech
        )
    }

    function startListening() {
        const SpeechRecognition =
            (
                window as any
            ).SpeechRecognition ||
            (
                window as any
            ).webkitSpeechRecognition

        if (!SpeechRecognition) {
            alert(
                "Speech Recognition not supported"
            )

            return
        }

        const recognition =
            new SpeechRecognition()

        recognition.continuous =
            false

        recognition.interimResults =
            false

        recognition.lang = "en-US"

        setIsListening(true)

        recognition.start()

        recognition.onresult = (
            event: any
        ) => {
            const transcript =
                event.results[0][0]
                    .transcript

            setAnswer(
                transcript
            )

            setIsListening(false)
        }

        recognition.onerror = () => {
            setIsListening(false)
        }

        recognition.onend = () => {
            setIsListening(false)
        }
    }

    async function evaluateAnswer() {
        if (!answer) return

        setLoading(true)

        try {
            const response =
                await fetch(
                    "/api/avatar/evaluate",
                    {
                        method: "POST",

                        headers: {
                            "Content-Type":
                                "application/json",
                        },

                        body: JSON.stringify({
                            role,
                            question,
                            answer,
                        }),
                    }
                )

            const data =
                await response.json()

            setFeedback(
                data.feedback
            )

            speakText(
                "Your answer has been evaluated."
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
                        Virtual Interview Room
                    </span>
                </div>

                <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-10">
                    <div>
                        <h1 className="text-6xl lg:text-7xl font-black leading-none tracking-tight mb-6">
                            Virtual
                            <span className="block bg-gradient-to-r from-zinc-200 via-zinc-450 to-white bg-clip-text text-transparent">
                                Interviewer
                            </span>
                        </h1>

                        <p className="text-zinc-400 text-xl leading-9 max-w-3xl">
                            Experience next-generation mock
                            interviews with voice
                            interaction, realistic interviewer
                            simulation, engineering
                            evaluation, and deep feedback.
                        </p>
                    </div>

                    {/* Stats */}
                    <div className="grid grid-cols-2 gap-5">
                        <div className="rounded-3xl border border-zinc-900 bg-zinc-900/20 p-6 min-w-[180px]">
                            <p className="text-zinc-400 text-sm mb-2">
                                Accuracy
                            </p>

                            <h3 className="text-5xl font-black">
                                99%
                            </h3>
                        </div>

                        <div className="rounded-3xl border border-zinc-900 bg-zinc-900/20 p-6 min-w-[180px]">
                            <p className="text-zinc-400 text-sm mb-2">
                                Voice Enabled
                            </p>

                            <h3 className="text-5xl font-black">
                                Yes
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
                        <div className="relative w-20 h-20 rounded-[28px] bg-zinc-900 border border-zinc-800 flex items-center justify-center shadow-2xl">
                            <ScanFace className="w-10 h-10 text-zinc-300" />
                        </div>

                        <div>
                            <h2 className="text-3xl font-black">
                                Virtual Interview Simulator
                            </h2>

                            <p className="text-zinc-400 mt-2">
                                Realistic engineering
                                interview experience
                            </p>
                        </div>
                    </div>

                    <div className="flex items-center gap-3 px-5 py-3 rounded-2xl border border-emerald-555/20 bg-emerald-555/10">
                        <div className="w-3 h-3 rounded-full bg-emerald-400 animate-pulse" />

                        <span className="text-sm font-semibold text-emerald-305">
                            System Active
                        </span>
                    </div>
                </div>

                {/* Content */}
                <div className="relative z-10 p-8 grid lg:grid-cols-2 gap-8">

                    {/* Avatar Side */}
                    <div className="space-y-8">

                        {/* Avatar */}
                        <div className="relative overflow-hidden rounded-[40px] border border-zinc-900 bg-zinc-950 p-10 min-h-[700px] flex flex-col items-center justify-center">

                            {/* Animated Rings */}
                            <div className="absolute w-[400px] h-[400px] rounded-full border border-zinc-800 animate-spin [animation-duration:20s]" />

                            <div className="absolute w-[300px] h-[300px] rounded-full border border-zinc-900 animate-spin [animation-duration:15s] reverse" />

                            {/* Avatar */}
                            <div className="relative">
                                <motion.div
                                    animate={{
                                        scale: [
                                            1,
                                            1.03,
                                            1,
                                        ],
                                    }}
                                    transition={{
                                        repeat:
                                            Infinity,
                                        duration: 3,
                                    }}
                                    className="relative w-72 h-72 rounded-full bg-zinc-905 border border-zinc-800 flex items-center justify-center shadow-2xl"
                                >
                                    <div className="absolute inset-0 rounded-full border-4 border-zinc-800 animate-ping" />

                                    <ScanFace className="w-32 h-32 text-zinc-400" />
                                </motion.div>

                                {/* Status */}
                                <div className="absolute -bottom-4 left-1/2 -translate-x-1/2 flex items-center gap-3 px-5 py-3 rounded-2xl border border-emerald-555/20 bg-emerald-555/10 backdrop-blur-xl">
                                    <div className="w-3 h-3 rounded-full bg-emerald-400 animate-pulse" />

                                    <span className="font-semibold text-emerald-305">
                                        Active
                                    </span>
                                </div>
                            </div>

                            {/* Info */}
                            <div className="relative z-10 mt-16 text-center">

                                <h3 className="text-4xl font-black mb-5">
                                    Technical Interviewer
                                </h3>

                                <p className="text-zinc-400 text-lg leading-9 max-w-xl">
                                    The simulation conducts realistic mock
                                    interviews with voice
                                    communication, technical
                                    questioning, and
                                    engineering evaluation.
                                </p>

                                {/* Features */}
                                <div className="grid grid-cols-2 gap-5 mt-10">

                                    <div className="rounded-3xl border border-slate-900 bg-slate-900/10 p-6">
                                        <Volume2 className="w-8 h-8 text-indigo-400 mb-4 mx-auto" />

                                        <p className="text-slate-500 text-sm mb-2">
                                            Voice Engine
                                        </p>

                                        <h3 className="text-2xl font-black text-slate-300">
                                            Enabled
                                        </h3>
                                    </div>

                                    <div className="rounded-3xl border border-slate-900 bg-slate-900/10 p-6">
                                        <Radar className="w-8 h-8 text-slate-400 mb-4 mx-auto" />

                                        <p className="text-slate-500 text-sm mb-2">
                                            Live Analysis
                                        </p>

                                        <h3 className="text-2xl font-black text-zinc-300">
                                            Real-Time
                                        </h3>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Controls */}
                    <div className="space-y-8">

                        {/* Role */}
                        <div className="rounded-[36px] border border-zinc-900 bg-zinc-900/10 overflow-hidden">

                            {/* Header */}
                            <div className="flex items-center gap-4 px-8 py-6 border-b border-zinc-900">

                                <div className="w-16 h-16 rounded-3xl bg-zinc-900 border border-zinc-800 flex items-center justify-center shadow-2xl">
                                    <Target className="w-8 h-8 text-zinc-300" />
                                </div>

                                <div>
                                    <h2 className="text-3xl font-black">
                                        Interview Role
                                    </h2>

                                    <p className="text-zinc-405 mt-1">
                                        Select your target
                                        engineering position
                                    </p>
                                </div>
                            </div>

                            {/* Input */}
                            <div className="p-8">

                                <input
                                    value={role}
                                    onChange={(e) =>
                                        setRole(
                                            e.target
                                                .value
                                        )
                                    }
                                    placeholder="Lead Software Engineer"
                                    className="w-full rounded-3xl border border-zinc-900 bg-zinc-905 p-6 text-white placeholder:text-zinc-550 outline-none focus:border-zinc-750 transition text-lg"
                                />

                                <button
                                    onClick={
                                        startInterview
                                    }
                                    disabled={
                                        loading
                                    }
                                    className="group relative overflow-hidden w-full mt-6 px-10 py-5 rounded-3xl bg-zinc-200 text-zinc-950 text-xl font-black transition-all duration-300 hover:bg-white"
                                >
                                    <div className="relative flex items-center justify-center gap-4">
                                        {loading ? (
                                            <>
                                                <Loader2 className="w-6 h-6 animate-spin" />

                                                Starting...
                                            </>
                                        ) : (
                                            <>
                                                Start Mock Interview

                                                <ArrowUpRight className="w-6 h-6 group-hover:-translate-y-1 group-hover:translate-x-1 transition" />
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
                                    className="rounded-[36px] border border-zinc-900 bg-zinc-900/10 overflow-hidden"
                                >
                                    {/* Header */}
                                    <div className="flex items-center gap-4 px-8 py-6 border-b border-zinc-900">

                                        <div className="w-16 h-16 rounded-3xl bg-zinc-900 border border-zinc-800 flex items-center justify-center shadow-2xl">
                                            <Cpu className="w-8 h-8 text-zinc-350" />
                                        </div>

                                        <div>
                                            <h2 className="text-3xl font-black">
                                                Technical Question
                                            </h2>

                                            <p className="text-zinc-405 mt-1">
                                                Voice-powered
                                                technical question
                                            </p>
                                        </div>
                                    </div>

                                    {/* Question */}
                                    <div className="p-8">
                                        <div className="rounded-[30px] border border-zinc-900 bg-zinc-950 p-8">
                                            <p className="text-zinc-200 leading-9 text-lg">
                                                {
                                                    question
                                                }
                                            </p>
                                        </div>
                                    </div>

                                    {/* Answer */}
                                    <div className="px-8 pb-8">

                                        <textarea
                                            value={
                                                answer
                                            }
                                            onChange={(e) =>
                                                setAnswer(
                                                    e.target
                                                        .value
                                                )
                                            }
                                            placeholder="Your answer..."
                                            className="w-full h-48 rounded-3xl border border-zinc-900 bg-zinc-905 p-6 text-white placeholder:text-zinc-550 outline-none focus:border-zinc-750 transition resize-none text-lg leading-8"
                                        />

                                        {/* Voice Button */}
                                        <button
                                            onClick={
                                                startListening
                                            }
                                            className={`group flex items-center justify-center gap-4 w-full mt-6 px-8 py-5 rounded-3xl font-bold transition-all duration-300 ${isListening
                                                    ? "bg-red-500 text-white"
                                                    : "bg-zinc-900/35 border border-zinc-800 text-white hover:bg-zinc-900/50"
                                                }`}
                                        >
                                            {isListening ? (
                                                <>
                                                    <AudioLines className="w-6 h-6 animate-pulse" />

                                                    Listening...
                                                </>
                                            ) : (
                                                <>
                                                    <Mic className="w-6 h-6" />

                                                    Speak Answer
                                                </>
                                            )}
                                        </button>

                                        {/* Evaluate */}
                                        <button
                                            onClick={
                                                evaluateAnswer
                                            }
                                            disabled={
                                                loading
                                            }
                                            className="group relative overflow-hidden w-full mt-6 px-10 py-5 rounded-3xl bg-zinc-200 text-zinc-950 text-xl font-black transition-all duration-300 hover:bg-white"
                                        >
                                            <div className="relative flex items-center justify-center gap-4">
                                                {loading ? (
                                                    <>
                                                        <Loader2 className="w-6 h-6 animate-spin" />

                                                        Evaluating...
                                                    </>
                                                ) : (
                                                    <>
                                                        Evaluate Answer

                                                        <ArrowUpRight className="w-6 h-6 group-hover:-translate-y-1 group-hover:translate-x-1 transition" />
                                                    </>
                                                )}
                                            </div>
                                        </button>
                                    </div>
                                </motion.div>
                            )}
                        </AnimatePresence>
                    </div>
                </div>

                {/* AI Feedback */}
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
                            <div className="relative overflow-hidden rounded-[36px] border border-zinc-900 bg-zinc-900/15">

                                {/* Header */}
                                <div className="relative z-10 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6 border-b border-zinc-900 px-8 py-7">

                                    <div className="flex items-center gap-5">

                                        <div className="relative w-16 h-16 rounded-3xl bg-zinc-900 border border-zinc-805 flex items-center justify-center shadow-2xl">
                                            <BarChart3 className="w-8 h-8 text-white" />
                                        </div>

                                        <div>
                                            <h3 className="text-3xl font-black text-white">
                                                Interview Performance Report
                                            </h3>

                                            <p className="text-zinc-400 mt-2">
                                                Deep engineering
                                                performance
                                                analysis
                                            </p>
                                        </div>
                                    </div>

                                    <div className="flex items-center gap-3 px-5 py-3 rounded-2xl border border-emerald-555/20 bg-emerald-555/10">
                                        <div className="w-3 h-3 rounded-full bg-emerald-400 animate-pulse" />

                                        <span className="font-semibold text-emerald-305">
                                            Evaluation Complete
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
                                                        <div className="w-12 h-12 rounded-2xl border border-zinc-800 bg-zinc-905 flex items-center justify-center">
                                                            <ShieldCheck className="w-5 h-5 text-zinc-300" />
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
                                                    <p className="text-zinc-350 leading-9 mb-6 text-[15px]">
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

                                                        <span className="text-zinc-355 leading-8">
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