"use client"

import Link from "next/link"
import { motion } from "framer-motion"
import { usePathname } from "next/navigation"
import {
    LayoutDashboard,
    User,
    Brain,
    Briefcase,
    FileText,
    GitBranch,
    FolderGit2,
    Sparkles,
    History,
    MessageSquare,
    Code2,
    TrendingUp,
    Bot,
    Video,
    ChevronRight,
    Cpu,
    Compass,
    Activity,
} from "lucide-react"

const links = [
    {
        name: "Dashboard",
        href: "/dashboard",
        icon: LayoutDashboard,
    },
    {
        name: "Career Copilot",
        href: "/dashboard/copilot",
        icon: Compass,
    },
    {
        name: "Roadmap Generator",
        href: "/dashboard/roadmap",
        icon: Briefcase,
    },
    {
        name: "Mock Interview",
        href: "/dashboard/interview",
        icon: MessageSquare,
    },
    {
        name: "Virtual Interview",
        href: "/dashboard/avatar-interview",
        icon: Video,
    },
    {
        name: "Live Coding",
        href: "/dashboard/live-coding",
        icon: Code2,
    },
    {
        name: "Resume Analyzer",
        href: "/dashboard/resume",
        icon: FileText,
    },
    {
        name: "GitHub Portfolio",
        href: "/dashboard/github",
        icon: GitBranch,
    },
    {
        name: "Project Advisor",
        href: "/dashboard/projects",
        icon: FolderGit2,
    },
    {
        name: "Market Trends",
        href: "/dashboard/job-trends",
        icon: TrendingUp,
    },
    {
        name: "Technical Mentor",
        href: "/dashboard/mentor",
        icon: Brain,
    },
    {
        name: "Career Insights",
        href: "/dashboard/career",
        icon: Activity,
    },
    {
        name: "Copilots & Agents",
        href: "/dashboard/agents",
        icon: Bot,
    },
    {
        name: "History & Progress",
        href: "/dashboard/history",
        icon: History,
    },
    {
        name: "Profile",
        href: "/dashboard/profile",
        icon: User,
    },
]

export default function Sidebar() {
    const pathname = usePathname()

    return (
        <aside className="relative w-80 h-screen sticky top-0 flex flex-col border-r border-zinc-900 bg-zinc-950 text-white shrink-0">
            <div className="flex flex-col h-full p-6">
                {/* Logo */}
                <motion.div
                    initial={{
                        opacity: 0,
                        y: -10,
                    }}
                    animate={{
                        opacity: 1,
                        y: 0,
                    }}
                    transition={{
                        duration: 0.4,
                    }}
                    className="mb-8"
                >
                    <div className="flex items-center gap-4">
                        <div className="relative w-12 h-12 rounded-2xl bg-indigo-950/30 border border-indigo-500/20 flex items-center justify-center shadow-md">
                            <Cpu className="w-6 h-6 text-indigo-400" />
                        </div>

                        <div>
                            <h1 className="text-xl font-black tracking-tight text-white">
                                Career
                            </h1>
                            <p className="text-slate-400 text-sm font-semibold">
                                Copilot Suite
                            </p>
                        </div>
                    </div>
                </motion.div>

                {/* Status Badge */}
                <div className="relative rounded-2xl border border-slate-900 bg-slate-900/30 p-4 mb-6">
                    <div className="relative z-10">
                        <div className="inline-flex items-center gap-2 px-2.5 py-1 rounded-full border border-slate-800 bg-slate-900 text-xs text-slate-450 mb-2">
                            <Activity className="w-3.5 h-3.5 text-emerald-400" />
                            <span>Professional</span>
                        </div>

                        <h2 className="text-sm font-bold text-slate-200">
                            Career Intelligence
                        </h2>
                        <p className="text-slate-500 text-xs mt-1 leading-relaxed">
                            Personalized career roadmap planning, resume diagnostics, and mock interviews.
                        </p>
                    </div>
                </div>

                {/* Navigation */}
                <div className="flex-1 overflow-y-auto pr-1 custom-scrollbar space-y-1">
                    {links.map((link, index) => {
                        const Icon = link.icon
                        const isActive = pathname === link.href

                        return (
                            <motion.div
                                key={link.name}
                                initial={{
                                    opacity: 0,
                                    x: -10,
                                }}
                                animate={{
                                    opacity: 1,
                                    x: 0,
                                }}
                                transition={{
                                    delay: index * 0.02,
                                }}
                            >
                                <Link
                                    href={link.href}
                                    className={`group flex items-center justify-between rounded-xl px-4 py-3 transition-all duration-200 border ${
                                        isActive
                                            ? "border-indigo-500/20 bg-indigo-950/30 text-indigo-400 font-semibold"
                                            : "border-transparent text-slate-400 hover:text-slate-200 hover:bg-slate-900/40"
                                    }`}
                                >
                                    <div className="flex items-center gap-3.5">
                                        <div className={`w-9 h-9 rounded-lg flex items-center justify-center border transition-colors ${
                                            isActive
                                                ? "bg-indigo-950/60 border-indigo-500/30 text-indigo-400"
                                                : "bg-slate-900/40 border-slate-800/60 text-slate-500 group-hover:text-slate-300"
                                        }`}>
                                            <Icon className="w-4.5 h-4.5" />
                                        </div>

                                        <span className="text-sm font-medium">
                                            {link.name}
                                        </span>
                                    </div>

                                    <ChevronRight className={`w-4 h-4 transition-transform ${
                                        isActive
                                            ? "text-indigo-400 translate-x-0.5"
                                            : "text-slate-600 group-hover:text-slate-400 group-hover:translate-x-0.5"
                                    }`} />
                                </Link>
                            </motion.div>
                        )
                    })}
                </div>

                {/* Bottom Upgrade Card */}
                <motion.div
                    initial={{
                        opacity: 0,
                        y: 10,
                    }}
                    animate={{
                        opacity: 1,
                        y: 0,
                    }}
                    transition={{
                        delay: 0.3,
                    }}
                    className="relative overflow-hidden mt-6 rounded-2xl border border-indigo-950/50 bg-indigo-950/10 p-5 shrink-0"
                >
                    <div className="relative z-10">
                        <h3 className="text-sm font-bold text-slate-200 mb-1">
                            Premium Mode
                        </h3>

                        <p className="text-xs text-slate-500 leading-relaxed mb-4">
                            Unlock expert feedback loops and job application insights.
                        </p>

                        <button className="w-full py-2.5 rounded-xl bg-indigo-600 text-white text-xs font-bold hover:bg-indigo-500 transition-colors">
                            Upgrade to Pro
                        </button>
                    </div>
                </motion.div>
            </div>
        </aside>
    )
}