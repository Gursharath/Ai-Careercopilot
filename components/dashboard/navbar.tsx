"use client"

import { useRouter } from "next/navigation"

import { supabase } from "@/lib/supabase"

import {
    Bell,
    Search,
    Sparkles,
    ChevronDown,
    Command,
    Activity,
    BrainCircuit,
    Menu,
    LogOut,
    Cpu,
} from "lucide-react"

import { motion } from "framer-motion"

interface NavbarProps {
    onMenuClick?: () => void
}

export default function Navbar({
    onMenuClick,
}: NavbarProps) {
    const router = useRouter()

    async function logout() {
        await supabase.auth.signOut()

        router.push("/login")
    }

    return (
        <motion.div
            initial={{
                opacity: 0,
                y: -20,
            }}
            animate={{
                opacity: 1,
                y: 0,
            }}
            className="sticky top-0 z-[999] w-full"
        >
            {/* Background */}
            <div className="absolute inset-0 bg-[#070a13]/80 backdrop-blur-3xl border-b border-slate-900" />

            <div className="relative h-24 px-4 lg:px-8 flex items-center justify-between">

                {/* Left */}
                <div className="flex items-center gap-4">

                    {/* Mobile Menu */}
                    <button
                        onClick={onMenuClick}
                        className="lg:hidden w-12 h-12 rounded-2xl border border-slate-800 bg-slate-950/20 backdrop-blur-xl flex items-center justify-center text-slate-350 hover:bg-slate-900/20 transition-all duration-300"
                    >
                        <Menu className="w-5 h-5" />
                    </button>

                    {/* Title */}
                    <div>
                        <div className="flex items-center gap-3 mb-1">

                            <div className="relative hidden sm:flex">
                                <div className="relative w-10 h-10 rounded-2xl bg-indigo-950/30 border border-indigo-500/20 flex items-center justify-center shadow-2xl">
                                    <Cpu className="w-5 h-5 text-indigo-400" />
                                </div>
                            </div>

                            <div>
                                <h2 className="text-2xl lg:text-3xl font-black tracking-tight text-white">
                                    Dashboard
                                </h2>

                                <div className="flex items-center gap-2 mt-1">
                                    <div className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />

                                    <p className="text-slate-450 text-sm">
                                        Welcome back,
                                        Engineer 👋
                                    </p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Search */}
                <div className="hidden xl:flex flex-1 max-w-2xl mx-10">

                    <div className="relative w-full group">

                        <div className="relative flex items-center gap-4 h-16 px-6 rounded-3xl border border-slate-800 bg-slate-950/20 backdrop-blur-2xl hover:bg-slate-900/20 transition-all duration-300">

                            <Search className="w-5 h-5 text-slate-500" />

                            <input
                                placeholder="Search tools, interviews, resumes..."
                                className="flex-1 bg-transparent outline-none text-white placeholder:text-slate-500 text-[15px]"
                            />

                            <div className="flex items-center gap-2 px-3 py-2 rounded-xl border border-slate-800 bg-slate-900/40 text-slate-400 text-xs">
                                <Command className="w-3 h-3" />

                                K
                            </div>
                        </div>
                    </div>
                </div>

                {/* Right */}
                <div className="flex items-center gap-4">

                    {/* Copilot Status */}
                    <div className="hidden lg:flex items-center gap-3 px-5 py-3 rounded-2xl border border-emerald-500/20 bg-emerald-500/10 backdrop-blur-xl">

                        <Activity className="w-4 h-4 text-emerald-400" />

                        <span className="text-sm font-semibold text-emerald-300">
                            System Ready
                        </span>
                    </div>

                    {/* Insights */}
                    <button className="relative group overflow-hidden hidden md:flex items-center gap-3 px-5 py-3 rounded-2xl border border-slate-800 bg-slate-950/20 backdrop-blur-xl hover:bg-slate-900/20 transition-all duration-300">

                        <Sparkles className="relative w-5 h-5 text-indigo-400" />

                        <span className="relative text-sm font-semibold text-white">
                            Insights
                        </span>
                    </button>

                    {/* Notifications */}
                    <button className="relative group w-14 h-14 rounded-2xl border border-slate-800 bg-slate-950/20 backdrop-blur-xl flex items-center justify-center hover:bg-slate-900/20 transition-all duration-300">

                        <div className="absolute top-3 right-3 w-3 h-3 rounded-full bg-indigo-500 border-2 border-[#070a13] animate-pulse" />

                        <Bell className="relative w-5 h-5 text-white" />
                    </button>

                    {/* Logout */}
                    <button
                        onClick={logout}
                        className="group flex items-center gap-3 px-5 py-3 rounded-2xl border border-red-500/20 bg-red-500/10 hover:bg-red-500/20 transition-all duration-300"
                    >
                        <LogOut className="w-5 h-5 text-red-400" />

                        <span className="hidden md:block font-semibold text-red-300">
                            Logout
                        </span>
                    </button>

                    {/* Profile */}
                    <button className="group flex items-center gap-4 pl-2 pr-5 py-2 rounded-2xl border border-slate-800 bg-slate-950/20 backdrop-blur-xl hover:bg-slate-900/20 transition-all duration-300">

                        <div className="relative">
                            <div className="relative w-12 h-12 rounded-full bg-indigo-950/30 border border-indigo-500/20 flex items-center justify-center font-black text-white shadow-2xl">
                                G
                            </div>
                        </div>

                        <div className="hidden md:block text-left">
                            <p className="text-white font-semibold text-sm">
                                Gursharath
                            </p>

                            <p className="text-slate-400 text-xs mt-0.5">
                                Software Engineer
                            </p>
                        </div>

                        <ChevronDown className="w-4 h-4 text-slate-500 hidden md:block group-hover:text-white transition" />
                    </button>
                </div>
            </div>
        </motion.div>
    )
}