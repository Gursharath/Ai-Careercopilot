"use client"

import {
    useEffect,
    useState,
} from "react"

import { motion } from "framer-motion"

import ReactMarkdown from "react-markdown"

import remarkGfm from "remark-gfm"

import rehypeHighlight from "rehype-highlight"

import "highlight.js/styles/github-dark.css"

import {
    BrainCircuit,
    History,
    Sparkles,
    Clock3,
    Search,
    Trash2,
    Filter,
    Loader2,
    FileText,
    MessageSquare,
    Zap,
    Stars,
    ArrowUpRight,
    TrendingUp,
} from "lucide-react"

import { supabase } from "@/lib/supabase"

export default function HistoryPage() {
    const [history, setHistory] =
        useState<any[]>([])

    const [loading, setLoading] =
        useState(true)

    const [search, setSearch] =
        useState("")

    const [selectedFeature, setSelectedFeature] =
        useState("All")

    useEffect(() => {
        loadHistory()
    }, [])

    async function loadHistory() {
        setLoading(true)

        const {
            data: { user },
        } = await supabase.auth.getUser()

        if (!user?.email) {
            setLoading(false)
            return
        }

        const { data } =
            await supabase
                .from("ai_history")
                .select("*")
                .eq(
                    "user_email",
                    user.email
                )
                .order(
                    "created_at",
                    {
                        ascending:
                            false,
                    }
                )

        setHistory(data || [])

        setLoading(false)
    }

    async function deleteItem(
        id: string
    ) {
        await supabase
            .from("ai_history")
            .delete()
            .eq("id", id)

        setHistory((prev) =>
            prev.filter(
                (item) =>
                    item.id !== id
            )
        )
    }

    const filteredHistory =
        history.filter((item) => {
            const matchesSearch =
                item.feature
                    ?.toLowerCase()
                    .includes(
                        search.toLowerCase()
                    ) ||
                item.input
                    ?.toLowerCase()
                    .includes(
                        search.toLowerCase()
                    )

            const matchesFeature =
                selectedFeature ===
                "All" ||
                item.feature ===
                selectedFeature

            return (
                matchesSearch &&
                matchesFeature
            )
        })

    const uniqueFeatures = [
        "All",
        ...new Set(
            history.map(
                (item) =>
                    item.feature
            )
        ),
    ]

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
                        Workspace Activity Logs
                    </span>
                </div>

                <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-10">
                    <div>
                        <h1 className="text-6xl lg:text-7xl font-black leading-none tracking-tight mb-6">
                            Activity
                            <span className="block text-zinc-400">
                                History
                            </span>
                        </h1>

                        <p className="text-zinc-400 text-xl leading-9 max-w-3xl">
                            Explore your complete activity timeline, saved reports, feedback, and career analysis logs.
                        </p>
                    </div>

                    {/* Stats */}
                    <div className="grid grid-cols-2 gap-5">
                        <div className="rounded-3xl border border-zinc-900 bg-zinc-900/10 p-6 min-w-[180px]">
                            <p className="text-zinc-400 text-sm mb-2">
                                Saved Reports
                            </p>

                            <h3 className="text-5xl font-black">
                                {
                                    history.length
                                }
                            </h3>
                        </div>

                        <div className="rounded-3xl border border-zinc-900 bg-zinc-900/10 p-6 min-w-[180px]">
                            <p className="text-zinc-400 text-sm mb-2">
                                Features Used
                            </p>

                            <h3 className="text-5xl font-black">
                                {
                                    uniqueFeatures.length -
                                    1
                                }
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
                                <History className="w-10 h-10 text-white" />
                            </div>
                        </div>

                        <div>
                            <h2 className="text-3xl font-black">
                                Activity History
                            </h2>

                            <p className="text-zinc-400 mt-2">
                                Complete timeline of your console requests and reports
                            </p>
                        </div>
                    </div>

                    <div className="flex items-center gap-3 px-5 py-3 rounded-2xl border border-zinc-900 bg-zinc-900/10">
                        <div className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse" />

                        <span className="text-sm font-semibold text-zinc-400">
                            Synced
                        </span>
                    </div>
                </div>

                {/* Filters */}
                <div className="relative z-10 p-8 border-b border-zinc-900">
                    <div className="flex flex-col lg:flex-row gap-5">
                        {/* Search */}
                        <div className="relative flex-1">
                            <Search className="absolute left-5 top-1/2 -translate-y-1/2 w-5 h-5 text-zinc-500" />

                            <input
                                value={search}
                                onChange={(
                                    e
                                ) =>
                                    setSearch(
                                        e.target
                                            .value
                                    )
                                }
                                placeholder="Search reports, prompts, responses..."
                                className="w-full rounded-3xl border border-zinc-900 bg-zinc-950 py-5 pl-14 pr-5 text-white placeholder:text-zinc-650 outline-none focus:border-zinc-700 transition"
                            />
                        </div>

                        {/* Filter */}
                        <div className="relative">
                            <Filter className="absolute left-5 top-1/2 -translate-y-1/2 w-5 h-5 text-zinc-500" />

                            <select
                                value={
                                    selectedFeature
                                }
                                onChange={(
                                    e
                                ) =>
                                    setSelectedFeature(
                                        e
                                            .target
                                            .value
                                    )
                                }
                                className="appearance-none rounded-3xl border border-zinc-900 bg-zinc-950 py-5 pl-14 pr-10 text-white outline-none focus:border-zinc-700 transition"
                            >
                                {uniqueFeatures.map(
                                    (
                                        feature
                                    ) => (
                                        <option
                                            key={
                                                feature
                                            }
                                            className="bg-zinc-950"
                                        >
                                            {
                                                feature
                                            }
                                        </option>
                                    )
                                )}
                            </select>
                        </div>
                    </div>
                </div>

                {/* Content */}
                <div className="relative z-10 p-8">
                    {loading ? (
                        <div className="rounded-[36px] border border-zinc-900 bg-zinc-900/10 p-12 flex items-center gap-6">
                            <div className="w-16 h-16 rounded-3xl bg-zinc-900 border border-zinc-800 flex items-center justify-center">
                                <Loader2 className="w-8 h-8 animate-spin text-white" />
                            </div>

                            <div>
                                <h3 className="text-2xl font-bold mb-2">
                                    Loading History...
                                </h3>

                                <p className="text-zinc-400">
                                    Fetching reports
                                </p>
                            </div>
                        </div>
                    ) : filteredHistory.length ===
                        0 ? (
                        <div className="rounded-[36px] border border-zinc-900 bg-zinc-900/10 p-16 text-center">
                            <div className="w-24 h-24 mx-auto rounded-[32px] bg-zinc-900 border border-zinc-800 flex items-center justify-center mb-8">
                                <BrainCircuit className="w-12 h-12 text-zinc-400" />
                            </div>

                            <h3 className="text-4xl font-black mb-4">
                                No History Found
                            </h3>

                            <p className="text-zinc-400 text-lg max-w-2xl mx-auto leading-8">
                                Your reports, roadmap analyses, resume reviews, and career insights will appear here.
                            </p>
                        </div>
                    ) : (
                        <div className="space-y-10">
                            {filteredHistory.map(
                                (
                                    item,
                                    index
                                ) => (
                                    <motion.div
                                        key={
                                            item.id
                                        }
                                        initial={{
                                            opacity: 0,
                                            y: 30,
                                        }}
                                        animate={{
                                            opacity: 1,
                                            y: 0,
                                        }}
                                        transition={{
                                            delay:
                                                index *
                                                0.05,
                                        }}
                                        className="relative overflow-hidden rounded-[36px] border border-zinc-900 bg-zinc-900/5"
                                    >
                                        {/* Header */}
                                        <div className="relative z-10 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6 border-b border-zinc-900 px-8 py-7">
                                            <div className="flex items-center gap-5">
                                                <div className="relative">
                                                    <div className="relative w-16 h-16 rounded-3xl bg-zinc-900 border border-zinc-800 flex items-center justify-center">
                                                        <Stars className="w-8 h-8 text-zinc-450" />
                                                    </div>
                                                </div>

                                                <div>
                                                    <h2 className="text-3xl font-black text-white">
                                                        {
                                                            item.feature
                                                        }
                                                    </h2>

                                                    <div className="flex items-center gap-3 mt-3 text-zinc-450">
                                                        <Clock3 className="w-4 h-4" />

                                                        <span className="text-sm">
                                                            {new Date(
                                                                item.created_at
                                                            ).toLocaleString()}
                                                        </span>
                                                    </div>
                                                </div>
                                            </div>

                                            <button
                                                onClick={() =>
                                                    deleteItem(
                                                        item.id
                                                    )
                                                }
                                                className="group flex items-center gap-3 px-5 py-3 rounded-2xl border border-zinc-900 bg-zinc-950 hover:bg-zinc-900/20 transition"
                                            >
                                                <Trash2 className="w-5 h-5 text-red-405 group-hover:scale-110 transition" />

                                                <span className="font-semibold text-red-400">
                                                    Delete
                                                </span>
                                            </button>
                                        </div>

                                        {/* Body */}
                                        <div className="relative z-10 p-8 space-y-8">
                                            {/* Input */}
                                            <div className="rounded-[30px] border border-zinc-900 bg-zinc-950/40 overflow-hidden">
                                                <div className="flex items-center gap-4 border-b border-zinc-900 px-6 py-5">
                                                    <div className="w-12 h-12 rounded-2xl bg-zinc-900 border border-zinc-800 flex items-center justify-center">
                                                        <MessageSquare className="w-5 h-5 text-zinc-400" />
                                                    </div>

                                                    <div>
                                                        <h3 className="text-xl font-bold text-white">
                                                            Input Prompt
                                                        </h3>

                                                        <p className="text-zinc-455 text-sm mt-1">
                                                            Original request query
                                                        </p>
                                                    </div>
                                                </div>

                                                <div className="p-6">
                                                    <p className="text-zinc-350 leading-8 whitespace-pre-wrap">
                                                        {
                                                            item.input
                                                        }
                                                    </p>
                                                </div>
                                            </div>

                                            {/* Response */}
                                            <div className="rounded-[30px] border border-zinc-900 bg-zinc-950/40 overflow-hidden">
                                                <div className="flex items-center justify-between border-b border-zinc-900 px-6 py-5">
                                                    <div className="flex items-center gap-4">
                                                        <div className="w-12 h-12 rounded-2xl bg-zinc-900 border border-zinc-800 flex items-center justify-center">
                                                            <Zap className="w-5 h-5 text-white" />
                                                        </div>

                                                        <div>
                                                            <h3 className="text-xl font-bold text-white">
                                                                Output Response
                                                            </h3>

                                                            <p className="text-zinc-455 text-sm mt-1">
                                                                Generated analysis report
                                                            </p>
                                                        </div>
                                                    </div>

                                                    <div className="hidden lg:flex items-center gap-3 px-4 py-2 rounded-2xl border border-zinc-900 bg-zinc-900/10">
                                                        <div className="w-2.5 h-2.5 rounded-full bg-zinc-550" />

                                                        <span className="text-sm font-semibold text-zinc-400">
                                                            Generated
                                                        </span>
                                                    </div>
                                                </div>

                                                {/* Markdown Renderer */}
                                                <div className="p-8">
                                                    <div className="prose prose-invert max-w-none prose-pre:p-0 prose-pre:bg-transparent">

                                                        <ReactMarkdown
                                                            remarkPlugins={[
                                                                remarkGfm,
                                                            ]}
                                                            rehypePlugins={[
                                                                rehypeHighlight,
                                                            ]}
                                                            components={{
                                                                h1:
                                                                    ({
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

                                                                h2:
                                                                    ({
                                                                        children,
                                                                    }) => (
                                                                        <div className="mt-12 mb-6 flex items-center gap-4">
                                                                            <div className="w-12 h-12 rounded-2xl border border-zinc-900 bg-zinc-900/50 flex items-center justify-center">
                                                                                <ArrowUpRight className="w-5 h-5 text-zinc-400" />
                                                                            </div>

                                                                            <h2 className="text-3xl font-black text-white">
                                                                                {
                                                                                    children
                                                                                }
                                                                            </h2>
                                                                        </div>
                                                                    ),

                                                                h3:
                                                                    ({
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

                                                                strong:
                                                                    ({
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
                                                                item.response
                                                            }
                                                        </ReactMarkdown>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                    </motion.div>
                                )
                            )}
                        </div>
                    )}
                </div>
            </motion.div>
        </div>
    )
}