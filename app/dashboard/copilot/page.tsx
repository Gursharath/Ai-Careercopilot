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
    Cpu,
    Bot,
    CheckCircle2,
    XCircle,
    Clock,
    Terminal,
    ChevronRight,
    FileText,
    GitBranch,
    Search,
    TrendingUp,
    ShieldAlert,
    Copy,
    Printer,
    Check,
    Activity,
} from "lucide-react"

import { CopilotTask, TaskKey } from "@/types/copilot"
import { supabase } from "@/lib/supabase"

const DEFAULT_TASKS: Omit<CopilotTask, "status">[] = [
    { key: "memory", label: "Data Memory Planner" },
    { key: "resume", label: "Resume Planner" },
    { key: "github", label: "GitHub Portfolio Analysis" },
    { key: "ats", label: "ATS Scoring Audit" },
    { key: "market", label: "Market Trend Planner" },
    { key: "ml", label: "Career Forecasting Indicator" },
]

export default function CopilotPage() {
    const [goal, setGoal] = useState("")
    const [loading, setLoading] = useState(false)
    const [statusMessage, setStatusMessage] = useState("Awaiting goal parameters...")
    const [tasks, setTasks] = useState<CopilotTask[]>([])
    const [activeTaskKey, setActiveTaskKey] = useState<TaskKey | null>(null)
    const [finalReport, setFinalReport] = useState("")
    const [error, setError] = useState("")
    const [copied, setCopied] = useState(false)

    async function runCopilot() {
        if (!goal || loading) return

        setLoading(true)
        setError("")
        setFinalReport("")
        setStatusMessage("Initializing planner...")
        
        // Initialize task states
        const initialTasks = DEFAULT_TASKS.map(t => ({
            ...t,
            status: "pending" as const,
            message: "Awaiting execution..."
        }))
        setTasks(initialTasks)
        setActiveTaskKey(null)

        try {
            const { data: { user }, error: authError } = await supabase.auth.getUser()
            if (authError || !user || !user.email) {
                throw new Error("No active user session found. Please log in again.")
            }

            const response = await fetch("/api/copilot/run", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ goal, userEmail: user.email })
            })

            if (!response.ok) {
                const errData = await response.json()
                throw new Error(errData.error || "Execution failed")
            }

            if (!response.body) {
                throw new Error("No readable data stream returned")
            }

            const reader = response.body.getReader()
            const decoder = new TextDecoder()
            let buffer = ""
            let done = false

            while (!done) {
                const { value, done: doneReading } = await reader.read()
                done = doneReading
                
                const chunk = decoder.decode(value, { stream: !done })
                buffer += chunk

                const lines = buffer.split("\n")
                // Keep the last partial line in buffer
                buffer = lines.pop() || ""

                for (const line of lines) {
                    if (!line.trim()) continue
                    
                    try {
                        const payload = JSON.parse(line)
                        handleStreamMessage(payload)
                    } catch (parseErr) {
                        console.warn("Failed to parse log line:", line, parseErr)
                    }
                }
            }
        } catch (err: any) {
            console.error(err)
            setError(err.message || "An unexpected error occurred during execution.")
            setStatusMessage("Orchestration halted due to an issue.")
        } finally {
            setLoading(false)
            setActiveTaskKey(null)
        }
    }

    function handleStreamMessage(payload: any) {
        const { type, message, taskKey, data } = payload

        if (message) {
            setStatusMessage(message)
        }

        switch (type) {
            case "status":
                if (taskKey) {
                    setActiveTaskKey(taskKey)
                    setTasks(prev => prev.map(t => 
                        t.key === taskKey ? { ...t, status: "running", message } : t
                    ))
                }
                break

            case "task_start":
                if (data?.tasks) {
                    // Update task execution list from planner
                    const activeKeys = data.tasks as TaskKey[]
                    setTasks(prev => prev.map(t => {
                        if (activeKeys.includes(t.key)) {
                            return { ...t, status: "pending", message: "Queued for run" }
                        } else {
                            return { ...t, status: "skipped", message: "Skipped by Planner Agent" }
                        }
                    }))
                }
                break

            case "task_success":
                if (taskKey) {
                    setTasks(prev => prev.map(t => 
                        t.key === taskKey ? { ...t, status: "success", message: message || "Finished.", result: data } : t
                    ))
                }
                break

            case "task_failed":
                if (taskKey) {
                    setTasks(prev => prev.map(t => 
                        t.key === taskKey ? { ...t, status: "failed", message: message || "Failed." } : t
                    ))
                }
                break

            case "synthesizer_start":
                setActiveTaskKey(null)
                setStatusMessage("Synthesizer consolidating insights and final strategy report...")
                break

            case "complete":
                if (data?.report) {
                    setFinalReport(data.report)
                    setStatusMessage("Autonomous strategy report generated successfully!")
                }
                break

            case "error":
                setError(message || "An orchestrator error occurred.")
                break
        }
    }

    function copyReport() {
        navigator.clipboard.writeText(finalReport)
        setCopied(true)
        setTimeout(() => setCopied(false), 2000)
    }

    function printReport() {
        window.print()
    }

    return (
        <div className="relative max-w-6xl mx-auto w-full text-white overflow-hidden min-h-screen">
            {/* Background Radial Glow */}
            <div className="absolute inset-0 overflow-hidden pointer-events-none -z-10 bg-zinc-950" />

            {/* Header Hero */}
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="relative z-10 mb-12"
            >
                <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-zinc-800 bg-zinc-900/50 mb-8">
                    <Activity className="w-4 h-4 text-zinc-400" />
                    <span className="text-sm text-zinc-400 font-medium">Automated Orchestrator</span>
                </div>

                <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-10">
                    <div>
                        <h1 className="text-6xl lg:text-7xl font-black leading-none tracking-tight mb-6">
                            Career
                            <span className="block bg-gradient-to-r from-zinc-200 via-zinc-400 to-white bg-clip-text text-transparent">
                                Copilot System
                            </span>
                        </h1>
                        <p className="text-zinc-400 text-xl leading-9 max-w-3xl">
                            Deploy a fully automated planning suite. The Planner coordinates 
                            specialized modules to compile code metrics, ATS compatibility, RAG memories, 
                            and career forecasting indicators into one master blueprint.
                        </p>
                    </div>

                    <div className="rounded-3xl border border-zinc-900 bg-zinc-900/20 p-6 min-w-[200px]">
                        <p className="text-zinc-400 text-sm mb-2">System Mode</p>
                        <h3 className="text-4xl font-black bg-gradient-to-r from-zinc-300 to-zinc-550 bg-clip-text text-transparent">
                            Integrated
                        </h3>
                    </div>
                </div>
            </motion.div>

            {/* Input Arena */}
            <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 }}
                className="relative overflow-hidden rounded-[40px] border border-zinc-900 bg-zinc-900/10 p-8 mb-12"
            >
                <div className="relative z-10 max-w-4xl mx-auto text-center py-6">
                    <h2 className="text-4xl font-black mb-6">
                        State Your Future{" "}
                        <span className="bg-gradient-to-r from-zinc-300 to-white bg-clip-text text-transparent">
                            Career Goal
                        </span>
                    </h2>
                    <p className="text-zinc-400 text-lg mb-10 max-w-xl mx-auto leading-8">
                        Enter your career milestone (e.g. timeframe, dream role, and specialization). 
                        Our planner will execute diagnostics automatically.
                    </p>

                    <div className="relative flex items-center gap-4 rounded-[32px] border border-zinc-900 bg-zinc-900/30 p-4 shadow-2xl">
                        <Search className="w-6 h-6 text-zinc-500 ml-4 shrink-0" />
                        <input
                            value={goal}
                            onChange={(e) => setGoal(e.target.value)}
                            onKeyDown={(e) => e.key === "Enter" && runCopilot()}
                            placeholder="I want to become a Lead Developer in 6 months..."
                            disabled={loading}
                            className="flex-1 bg-transparent px-3 text-white placeholder:text-zinc-500 outline-none text-xl py-2"
                        />
                        <button
                            onClick={runCopilot}
                            disabled={loading || !goal}
                            className="group relative overflow-hidden px-8 py-5 rounded-2xl bg-zinc-200 text-zinc-950 font-black text-lg transition-all duration-300 hover:bg-white disabled:opacity-50 shrink-0"
                        >
                            <div className="relative flex items-center gap-3">
                                {loading ? (
                                    <>
                                        <Loader2 className="w-5 h-5 animate-spin" />
                                        Analyzing
                                    </>
                                ) : (
                                    <>
                                        Start Diagnostics
                                        <ArrowUpRight className="w-5 h-5 group-hover:translate-x-1 group-hover:-translate-y-1 transition" />
                                    </>
                                )}
                            </div>
                        </button>
                    </div>

                    <div className="flex justify-center gap-5 mt-6 flex-wrap text-zinc-400 text-sm">
                        <span className="flex items-center gap-2">
                            <CheckCircle2 className="w-4 h-4 text-emerald-400" /> Automated Planner
                        </span>
                        <span className="flex items-center gap-2">
                            <CheckCircle2 className="w-4 h-4 text-emerald-400" /> Vector Database Analyzer
                        </span>
                        <span className="flex items-center gap-2">
                            <CheckCircle2 className="w-4 h-4 text-emerald-400" /> Statistical Predictor
                        </span>
                    </div>
                </div>
            </motion.div>

            {/* Main Diagnostics Workflow View */}
            {(loading || tasks.length > 0) && (
                <div className="grid lg:grid-cols-3 gap-8 mb-12 relative z-10">
                    
                    {/* Execution Timeline (Left/Center) */}
                    <div className="lg:col-span-2 space-y-8">
                        
                        {/* Live Activity Monitor */}
                        <div className="rounded-[36px] border border-zinc-900 bg-zinc-900/10 p-8 backdrop-blur-3xl relative overflow-hidden">
                            <div className="flex items-center gap-4 mb-6">
                                <Terminal className="w-6 h-6 text-zinc-400 animate-pulse" />
                                <div>
                                    <h3 className="text-xl font-bold">Execution logs</h3>
                                    <p className="text-zinc-500 text-sm mt-1">Real-time status updates</p>
                                </div>
                            </div>
                            
                            <div className="rounded-2xl border border-zinc-900 bg-zinc-950 p-5 font-mono text-zinc-300 text-sm max-h-40 overflow-y-auto leading-7">
                                <span className="text-cyan-400 font-bold">&gt;</span> {statusMessage}
                            </div>
                        </div>

                        {/* Agent Grid */}
                        <div className="grid md:grid-cols-2 gap-6">
                            {tasks.map((task, index) => {
                                const isRunning = activeTaskKey === task.key
                                const isSuccess = task.status === "success"
                                const isFailed = task.status === "failed"
                                const isSkipped = task.status === "skipped"

                                return (
                                    <motion.div
                                        key={task.key}
                                        initial={{ opacity: 0, y: 20 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        transition={{ delay: index * 0.05 }}
                                        className={`relative overflow-hidden rounded-3xl border p-6 transition duration-300 backdrop-blur-2xl ${
                                            isRunning
                                                ? "border-cyan-500/50 bg-cyan-500/[0.03] shadow-[0_0_30px_rgba(6,182,212,0.1)]"
                                                : isSuccess
                                                ? "border-emerald-500/20 bg-emerald-500/[0.01]"
                                                : isFailed
                                                ? "border-red-500/20 bg-red-500/[0.01]"
                                                : "border-zinc-900 bg-zinc-900/10"
                                        }`}
                                    >
                                        <div className="flex justify-between items-start mb-4">
                                            <div className="flex items-center gap-3">
                                                <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${
                                                    isRunning 
                                                        ? "bg-cyan-500/20 text-cyan-400" 
                                                        : isSuccess 
                                                        ? "bg-emerald-500/20 text-emerald-400"
                                                        : isFailed
                                                        ? "bg-red-500/20 text-red-400"
                                                        : "bg-white/5 text-zinc-400"
                                                }`}>
                                                    {task.key === "memory" && <BrainCircuit className="w-5 h-5" />}
                                                    {task.key === "resume" && <FileText className="w-5 h-5" />}
                                                    {task.key === "github" && <GitBranch className="w-5 h-5" />}
                                                    {task.key === "ats" && <Cpu className="w-5 h-5" />}
                                                    {task.key === "market" && <TrendingUp className="w-5 h-5" />}
                                                    {task.key === "ml" && <Bot className="w-5 h-5" />}
                                                </div>
                                                <h4 className="font-bold text-lg">{task.label}</h4>
                                            </div>

                                            <div>
                                                {isRunning && <Loader2 className="w-5 h-5 animate-spin text-cyan-400" />}
                                                {isSuccess && <CheckCircle2 className="w-5 h-5 text-emerald-400" />}
                                                {isFailed && <XCircle className="w-5 h-5 text-red-400" />}
                                                {isSkipped && <Clock className="w-5 h-5 text-zinc-600" />}
                                            </div>
                                        </div>

                                        <p className="text-zinc-400 text-sm leading-6">{task.message}</p>
                                    </motion.div>
                                )
                            })}
                        </div>
                    </div>

                    {/* Timeline Monitor (Right Column) */}
                    <div className="rounded-[36px] border border-zinc-900 bg-zinc-900/10 p-8 backdrop-blur-2xl h-fit">
                        <h3 className="text-2xl font-black mb-6">Execution Path</h3>
                        <div className="space-y-6 relative pl-6 before:absolute before:left-2 before:top-2 before:bottom-2 before:w-0.5 before:bg-zinc-800">
                            
                            {/* Steps list */}
                            <div className="relative">
                                <div className={`absolute -left-6 top-1.5 w-4.5 h-4.5 rounded-full border-4 border-zinc-950 ${loading ? "bg-cyan-400 animate-pulse" : "bg-emerald-400"}`} />
                                <h4 className="font-bold text-zinc-200">System Planner Initialization</h4>
                                <p className="text-zinc-500 text-sm mt-1">Goal analysis & task decomposition</p>
                            </div>

                            <div className="relative">
                                <div className={`absolute -left-6 top-1.5 w-4.5 h-4.5 rounded-full border-4 border-zinc-950 ${
                                    activeTaskKey ? "bg-cyan-400 animate-pulse" : tasks.some(t => t.status === "success") ? "bg-emerald-400" : "bg-zinc-800"
                                    }`} />
                                <h4 className="font-bold text-zinc-200">Diagnostic Tool runs</h4>
                                <p className="text-zinc-500 text-sm mt-1">Retrieving database metrics & analyses</p>
                            </div>

                            <div className="relative">
                                <div className={`absolute -left-6 top-1.5 w-4.5 h-4.5 rounded-full border-4 border-zinc-950 ${
                                    loading && !activeTaskKey && tasks.length > 0 ? "bg-cyan-400 animate-pulse" : finalReport ? "bg-emerald-400" : "bg-zinc-800"
                                }`} />
                                <h4 className="font-bold text-zinc-200">Synthesizer Consolidator</h4>
                                <p className="text-zinc-500 text-sm mt-1">Formulating global career blueprint</p>
                            </div>

                        </div>
                    </div>
                </div>
            )}

            {/* Error Display */}
            {error && (
                <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="relative z-10 rounded-3xl border border-red-500/20 bg-red-500/10 p-6 flex items-center gap-4 mb-12"
                >
                    <ShieldAlert className="w-8 h-8 text-red-400 shrink-0" />
                    <div>
                        <h4 className="font-bold text-red-400">Execution Blocked</h4>
                        <p className="text-red-300/80 text-sm mt-1">{error}</p>
                    </div>
                </motion.div>
            )}

            {/* Final Markdown Output Report */}
            <AnimatePresence>
                {finalReport && (
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="relative z-10 rounded-[40px] border border-white/10 bg-black/20 backdrop-blur-3xl overflow-hidden mb-24 shadow-2xl"
                    >
                        {/* Top Bar actions */}
                        <div className="flex justify-between items-center px-8 py-6 border-b border-white/10 bg-white/[0.01]">
                            <div className="flex items-center gap-4">
                                <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-indigo-600 to-emerald-500 flex items-center justify-center shadow-lg">
                                    <Cpu className="w-6 h-6 text-white" />
                                </div>
                                <div>
                                    <h3 className="text-2xl font-black">Autonomous Strategy Report</h3>
                                    <p className="text-slate-500 text-sm mt-1">Consolidated multi-agent output findings</p>
                                </div>
                            </div>

                            <div className="flex gap-4">
                                <button
                                    onClick={copyReport}
                                    className="group flex items-center gap-2 px-5 py-3 rounded-2xl border border-white/10 bg-white/5 hover:bg-white/10 transition"
                                >
                                    {copied ? (
                                        <>
                                            <Check className="w-4 h-4 text-emerald-400" />
                                            <span className="text-emerald-400 font-semibold text-sm">Copied</span>
                                        </>
                                    ) : (
                                        <>
                                            <Copy className="w-4 h-4 text-zinc-300" />
                                            <span className="text-zinc-300 font-semibold text-sm">Copy Report</span>
                                        </>
                                    )}
                                </button>

                                <button
                                    onClick={printReport}
                                    className="group flex items-center gap-2 px-5 py-3 rounded-2xl border border-white/10 bg-white/5 hover:bg-white/10 transition"
                                >
                                    <Printer className="w-4 h-4 text-zinc-300" />
                                    <span className="text-zinc-300 font-semibold text-sm">Print Blueprint</span>
                                </button>
                            </div>
                        </div>

                        {/* Styled Markdown Output */}
                        <div className="p-10 leading-8 text-zinc-300">
                            <div className="prose prose-invert max-w-none prose-pre:p-0 prose-pre:bg-transparent">
                                <ReactMarkdown
                                    remarkPlugins={[remarkGfm]}
                                    rehypePlugins={[rehypeHighlight]}
                                    components={{
                                        h1: ({ children }) => (
                                            <div className="mt-14 mb-8 first:mt-0">
                                                <h1 className="text-5xl font-black tracking-tight text-white mb-4">
                                                    {children}
                                                </h1>
                                                <div className="w-28 h-1.5 rounded-full bg-gradient-to-r from-indigo-600 to-emerald-500" />
                                            </div>
                                        ),
                                        h2: ({ children }) => (
                                            <div className="mt-12 mb-6 flex items-center gap-4">
                                                <div className="w-11 h-11 rounded-2xl border border-white/10 bg-gradient-to-br from-indigo-600/20 to-emerald-500/20 flex items-center justify-center shrink-0">
                                                    <Stars className="w-5 h-5 text-emerald-400" />
                                                </div>
                                                <h2 className="text-3xl font-black text-white">{children}</h2>
                                            </div>
                                        ),
                                        h3: ({ children }) => (
                                            <h3 className="text-2xl font-bold text-indigo-400 mt-10 mb-5">{children}</h3>
                                        ),
                                        p: ({ children }) => (
                                            <p className="text-slate-300 leading-9 mb-6 text-[16px]">{children}</p>
                                        ),
                                        ul: ({ children }) => <ul className="space-y-4 my-8">{children}</ul>,
                                        li: ({ children }) => (
                                            <li className="flex items-start gap-4 rounded-2xl border border-white/5 bg-white/[0.02] px-5 py-4 hover:bg-white/[0.04] transition duration-300">
                                                <div className="mt-2 w-2.5 h-2.5 rounded-full bg-gradient-to-r from-indigo-500 to-emerald-400 shrink-0" />
                                                <span className="text-slate-300 leading-8">{children}</span>
                                            </li>
                                        ),
                                        strong: ({ children }) => (
                                            <strong className="font-bold text-white">{children}</strong>
                                        ),
                                        code({ inline, children, ...props }: any) {
                                            return !inline ? (
                                                <div className="my-10 overflow-hidden rounded-3xl border border-white/10 bg-black/60 shadow-2xl">
                                                    <div className="flex items-center gap-2 border-b border-white/10 px-5 py-4 bg-white/[0.02]">
                                                        <div className="w-3 h-3 rounded-full bg-red-500" />
                                                        <div className="w-3 h-3 rounded-full bg-yellow-500" />
                                                        <div className="w-3 h-3 rounded-full bg-green-500" />
                                                    </div>
                                                    <pre className="overflow-x-auto p-6 text-sm">
                                                        <code {...props}>{children}</code>
                                                    </pre>
                                                </div>
                                            ) : (
                                                <code className="rounded-lg border border-white/10 bg-black/40 px-2 py-1 text-indigo-400 text-sm">
                                                    {children}
                                                </code>
                                            )
                                        },
                                        hr: () => (
                                            <div className="my-12 h-px bg-gradient-to-r from-transparent via-white/20 to-transparent" />
                                        )
                                    }}
                                >
                                    {finalReport}
                                </ReactMarkdown>
                            </div>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    )
}
