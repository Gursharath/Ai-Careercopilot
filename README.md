<div align="center">

# 🚀 AI Career Copilot

**An autonomous, multi-agent career intelligence platform**

Personalized career strategy, resume analysis, mock interviews, and skill-gap roadmaps — powered by a multi-agent LLM orchestration layer.

[![Next.js](https://img.shields.io/badge/Next.js-000000?style=flat&logo=next.js&logoColor=white)](https://nextjs.org/)
[![FastAPI](https://img.shields.io/badge/FastAPI-009688?style=flat&logo=fastapi&logoColor=white)](https://fastapi.tiangolo.com/)
[![Supabase](https://img.shields.io/badge/Supabase-3ECF8E?style=flat&logo=supabase&logoColor=white)](https://supabase.com/)
[![Groq](https://img.shields.io/badge/Groq-Llama%203.3%2070B-F55036?style=flat)](https://groq.com/)
[![Python](https://img.shields.io/badge/Python-3.10+-3776AB?style=flat&logo=python&logoColor=white)](https://www.python.org/)
[![License](https://img.shields.io/badge/license-MIT-blue.svg)](#license)

[Features](#-features) • [Architecture](#-architecture) • [Tech Stack](#-tech-stack) • [Getting Started](#-getting-started) • [Database](#-database-schema) • [ML Service](#-ml-microservice)

</div>

---

## ✨ Overview

**AI Career Copilot** is a full-stack platform that combines a multi-agent orchestration system, a lightweight ML microservice, and real-time streaming UI to deliver personalized, data-driven career guidance — from resume audits to mock technical interviews to month-by-month upskilling roadmaps.

At its core is the **Autonomous Copilot**: a planner agent breaks a user's goal into tasks, a fleet of tool handlers executes them in parallel (resume parsing, GitHub analysis, labor market scans, ML classification), and a synthesizer agent compiles everything into a single coherent strategy — all streamed live to the browser over SSE.

---

## 🧠 Features

| Module | Description |
|---|---|
| 📊 **Dashboard** | Career, Resume, and GitHub scores with growth analytics and AI-generated insights |
| 🤖 **Autonomous Copilot** | Multi-agent planner → executor → synthesizer pipeline with live streamed activity logs |
| 💬 **Workspace Assistants** | Five specialized chat agents — Career Mentor, Resume Reviewer, Interview Coach, Market Analyst, Career Analyst |
| 📄 **Resume Analyzer** | ATS scoring, strengths/gaps breakdown, drag-and-drop PDF/TXT upload |
| 🎙️ **Mock Interview Simulator** | Voice-enabled technical interviews with structured feedback scoring |
| 💻 **Live Coding Arena** | Monaco-powered coding challenges with complexity and edge-case evaluation |
| 🧑‍💻 **AI Avatar Interview Room** | Face-to-face style interview simulation with text-to-speech questions and vocal answer capture |
| 🗺️ **Roadmap Generator** | Month-by-month, milestone-based upskilling plans tailored to a target role |
| 👤 **Profile Store** | Central context (skills, interests, resume, GitHub handle) reused across every agent |
| 🕘 **Activity History** | Searchable, filterable timeline of all past AI interactions |

---

## 🏗️ Architecture

The system is composed of three decoupled layers: a **Next.js** application that owns both UI and orchestration, a **Supabase** backend for data and auth, and a **FastAPI** microservice for ML inference.

```mermaid
graph TD
    User([User's Browser])
    
    subgraph NextJS["Next.js Core Application"]
        pages["React / Tailwind Dashboard UI"]
        routes["Next.js Route Handlers (API)"]
    end
    
    subgraph PythonML["FastAPI Python Microservice"]
        fastapi["FastAPI Server"]
        lr_model["Logistic Regression Classifier"]
        st_model["SentenceTransformers (all-MiniLM-L6-v2)"]
    end
    
    subgraph SupabaseCloud["Supabase Backend"]
        db[("PostgreSQL Database")]
        auth["Supabase Auth"]
    end
    
    subgraph AIProviders["LLM Infrastructure"]
        groq["Groq API (Llama 3.3 70B)"]
    end

    User -->|Interacts| pages
    pages -->|API requests| routes
    routes -->|Auth token verification| auth
    routes -->|Query / Insert| db
    routes -->|Orchestration completions| groq
    routes -->|Similarity embeddings| fastapi
    fastapi -->|sklearn predictions| lr_model
    fastapi -->|text vector embeddings| st_model
```

### Autonomous Copilot Flow

The flagship feature runs a three-stage orchestration loop over Server-Sent Events:

```mermaid
sequenceDiagram
    participant UI as Copilot UI
    participant Route as Next.js API Orchestrator
    participant Planner as Planner Agent (Groq)
    participant Tools as Tool Handlers
    participant Synth as Synthesizer Agent (Groq)
    participant DB as Supabase DB

    UI->>Route: POST /api/copilot/run (goal, email)
    Route->>Planner: Analyze Goal
    Planner-->>Route: Return Task Keys Array
    Route->>UI: Stream: "task_start" (Queued tasks)
    
    loop for each task key
        Route->>Tools: Run Tool (memory/resume/github/ats/market/ml)
        Tools-->>Route: Return Diagnostic Result
        Route->>UI: Stream: "task_success" / "status"
    end

    Route->>Synth: Compile Consolidated Context
    Synth-->>Route: Return Master Markdown Strategy
    Route->>DB: Insert into ai_history
    Route->>UI: Stream: "complete" (master report)
```

1. **Planner Agent** — interprets the user's goal and emits a JSON task list
2. **Tool Executor** — runs each tool (Memory RAG, Resume parser, GitHub scanner, ATS analyzer, Labor Market analyzer, ML Predictor)
3. **Synthesizer Agent** — merges all results into one strategic markdown report and persists it to `ai_history`

---

## 🛠️ Tech Stack

**Frontend**
- Next.js (App Router) · React · Tailwind CSS
- Framer Motion (animations) · Recharts (analytics) · Monaco Editor (code arena)
- Browser-native `SpeechRecognition` & `SpeechSynthesis` APIs (voice I/O)

**Backend / Orchestration**
- Next.js Route Handlers (API layer + agent orchestration)
- Server-Sent Events (SSE) for real-time streaming

**AI / ML**
- Groq API — Llama 3.3 70B (planning, synthesis, chat, evaluation)
- FastAPI microservice (Python)
- Scikit-Learn — TF-IDF + Logistic Regression career classifier
- Sentence-Transformers (`all-MiniLM-L6-v2`) — 384-dim embeddings for RAG

**Data & Auth**
- Supabase (PostgreSQL + `pgvector` + Auth)

---

## 📂 Page Map

```
/dashboard                  → Career readiness overview & analytics
/dashboard/copilot          → Autonomous multi-agent career strategist
/dashboard/agents           → Five specialized chat assistants
/dashboard/resume           → ATS resume analyzer
/dashboard/interview        → Voice-enabled mock interview
/dashboard/live-coding      → Monaco-based coding challenge arena
/dashboard/avatar-interview → TTS-driven avatar interview room
/dashboard/roadmap          → Skill-gap based learning roadmap
/dashboard/profile          → Central user context store
/dashboard/history          → Searchable AI activity timeline
```

---

## 🗄️ Database Schema

Defined in [`migration.sql`](./migration.sql), run against your Supabase project before first use.

<details>
<summary><strong>user_profiles</strong> — central context used by every agent</summary>

| Column | Type | Notes |
|---|---|---|
| `id` | `UUID` | Primary key, `gen_random_uuid()` |
| `user_email` | `TEXT` | Unique, required for RLS |
| `github_username` | `TEXT` | |
| `resume_text` | `TEXT` | |
| `skills` | `TEXT` | |
| `interests` | `TEXT` | |
| `created_at` | `TIMESTAMPTZ` | |

</details>

<details>
<summary><strong>ai_history</strong> — logged activity & generated reports</summary>

| Column | Type | Notes |
|---|---|---|
| `id` | `UUID` | Primary key |
| `user_email` | `TEXT` | |
| `feature` | `TEXT` | e.g. "Autonomous Career Copilot" |
| `input` | `TEXT` | |
| `response` | `TEXT` | |
| `created_at` | `TIMESTAMPTZ` | |

</details>

<details>
<summary><strong>ai_memory</strong> — vectorized RAG context</summary>

| Column | Type | Notes |
|---|---|---|
| `id` | `UUID` | Primary key |
| `content` | `TEXT` | Raw conversational snippet |
| `embedding` | `VECTOR(384)` | Generated by the FastAPI ML service |

</details>

---

## 🔬 ML Microservice

A standalone FastAPI service (port `8000`) handles numeric classification and semantic similarity, kept separate from the LLM orchestration layer for speed and cost efficiency.

### `POST /predict-career`
Multiclass Logistic Regression over TF-IDF vectors, trained on skill/interest keyword mappings (`train_model.py`).

- **Input:** combined `skills` + `interests` string
- **Output:** predicted role + probability scores across `AI Engineer`, `Frontend Engineer`, `Backend Engineer`, `Data Scientist`, `DevOps Engineer`

### `POST /generate-embedding`
- **Model:** `sentence-transformers/all-MiniLM-L6-v2`
- **Output:** 384-dim embedding vector, stored in `ai_memory.embedding` (pgvector) to power RAG retrieval

---

## ⚡ Getting Started

### Prerequisites
- Node.js 18+
- Python 3.10+
- A [Supabase](https://supabase.com/) project
- A [Groq](https://groq.com/) API key

### 1. Clone & install
```bash
git clone https://github.com/<your-username>/ai-career-copilot.git
cd ai-career-copilot
npm install
```

### 2. Configure environment
Create a `.env.local` in the project root:
```env
NEXT_PUBLIC_SUPABASE_URL=your_supabase_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key
GROQ_API_KEY=your_groq_api_key
ML_SERVICE_URL=http://localhost:8000
```

### 3. Set up the database
Run [`migration.sql`](./migration.sql) in your Supabase SQL editor to create `user_profiles`, `ai_history`, and `ai_memory` (with `pgvector` enabled).

### 4. Start the ML microservice
```bash
cd ml-service
pip install -r requirements.txt
uvicorn main:app --reload --port 8000
```

### 5. Start the Next.js app
```bash
npm run dev
```

Visit **http://localhost:3000** 🎉

---

## 🗺️ Roadmap

- [ ] Multi-language resume parsing
- [ ] Persistent chat memory across sessions
- [ ] Team/recruiter view for batch candidate analysis
- [ ] Export reports to PDF

---

## 📄 License

This project is licensed under the [MIT License](LICENSE).

---

<div align="center">

**Built with multi-agent AI orchestration, real-time streaming, and a love for clean architecture.**

⭐ Star this repo if you find it useful!

</div>
