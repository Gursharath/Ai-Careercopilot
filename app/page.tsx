export default function HomePage() {
  const features = [
    {
      title: "AI Career Mentor",
      description:
        "Get personalized AI career guidance powered by Groq and real-time intelligent recommendations.",
    },
    {
      title: "Resume Analyzer",
      description:
        "Analyze resumes with AI, get ATS insights, missing skills, and hiring recommendations.",
    },
    {
      title: "GitHub Analyzer",
      description:
        "Evaluate repositories, coding consistency, tech stack strength, and portfolio quality.",
    },
    {
      title: "AI Career Roadmaps",
      description:
        "Generate personalized learning paths and skill-gap analysis for your dream role.",
    },
    {
      title: "ML Career Prediction",
      description:
        "Real machine learning models predict the best career roles based on skills and interests.",
    },
    {
      title: "AI Mock Interviews",
      description:
        "Practice technical interviews with AI-generated questions and intelligent evaluation.",
    },
  ]

  const stats = [
    {
      value: "10+",
      label: "AI Features",
    },
    {
      value: "ML",
      label: "Prediction Engine",
    },
    {
      value: "RAG",
      label: "Memory System",
    },
    {
      value: "2026",
      label: "Industry Ready",
    },
  ]

  const techStack = [
    "Next.js",
    "React",
    "TypeScript",
    "Supabase",
    "FastAPI",
    "Scikit-Learn",
    "Groq AI",
    "Tailwind CSS",
    "Vector Embeddings",
    "RAG Architecture",
  ]

  return (
    <div className="min-h-screen bg-black text-white overflow-hidden">
      {/* Background Glow */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-0 left-0 w-[500px] h-[500px] bg-purple-500/20 blur-[140px] rounded-full" />
        <div className="absolute bottom-0 right-0 w-[500px] h-[500px] bg-cyan-500/20 blur-[140px] rounded-full" />
      </div>

      {/* Navbar */}
      <nav className="relative z-10 flex items-center justify-between px-8 lg:px-20 py-8 border-b border-white/10 backdrop-blur-xl">
        <div>
          <h1 className="text-2xl font-black tracking-tight bg-gradient-to-r from-white to-zinc-400 bg-clip-text text-transparent">
            AI Career Copilot
          </h1>
        </div>

        <div className="flex items-center gap-4">
          <a
            href="/login"
            className="px-6 py-3 rounded-2xl bg-white text-black font-semibold hover:scale-105 transition"
          >
            Get Started
          </a>
        </div>
      </nav>

      {/* Hero */}
      <section className="relative z-10 px-8 lg:px-20 pt-24 pb-32">
        <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-20 items-center">
          <div>
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-white/10 bg-white/5 mb-8 backdrop-blur-xl">
              <div className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />

              <span className="text-sm text-zinc-300">
                AI + ML Powered Career Intelligence Platform
              </span>
            </div>

            <h1 className="text-6xl lg:text-8xl font-black leading-none tracking-tight mb-8">
              Build Your
              <span className="block bg-gradient-to-r from-purple-400 via-cyan-400 to-white bg-clip-text text-transparent">
                AI Career
              </span>
              Future.
            </h1>

            <p className="text-zinc-400 text-xl leading-9 max-w-2xl mb-10">
              An advanced AI-powered platform that helps students
              become industry-ready engineers using intelligent
              career guidance, machine learning predictions,
              personalized roadmaps, AI mock interviews, and
              vector-memory powered mentorship.
            </p>

            <div className="flex flex-wrap gap-5">
              <a
                href="/login"
                className="px-8 py-4 rounded-2xl bg-white text-black font-bold text-lg hover:scale-105 transition"
              >
                Launch Platform
              </a>

              <a
                href="#features"
                className="px-8 py-4 rounded-2xl border border-white/10 bg-white/5 backdrop-blur-xl text-white font-semibold hover:bg-white/10 transition"
              >
                Explore Features
              </a>
            </div>
          </div>

          {/* Hero Card */}
          <div className="relative">
            <div className="absolute inset-0 bg-gradient-to-r from-purple-500 to-cyan-500 rounded-[40px] blur-3xl opacity-20" />

            <div className="relative bg-white/5 border border-white/10 backdrop-blur-2xl rounded-[40px] p-8 shadow-2xl">
              <div className="flex items-center justify-between mb-10">
                <div>
                  <p className="text-zinc-400 text-sm mb-2">
                    Career Readiness Score
                  </p>

                  <h2 className="text-7xl font-black">
                    92%
                  </h2>
                </div>

                <div className="w-20 h-20 rounded-3xl bg-gradient-to-br from-purple-500 to-cyan-500 flex items-center justify-center text-3xl">
                  🚀
                </div>
              </div>

              <div className="space-y-6">
                <div className="bg-black/30 rounded-3xl p-5 border border-white/5">
                  <div className="flex items-center justify-between mb-3">
                    <span className="text-zinc-300">
                      AI Engineer
                    </span>

                    <span className="font-bold">
                      91%
                    </span>
                  </div>

                  <div className="w-full h-3 rounded-full bg-zinc-800 overflow-hidden">
                    <div className="h-full w-[91%] bg-gradient-to-r from-purple-500 to-cyan-400 rounded-full" />
                  </div>
                </div>

                <div className="bg-black/30 rounded-3xl p-5 border border-white/5">
                  <div className="flex items-center justify-between mb-3">
                    <span className="text-zinc-300">
                      Frontend Engineer
                    </span>

                    <span className="font-bold">
                      82%
                    </span>
                  </div>

                  <div className="w-full h-3 rounded-full bg-zinc-800 overflow-hidden">
                    <div className="h-full w-[82%] bg-gradient-to-r from-cyan-500 to-blue-400 rounded-full" />
                  </div>
                </div>

                <div className="bg-black/30 rounded-3xl p-5 border border-white/5">
                  <div className="flex items-center justify-between mb-3">
                    <span className="text-zinc-300">
                      ML Engineer
                    </span>

                    <span className="font-bold">
                      78%
                    </span>
                  </div>

                  <div className="w-full h-3 rounded-full bg-zinc-800 overflow-hidden">
                    <div className="h-full w-[78%] bg-gradient-to-r from-pink-500 to-purple-400 rounded-full" />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="relative z-10 px-8 lg:px-20 pb-24">
        <div className="max-w-7xl mx-auto grid grid-cols-2 lg:grid-cols-4 gap-6">
          {stats.map((stat) => (
            <div
              key={stat.label}
              className="bg-white/5 border border-white/10 backdrop-blur-xl rounded-3xl p-8 text-center"
            >
              <h3 className="text-5xl font-black mb-3 bg-gradient-to-r from-white to-zinc-400 bg-clip-text text-transparent">
                {stat.value}
              </h3>

              <p className="text-zinc-400 text-lg">
                {stat.label}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Features */}
      <section
        id="features"
        className="relative z-10 px-8 lg:px-20 py-24"
      >
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-20">
            <p className="text-purple-400 font-semibold text-lg mb-4">
              POWERFUL FEATURES
            </p>

            <h2 className="text-5xl lg:text-7xl font-black mb-8 leading-tight">
              Everything You Need
              <span className="block bg-gradient-to-r from-cyan-400 to-purple-400 bg-clip-text text-transparent">
                To Get Hired.
              </span>
            </h2>

            <p className="text-zinc-400 text-xl max-w-3xl mx-auto leading-9">
              A complete AI-powered ecosystem designed to help
              students become industry-ready engineers in 2026.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {features.map((feature) => (
              <div
                key={feature.title}
                className="group bg-white/5 border border-white/10 backdrop-blur-xl rounded-[32px] p-8 hover:bg-white/10 transition duration-300 hover:-translate-y-2"
              >
                <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-purple-500 to-cyan-500 flex items-center justify-center text-3xl mb-8 group-hover:scale-110 transition">
                  ✨
                </div>

                <h3 className="text-2xl font-bold mb-5">
                  {feature.title}
                </h3>

                <p className="text-zinc-400 leading-8 text-lg">
                  {feature.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Architecture */}
      <section className="relative z-10 px-8 lg:px-20 py-24">
        <div className="max-w-7xl mx-auto">
          <div className="bg-white/5 border border-white/10 rounded-[40px] p-10 lg:p-16 backdrop-blur-xl">
            <div className="grid lg:grid-cols-2 gap-16 items-center">
              <div>
                <p className="text-cyan-400 font-semibold text-lg mb-4">
                  ADVANCED AI ARCHITECTURE
                </p>

                <h2 className="text-5xl font-black mb-8 leading-tight">
                  Built Like A
                  <span className="block bg-gradient-to-r from-purple-400 to-cyan-400 bg-clip-text text-transparent">
                    Real AI Startup.
                  </span>
                </h2>

                <div className="space-y-5 text-zinc-300 text-lg leading-8">
                  <p>
                    ✅ Next.js Full Stack Frontend
                  </p>

                  <p>
                    ✅ Supabase Authentication + Database
                  </p>

                  <p>
                    ✅ Python FastAPI ML Microservice
                  </p>

                  <p>
                    ✅ Real ML Models + Prediction Engine
                  </p>

                  <p>
                    ✅ RAG + Vector Memory System
                  </p>

                  <p>
                    ✅ Groq AI Integration
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                {techStack.map((tech) => (
                  <div
                    key={tech}
                    className="bg-black/30 border border-white/5 rounded-2xl px-5 py-4 text-center font-semibold text-zinc-200"
                  >
                    {tech}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="relative z-10 px-8 lg:px-20 py-32">
        <div className="max-w-5xl mx-auto text-center">
          <div className="bg-gradient-to-r from-purple-500/20 to-cyan-500/20 border border-white/10 rounded-[40px] p-12 lg:p-20 backdrop-blur-2xl">
            <h2 className="text-5xl lg:text-7xl font-black mb-8 leading-tight">
              Ready To Build
              <span className="block bg-gradient-to-r from-white to-zinc-400 bg-clip-text text-transparent">
                Your Future?
              </span>
            </h2>

            <p className="text-zinc-300 text-xl leading-9 max-w-3xl mx-auto mb-12">
              Start using AI-powered career intelligence,
              machine learning predictions, mock interviews,
              and personalized mentorship to accelerate your
              software engineering journey.
            </p>

            <a
              href="/login"
              className="inline-flex items-center gap-3 px-10 py-5 rounded-2xl bg-white text-black text-xl font-black hover:scale-105 transition"
            >
              Launch AI Career Copilot
              <span>→</span>
            </a>
          </div>
        </div>
      </section>
    </div>
  )
}
