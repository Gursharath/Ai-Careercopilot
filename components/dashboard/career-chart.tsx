"use client"

import { motion } from "framer-motion"

import {
    ResponsiveContainer,
    LineChart,
    Line,
    XAxis,
    YAxis,
    Tooltip,
    CartesianGrid,
    Area,
    AreaChart,
} from "recharts"

import {
    TrendingUp,
    Sparkles,
    ArrowUpRight,
} from "lucide-react"

const data = [
    {
        month: "Jan",
        score: 45,
    },

    {
        month: "Feb",
        score: 52,
    },

    {
        month: "Mar",
        score: 60,
    },

    {
        month: "Apr",
        score: 68,
    },

    {
        month: "May",
        score: 76,
    },

    {
        month: "Jun",
        score: 84,
    },
]

export default function CareerChart() {
    return (
        <motion.div
            initial={{
                opacity: 0,
                y: 20,
            }}
            animate={{
                opacity: 1,
                y: 0,
            }}
            transition={{
                duration: 0.5,
            }}
            className="relative overflow-hidden rounded-[36px] border border-white/10 bg-white/5 backdrop-blur-2xl p-8"
        >
            {/* Background Glow */}
            <div className="absolute top-0 right-0 w-[300px] h-[300px] bg-emerald-500/10 blur-[120px]" />

            <div className="absolute bottom-0 left-0 w-[250px] h-[250px] bg-indigo-500/10 blur-[120px]" />

            {/* Header */}
            <div className="relative z-10 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6 mb-10">
                <div>
                    <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-white/10 bg-white/5 backdrop-blur-xl mb-5">
                        <Sparkles className="w-4 h-4 text-indigo-400" />

                        <span className="text-xs text-zinc-300">
                            Career Analytics
                        </span>
                    </div>

                    <h2 className="text-4xl font-black tracking-tight text-white">
                        Career Growth
                    </h2>

                    <p className="text-zinc-400 mt-3 text-lg">
                        Skill progression and
                        hiring readiness tracking.
                    </p>
                </div>

                {/* Growth Card */}
                <div className="relative overflow-hidden rounded-3xl border border-emerald-500/20 bg-emerald-500/10 px-6 py-5 min-w-[220px]">
                    <div className="absolute inset-0 bg-gradient-to-r from-emerald-500/10 to-indigo-500/10" />

                    <div className="relative z-10 flex items-center justify-between">
                        <div>
                            <p className="text-zinc-300 text-sm mb-2">
                                Growth Rate
                            </p>

                            <h3 className="text-4xl font-black text-white">
                                +39%
                            </h3>
                        </div>

                        <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-emerald-500 to-indigo-500 flex items-center justify-center shadow-2xl">
                            <TrendingUp className="w-7 h-7 text-white" />
                        </div>
                    </div>
                </div>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-5 mb-10">
                <div className="rounded-3xl border border-white/10 bg-black/20 p-5">
                    <p className="text-zinc-400 text-sm mb-2">
                        Current Score
                    </p>

                    <h3 className="text-4xl font-black text-white">
                        84%
                    </h3>
                </div>

                <div className="rounded-3xl border border-white/10 bg-black/20 p-5">
                    <p className="text-zinc-400 text-sm mb-2">
                        Industry Rank
                    </p>

                    <h3 className="text-4xl font-black text-white">
                        Top 12%
                    </h3>
                </div>

                <div className="rounded-3xl border border-white/10 bg-black/20 p-5">
                    <p className="text-zinc-400 text-sm mb-2">
                        Profile Confidence
                    </p>

                    <h3 className="text-4xl font-black text-white">
                        91%
                    </h3>
                </div>

                <div className="rounded-3xl border border-white/10 bg-black/20 p-5">
                    <p className="text-zinc-400 text-sm mb-2">
                        Skill Velocity
                    </p>

                    <h3 className="text-4xl font-black text-white">
                        Fast
                    </h3>
                </div>
            </div>

            {/* Chart */}
            <div className="relative z-10 h-[380px] rounded-[32px] border border-white/10 bg-black/20 p-6 overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-b from-indigo-500/[0.03] to-emerald-500/[0.03]" />

                <ResponsiveContainer
                    width="100%"
                    height="100%"
                >
                    <AreaChart data={data}>
                        <defs>
                            <linearGradient
                                id="careerGradient"
                                x1="0"
                                y1="0"
                                x2="0"
                                y2="1"
                            >
                                <stop
                                    offset="0%"
                                    stopColor="#6366f1"
                                    stopOpacity={0.6}
                                />

                                <stop
                                    offset="100%"
                                    stopColor="#10b981"
                                    stopOpacity={0}
                                />
                            </linearGradient>
                        </defs>

                        <CartesianGrid
                            strokeDasharray="3 3"
                            stroke="rgba(255,255,255,0.06)"
                            vertical={false}
                        />

                        <XAxis
                            dataKey="month"
                            stroke="#71717a"
                            tickLine={false}
                            axisLine={false}
                            tick={{
                                fontSize: 14,
                            }}
                        />

                        <YAxis
                            stroke="#71717a"
                            tickLine={false}
                            axisLine={false}
                            tick={{
                                fontSize: 14,
                            }}
                        />

                        <Tooltip
                            cursor={{
                                stroke:
                                    "rgba(255,255,255,0.15)",
                                strokeWidth: 1,
                            }}
                            contentStyle={{
                                background:
                                    "rgba(10,10,10,0.9)",
                                border:
                                    "1px solid rgba(255,255,255,0.1)",
                                borderRadius: 20,
                                color: "white",
                                backdropFilter:
                                    "blur(12px)",
                            }}
                        />

                        <Area
                            type="monotone"
                            dataKey="score"
                            stroke="transparent"
                            fill="url(#careerGradient)"
                        />

                        <Line
                            type="monotone"
                            dataKey="score"
                            stroke="url(#lineGradient)"
                            strokeWidth={4}
                            dot={{
                                r: 6,
                                fill: "#10b981",
                                strokeWidth: 3,
                                stroke: "#0a0a0a",
                            }}
                            activeDot={{
                                r: 8,
                                fill: "#6366f1",
                                stroke: "#fff",
                                strokeWidth: 2,
                            }}
                        />

                        <defs>
                            <linearGradient
                                id="lineGradient"
                                x1="0"
                                y1="0"
                                x2="1"
                                y2="0"
                            >
                                <stop
                                    offset="0%"
                                    stopColor="#6366f1"
                                />

                                <stop
                                    offset="100%"
                                    stopColor="#10b981"
                                />
                            </linearGradient>
                        </defs>
                    </AreaChart>
                </ResponsiveContainer>
            </div>

            {/* Footer */}
            <div className="relative z-10 mt-8 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-5">
                <p className="text-zinc-400 leading-8 max-w-2xl">
                    Your career progression trajectory is
                    significantly above average for
                    software engineering candidates.
                </p>

                <button className="group flex items-center gap-3 px-6 py-4 rounded-2xl border border-white/10 bg-white/5 hover:bg-white/10 transition-all duration-300">
                    <span className="font-semibold">
                        View Full Analytics
                    </span>

                    <ArrowUpRight className="w-5 h-5 group-hover:-translate-y-1 group-hover:translate-x-1 transition" />
                </button>
            </div>
        </motion.div>
    )
}