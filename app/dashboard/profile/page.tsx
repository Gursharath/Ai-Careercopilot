"use client"

import { useState, useEffect } from "react"
import { motion } from "framer-motion"
import {
    User,
    Sparkles,
    Loader2,
    Save,
    GitBranch,
    FileText,
    Zap,
    Rocket,
    CheckCircle2,
    AlertCircle,
    Database,
} from "lucide-react"

import { supabase } from "@/lib/supabase"

export default function ProfilePage() {
    const [email, setEmail] = useState("")
    const [github, setGithub] = useState("")
    const [resume, setResume] = useState("")
    const [skills, setSkills] = useState("")
    const [interests, setInterests] = useState("")
    
    const [loading, setLoading] = useState(true)
    const [saving, setSaving] = useState(false)
    const [successMessage, setSuccessMessage] = useState("")
    const [errorMessage, setErrorMessage] = useState("")
    const [dbWarning, setDbWarning] = useState(false)

    useEffect(() => {
        loadProfile()
    }, [])

    async function loadProfile() {
        setLoading(true)
        setErrorMessage("")
        setDbWarning(false)

        try {
            const { data: { user }, error: authError } = await supabase.auth.getUser()
            if (authError || !user || !user.email) {
                setErrorMessage("Authentication session expired. Please log in again.")
                setLoading(false)
                return
            }
            setEmail(user.email)

            // Try to load from user_profiles table
            const { data, error } = await supabase
                .from("user_profiles")
                .select("*")
                .eq("user_email", user.email)
                .maybeSingle()

            if (error) {
                // Check if error is due to missing table/migration
                if (error.code === "P0001" || error.message.includes("relation") || error.message.includes("does not exist")) {
                    setDbWarning(true)
                } else {
                    throw error
                }
            }

            if (data) {
                setGithub(data.github_username || "")
                setResume(data.resume_text || "")
                setSkills(data.skills || "")
                setInterests(data.interests || "")
            } else {
                // If profile is empty, try to populate from ai_history fallback as a baseline helper
                const { data: history } = await supabase
                    .from("ai_history")
                    .select("*")
                    .eq("user_email", user.email)
                    .order("created_at", { ascending: false })

                if (history && history.length > 0) {
                    const githubEntry = history.find(h => h.feature === "GitHub Analyzer")
                    if (githubEntry) setGithub(githubEntry.input || "")

                    const resumeEntry = history.find(h => h.feature === "Resume Analyzer")
                    if (resumeEntry) setResume(resumeEntry.input || "")

                    const careerEntry = history.find(h => h.feature === "Career Recommendation")
                    if (careerEntry) {
                        try {
                            const parsed = JSON.parse(careerEntry.input)
                            setSkills(parsed.skills || "")
                            setInterests(parsed.interests || "")
                        } catch {
                            setSkills(careerEntry.input || "")
                        }
                    }
                }
            }
        } catch (err: any) {
            console.error("Failed to load profile:", err)
            setErrorMessage(err.message || "Failed to load profile details from Supabase database.")
        } finally {
            setLoading(false)
        }
    }

    async function saveProfile() {
        if (!email) return

        setSaving(true)
        setSuccessMessage("")
        setErrorMessage("")

        try {
            const profileData = {
                user_email: email,
                github_username: github.trim() || null,
                resume_text: resume.trim() || null,
                skills: skills.trim() || null,
                interests: interests.trim() || null,
            }

            const { error } = await supabase
                .from("user_profiles")
                .upsert(profileData, { onConflict: "user_email" })

            if (error) {
                if (error.message.includes("relation") || error.message.includes("does not exist")) {
                    setDbWarning(true)
                    throw new Error("The database table 'user_profiles' does not exist. Please apply the migration.sql script first.")
                }
                throw error
            }

            setSuccessMessage("Your profile configurations have been updated successfully in Supabase.")
            setTimeout(() => setSuccessMessage(""), 4000)
        } catch (err: any) {
            console.error("Save profile error:", err)
            setErrorMessage(err.message || "Failed to save profile changes.")
        } finally {
            setSaving(false)
        }
    }

    if (loading) {
        return (
            <div className="flex flex-col items-center justify-center min-h-[60vh] text-white">
                <Loader2 className="w-12 h-12 animate-spin text-zinc-400 mb-6" />
                <h3 className="text-xl font-bold">Synchronizing profile configurations...</h3>
            </div>
        )
    }

    return (
        <div className="relative max-w-6xl mx-auto w-full text-white min-h-screen">
            {/* Hero Section */}
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="relative z-10 mb-12"
            >
                <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-zinc-900 bg-zinc-900/10 mb-8">
                    <User className="w-4 h-4 text-zinc-400" />
                    <span className="text-sm text-zinc-300">Profile Configuration</span>
                </div>

                <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-8">
                    <div>
                        <h1 className="text-6xl lg:text-7xl font-black leading-none tracking-tight mb-6">
                            Profile
                            <span className="block text-zinc-400">
                                Settings
                            </span>
                        </h1>
                        <p className="text-zinc-400 text-xl leading-9 max-w-3xl">
                            Link your technical attributes, CV texts, and repository coordinates. These settings serve as context for the platform evaluation features.
                        </p>
                    </div>
                </div>
            </motion.div>

            {/* Status Messages */}
            {dbWarning && (
                <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="relative z-10 rounded-3xl border border-yellow-500/20 bg-yellow-500/10 p-6 flex items-start gap-4 mb-8"
                >
                    <Database className="w-8 h-8 text-yellow-400 shrink-0 mt-1" />
                    <div>
                        <h4 className="font-bold text-yellow-400">Database Setup Required</h4>
                        <p className="text-yellow-300/80 text-sm mt-1 leading-6">
                            The `user_profiles` table was not found in your Supabase project. 
                            Please execute the SQL command in **[migration.sql](file:///c:/Users/gvgur/OneDrive/Desktop/ai-career-copilot/migration.sql)** 
                            inside the Supabase SQL editor to create the table and enable active storage.
                        </p>
                    </div>
                </motion.div>
            )}

            {errorMessage && (
                <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="relative z-10 rounded-3xl border border-red-500/20 bg-red-500/10 p-6 flex items-center gap-4 mb-8"
                >
                    <AlertCircle className="w-6 h-6 text-red-400 shrink-0" />
                    <p className="text-red-300 text-sm">{errorMessage}</p>
                </motion.div>
            )}

            {successMessage && (
                <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="relative z-10 rounded-3xl border border-emerald-500/20 bg-emerald-500/10 p-6 flex items-center gap-4 mb-8"
                >
                    <CheckCircle2 className="w-6 h-6 text-emerald-400 shrink-0" />
                    <p className="text-emerald-300 text-sm">{successMessage}</p>
                </motion.div>
            )}

            {/* Profile Forms */}
            <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 }}
                className="relative overflow-hidden rounded-[40px] border border-zinc-900 bg-zinc-950 p-8 lg:p-12 mb-24"
            >
                <div className="space-y-10">
                    
                    {/* User Metadata */}
                    <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6 pb-8 border-b border-zinc-900">
                        <div className="flex items-center gap-5">
                            <div className="relative w-16 h-16 rounded-2xl bg-zinc-900 border border-zinc-800 flex items-center justify-center">
                                <User className="w-8 h-8 text-white" />
                            </div>
                            <div>
                                <h3 className="text-2xl font-black">Logged in Account</h3>
                                <p className="text-zinc-400 text-sm mt-1">{email}</p>
                            </div>
                        </div>

                        <button
                            onClick={saveProfile}
                            disabled={saving}
                            className="group relative overflow-hidden px-8 py-4 rounded-2xl bg-white text-black font-black text-lg transition hover:bg-zinc-200 disabled:opacity-50 flex items-center gap-3 shrink-0"
                        >
                            {saving ? (
                                <>
                                    <Loader2 className="w-5 h-5 animate-spin" />
                                    Saving...
                                </>
                            ) : (
                                <>
                                    <Save className="w-5 h-5" />
                                    Save Profile
                                </>
                            )}
                        </button>
                    </div>

                    <div className="grid md:grid-cols-2 gap-8">
                        
                        {/* Left Column Fields */}
                        <div className="space-y-8">
                            
                            {/* GitHub Handle */}
                            <div className="rounded-[28px] border border-zinc-900 bg-zinc-900/10 p-6">
                                <div className="flex items-center gap-4 mb-4">
                                    <div className="w-11 h-11 rounded-xl bg-zinc-900 border border-zinc-800 flex items-center justify-center">
                                        <GitBranch className="w-5 h-5 text-white" />
                                    </div>
                                    <div>
                                        <h4 className="font-bold text-lg">GitHub Username</h4>
                                        <p className="text-zinc-500 text-xs mt-0.5">Linked coordinate for repo analytics</p>
                                    </div>
                                </div>
                                <input
                                    value={github}
                                    onChange={(e) => setGithub(e.target.value)}
                                    placeholder="e.g. torvalds"
                                    className="w-full rounded-2xl border border-zinc-900 bg-zinc-950 p-5 text-white placeholder:text-zinc-650 outline-none focus:border-zinc-700 transition"
                                />
                            </div>

                            {/* Core Skills */}
                            <div className="rounded-[28px] border border-zinc-900 bg-zinc-900/10 p-6">
                                <div className="flex items-center gap-4 mb-4">
                                    <div className="w-11 h-11 rounded-xl bg-zinc-900 border border-zinc-800 flex items-center justify-center">
                                        <Zap className="w-5 h-5 text-white" />
                                    </div>
                                    <div>
                                        <h4 className="font-bold text-lg">Technical Skills</h4>
                                        <p className="text-zinc-500 text-xs mt-0.5">Separate with commas</p>
                                    </div>
                                </div>
                                <textarea
                                    value={skills}
                                    onChange={(e) => setSkills(e.target.value)}
                                    placeholder="React, Next.js, Python, PyTorch, SQL..."
                                    className="w-full h-36 rounded-2xl border border-zinc-900 bg-zinc-950 p-5 text-white placeholder:text-zinc-650 outline-none focus:border-zinc-700 transition resize-none leading-8 text-[15px]"
                                />
                            </div>

                            {/* Interests */}
                            <div className="rounded-[28px] border border-zinc-900 bg-zinc-900/10 p-6">
                                <div className="flex items-center gap-4 mb-4">
                                    <div className="w-11 h-11 rounded-xl bg-zinc-900 border border-zinc-800 flex items-center justify-center">
                                        <Rocket className="w-5 h-5 text-white" />
                                    </div>
                                    <div>
                                        <h4 className="font-bold text-lg">Career Interests</h4>
                                        <p className="text-zinc-500 text-xs mt-0.5">Topics you are passionate about</p>
                                    </div>
                                </div>
                                <textarea
                                    value={interests}
                                    onChange={(e) => setInterests(e.target.value)}
                                    placeholder="AI systems, backend engineering, cloud automation, high scale systems..."
                                    className="w-full h-36 rounded-2xl border border-zinc-900 bg-zinc-950 p-5 text-white placeholder:text-zinc-650 outline-none focus:border-zinc-700 transition resize-none leading-8 text-[15px]"
                                />
                            </div>

                        </div>

                        {/* Right Column: Resume Area */}
                        <div className="rounded-[32px] border border-zinc-900 bg-zinc-900/10 p-8 flex flex-col">
                            <div className="flex items-center gap-4 mb-6">
                                <div className="w-12 h-12 rounded-2xl bg-zinc-900 border border-zinc-800 flex items-center justify-center">
                                    <FileText className="w-6 h-6 text-white" />
                                </div>
                                <div>
                                    <h4 className="font-bold text-xl">Resume Text Blueprint</h4>
                                    <p className="text-zinc-500 text-xs mt-0.5">Paste the full text extraction of your CV</p>
                                </div>
                            </div>
                            
                            <textarea
                                value={resume}
                                onChange={(e) => setResume(e.target.value)}
                                placeholder="Paste resume contents here..."
                                className="flex-1 min-h-[400px] w-full rounded-2xl border border-zinc-900 bg-zinc-950 p-5 text-white placeholder:text-zinc-650 outline-none focus:border-zinc-700 transition resize-none leading-8 text-sm"
                            />
                        </div>

                    </div>

                </div>
            </motion.div>
        </div>
    )
}
