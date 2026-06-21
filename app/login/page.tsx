"use client"

import { motion } from "framer-motion"

import {
    ArrowRight,
    BrainCircuit,
    Sparkles,
    ShieldCheck,
    Stars,
} from "lucide-react"

import { supabase } from "@/lib/supabase"

export default function LoginPage() {
    async function loginWithGoogle() {
        await supabase.auth.signInWithOAuth({
            provider: "google",

            options: {
                redirectTo:
                    "http://localhost:3000/dashboard",
            },
        })
    }

    return (
        <div className="relative min-h-screen overflow-hidden bg-black text-white flex items-center justify-center px-6">
            {/* Background */}
            <div className="absolute inset-0 overflow-hidden">
                <div className="absolute top-0 left-0 w-[500px] h-[500px] bg-purple-500/20 blur-[140px] rounded-full" />

                <div className="absolute bottom-0 right-0 w-[500px] h-[500px] bg-cyan-500/20 blur-[140px] rounded-full" />

                <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(255,255,255,0.05),transparent_60%)]" />

                {/* Grid */}
                <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.03)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.03)_1px,transparent_1px)] bg-[size:80px_80px]" />
            </div>

            {/* Floating Orbs */}
            <motion.div
                animate={{
                    y: [0, -20, 0],
                }}
                transition={{
                    repeat: Infinity,
                    duration: 6,
                }}
                className="absolute top-24 left-20 w-20 h-20 rounded-full bg-purple-500/20 blur-2xl"
            />

            <motion.div
                animate={{
                    y: [0, 20, 0],
                }}
                transition={{
                    repeat: Infinity,
                    duration: 7,
                }}
                className="absolute bottom-24 right-20 w-32 h-32 rounded-full bg-cyan-500/20 blur-3xl"
            />

            {/* Card */}
            <motion.div
                initial={{
                    opacity: 0,
                    y: 30,
                    scale: 0.95,
                }}
                animate={{
                    opacity: 1,
                    y: 0,
                    scale: 1,
                }}
                transition={{
                    duration: 0.7,
                }}
                className="relative w-full max-w-md"
            >
                {/* Glow */}
                <div className="absolute inset-0 bg-gradient-to-r from-purple-500 to-cyan-500 rounded-[40px] blur-3xl opacity-20" />

                <div className="relative border border-white/10 bg-white/5 backdrop-blur-2xl rounded-[40px] p-10 shadow-2xl overflow-hidden">
                    {/* Tiny Glow */}
                    <div className="absolute top-0 right-0 w-40 h-40 bg-cyan-500/10 blur-[100px]" />

                    {/* Badge */}
                    <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-white/10 bg-white/5 mb-8 backdrop-blur-xl">
                        <Sparkles className="w-4 h-4 text-cyan-400" />

                        <span className="text-sm text-zinc-300">
                            AI-Powered Career Platform
                        </span>
                    </div>

                    {/* Logo */}
                    <div className="w-24 h-24 rounded-[28px] bg-gradient-to-br from-purple-500 via-fuchsia-500 to-cyan-500 flex items-center justify-center shadow-2xl mb-8">
                        <BrainCircuit className="w-12 h-12 text-white" />
                    </div>

                    {/* Heading */}
                    <h1 className="text-5xl font-black tracking-tight leading-none mb-5">
                        AI Career
                        <span className="block bg-gradient-to-r from-purple-400 via-cyan-400 to-white bg-clip-text text-transparent">
                            Copilot
                        </span>
                    </h1>

                    <p className="text-zinc-400 text-lg leading-8 mb-10">
                        Unlock AI-powered mentorship,
                        career intelligence, resume
                        analysis, mock interviews, and
                        personalized growth tracking.
                    </p>

                    {/* Features */}
                    <div className="space-y-4 mb-10">
                        <div className="flex items-center gap-4">
                            <div className="w-11 h-11 rounded-2xl bg-purple-500/10 border border-purple-500/20 flex items-center justify-center">
                                <Stars className="w-5 h-5 text-purple-400" />
                            </div>

                            <span className="text-zinc-300">
                                Personalized AI Career
                                Guidance
                            </span>
                        </div>

                        <div className="flex items-center gap-4">
                            <div className="w-11 h-11 rounded-2xl bg-cyan-500/10 border border-cyan-500/20 flex items-center justify-center">
                                <ShieldCheck className="w-5 h-5 text-cyan-400" />
                            </div>

                            <span className="text-zinc-300">
                                Secure Authentication &
                                Cloud Sync
                            </span>
                        </div>
                    </div>

                    {/* Login Button */}
                    <button
                        onClick={loginWithGoogle}
                        className="group relative w-full overflow-hidden rounded-2xl bg-white text-black py-4 font-bold text-lg transition-all duration-300 hover:scale-[1.02] active:scale-[0.99]"
                    >
                        <div className="absolute inset-0 bg-gradient-to-r from-white via-zinc-200 to-white opacity-0 group-hover:opacity-100 transition duration-500" />

                        <div className="relative flex items-center justify-center gap-3">
                            <svg
                                xmlns="http://www.w3.org/2000/svg"
                                viewBox="0 0 48 48"
                                className="w-6 h-6"
                            >
                                <path
                                    fill="#FFC107"
                                    d="M43.611 20.083H42V20H24v8h11.303C33.651 32.657 29.239 36 24 36c-6.627 0-12-5.373-12-12s5.373-12 12-12c3.059 0 5.842 1.154 7.961 3.039l5.657-5.657C34.046 6.053 29.27 4 24 4 12.955 4 4 12.955 4 24s8.955 20 20 20 20-8.955 20-20c0-1.341-.138-2.65-.389-3.917z"
                                />
                                <path
                                    fill="#FF3D00"
                                    d="M6.306 14.691l6.571 4.819C14.655 16.108 18.961 13 24 13c3.059 0 5.842 1.154 7.961 3.039l5.657-5.657C34.046 6.053 29.27 4 24 4 16.318 4 9.656 8.337 6.306 14.691z"
                                />
                                <path
                                    fill="#4CAF50"
                                    d="M24 44c5.166 0 9.86-1.977 13.409-5.192l-6.19-5.238C29.211 35.091 26.715 36 24 36c-5.218 0-9.617-3.317-11.283-7.946l-6.522 5.025C9.505 39.556 16.227 44 24 44z"
                                />
                                <path
                                    fill="#1976D2"
                                    d="M43.611 20.083H42V20H24v8h11.303a12.047 12.047 0 01-4.084 5.571h.003l6.19 5.238C36.971 39.205 44 34 44 24c0-1.341-.138-2.65-.389-3.917z"
                                />
                            </svg>

                            Continue with Google

                            <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition" />
                        </div>
                    </button>

                    {/* Footer */}
                    <p className="text-center text-zinc-500 text-sm mt-8 leading-7">
                        By continuing, you enter the next
                        generation AI-powered engineering
                        ecosystem.
                    </p>
                </div>
            </motion.div>
        </div>
    )
}