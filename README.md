<p align="center">
  <img src="anamneself-fe/public/assets/logo_transparent_1.png" alt="AnamneSelf" width="300"/>
</p>

<h1 align="center">AnamneSelf</h1>

<p align="center">
  <b>Structured · Safe · Doctor-First</b><br/>
  Pre-consultation digital self-anamnesis and rule-based clinical decision support for primary care clinics (FKTP).
</p>

<p align="center">
  <img src="https://img.shields.io/badge/Frontend-Next.js-black?logo=next.js" alt="Next.js"/>
  <img src="https://img.shields.io/badge/Backend-Express-000000?logo=express" alt="Express"/>
  <img src="https://img.shields.io/badge/Database-Supabase-3ECF8E?logo=supabase" alt="Supabase"/>
  <img src="https://img.shields.io/badge/Styling-Tailwind%20CSS-06B6D4?logo=tailwindcss" alt="Tailwind CSS"/>
  <img src="https://img.shields.io/badge/Language-Indonesian-0F766E" alt="Indonesian"/>
</p>

---

## 🩺 What Is AnamneSelf?

**AnamneSelf helps patients complete structured medical history intake before stepping into the examination room.**

For patients, describing symptoms clearly while waiting at a clinic can feel rushed and stressful. For doctors, taking complete histories from scratch during short consultation slots leaves less time for physical examination and patient care.

AnamneSelf brings these steps together—from guided self-anamnesis and automated red-flag screening to transparent **I/P/R** (*Inti / Pendukung / Risiko*) diagnosis rankings and ICD-10 confirmation—while keeping **the doctor as the final decision-maker**.

## The Challenge

Primary care clinics handle high patient volumes with limited consultation time per visit. When anamnesis relies purely on brief verbal Q&A:

- Key symptom details, timelines, or risk factors can be missed.
- Doctors spend significant time recording basic history rather than examining the patient.
- Urgent warning signs (*red flags*) are harder to surface quickly in a busy queue.

## 💡 How AnamneSelf Helps

AnamneSelf gives patients and doctors a shared pre-consultation workflow:

| Step | Patient | Doctor / Clinic |
|------|---------|-----------------|
| **1. Prepare** | Select a chief complaint (`Sakit Kepala`, `Batuk`, or `Diare`) and answer guided questions from a phone. | Monitor incoming sessions and queue status in real time from the dashboard. |
| **2. Screen** | Progress is auto-saved locally as a draft; data is only submitted after confirming the final declaration. | Review structured answers, **red-flag / trauma gate** alerts, and **I/P/R** candidate diagnoses. |
| **3. Confirm** | Meet the doctor with history already summarized for a more focused consultation. | Verify the diagnosis, record clinical notes, map ICD-10 codes, and copy the summary for EHR/EMR. |

## ✨ Core Features

- 📝 **Guided Self-Anamnesis** — dynamic, step-by-step questionnaires covering **3 chief complaints** (`Sakit Kepala`, `Batuk`, and `Diare`) built from structured clinical matrices.
- 💾 **Draft Caching & Safe Submission** — automatically saves in-progress answers in `localStorage` so incomplete sessions never enter the doctor's queue; requires explicit patient confirmation before submission.
- 🚦 **Red Flag & Trauma Gate Screening** — immediately highlights high-priority warning signs and non-scored emergency pathways (e.g., head trauma gate).
- 🧠 **Rule-Based I/P/R Engine** — evaluates selected symptom codes against **59 seeded diseases** using *Inti* (core), *Pendukung* (supporting), and *Risiko* (risk/context) rules mapped from **PPK 144 FKTP** guidelines—no black-box AI hallucinations.
- 📊 **Doctor Queue & Dashboard** — real-time overview of total sessions, verified cases, waiting reviews, urgent red flags, and organ-system distribution with filterable tabs (`Semua`, `Menunggu`, `Selesai`).
- 📄 **Clinical Summary & ICD-10 Confirmation** — inspect full patient answers, confirm final ICD-10 diagnoses, add examination notes, and copy structured summaries to clinic EMR systems.
- 🔐 **Role-Based Authentication** — email + password login (`bcryptjs`) backed by a PostgreSQL `ENUM` role (`patient` / `doctor`), with per-tab `sessionStorage` isolation so patient and doctor sessions stay separate during concurrent testing.
- 🌐 **Indonesian Clinical Interface** — tailored for Indonesian primary care patients and general practitioners.

## 👥 Who AnamneSelf Is For

- **Patients** preparing their symptom history before meeting the doctor at a primary care clinic.
- **General practitioners (Dokter Umum)** at FKTP / Klinik Pratama looking for faster, structured pre-consultation summaries and transparent clinical decision support.

## 🧭 Our Mission

We believe clinical software should **support—not replace—the doctor's judgment**.

AnamneSelf keeps every recommendation transparent, traceable to primary care guidelines, and strictly subject to physician verification.

## 🧰 Technology

| Area | Technology |
|------|------------|
| Frontend | Next.js (App Router), React, Tailwind CSS |
| Backend | Node.js, Express.js |
| Database | Supabase (PostgreSQL) |
| Authentication | Custom Auth with `bcryptjs` password hashing & `user_role` ENUM |
| Clinical Logic | Deterministic Rule-Based Engine (`I` / `P` / `R` + prerequisites) |

## 🏗️ Project Structure

```text
anamneself/
├── anamneself-be/
│   ├── server.js
│   └── src/
│       ├── config/
│       ├── controllers/
│       └── routes/
└── anamneself-fe/
    ├── public/
    │   └── assets/
    └── src/
        ├── app/
        └── components/
```

## 🚀 Getting Started

### Prerequisites

- Node.js 18 or later
- npm
- A Supabase project

### 1. Database Setup (Supabase)

Configure a Supabase project with the 7 relational tables used by the backend (`users`, `complaints`, `questions`, `symptom_options`, `diseases`, `symptom_disease_rules`, and `anamnesis_sessions`), along with the `user_role` enum (`'patient'`, `'doctor'`).

> **Note:** Raw clinical matrices and SQL seed files are kept outside this repository.

### 2. Configure the backend

```bash
cd anamneself-be
npm install
```

Create a `.env` file in `anamneself-be/`:

```env
PORT=5000
SUPABASE_URL=[https://your-project-id.supabase.co](https://your-project-id.supabase.co)
SUPABASE_ANON_KEY=your-supabase-anon-key
```

### 3. Configure the frontend

```bash
cd anamneself-fe
npm install
```

Create a `.env.local` file in `anamneself-fe/`:

```env
NEXT_PUBLIC_API_URL=http://localhost:5000/api
```

### 4. Start the application

Start the backend from the `anamneself-be/` directory:

```bash
node server.js
```

In a separate terminal, start the frontend from the `anamneself-fe/` directory:

```bash
npm run dev
```

Then open [http://localhost:3000](http://localhost:3000).

### Local API Resources

- **Health check:** [http://localhost:5000/api/health](http://localhost:5000/api/health)

The API is organized around these endpoints:

```text
/api/auth/register
/api/auth/login
/api/auth/users/:id

/api/diseases
/api/diseases/complaints
/api/diseases/complaints/:slug/questions

/api/anamnesis/submit
/api/anamnesis
/api/anamnesis/:id/confirm
```

## 🛠️ Useful Commands

Run these commands from the relevant project directory.

### Frontend (`anamneself-fe/`)

```bash
npm run dev
npm run build
npm run start
npm run lint
```

### Backend (`anamneself-be/`)

```bash
node server.js
```

## 🔒 Environment, Privacy & Safety Notes

- Keep `.env`, `.env.local`, and all private credentials out of version control.
- Use **synthetic/dummy accounts** during hackathon testing and demos—do not store real patient data until full **Supabase Auth**, **Row Level Security (RLS)**, and formal clinical data governance are enabled.
- AnamneSelf is a **clinical documentation and decision support prototype**, not an automated diagnostic tool. All candidate diagnoses and red-flag indicators must be verified by a licensed physician.

## 🤖 Clinical Data & AI Assistance Disclosure

In accordance with competition guidelines, the team discloses the resources and AI tools utilized in building AnamneSelf:

- **Clinical Reference Base:** Symptom matrices and I/P/R rules were synthesized from Indonesian primary care guidelines (**PPK 144 FKTP**) for **Sakit Kepala** (20 diagnoses), **Batuk** (20 diagnoses), and **Diare** (19 diagnoses). Scope is currently limited to adult patients.
- **AI Assistance:** Large Language Models (LLMs) were used as supporting tools for boilerplate scaffolding, SQL seed generation from the team's `.xlsx` matrices, UI component refinement, and debugging assistance. All system architecture, database schemas, clinical rule mapping, and validation workflows were designed, reviewed, and verified by the team members.

---

<p align="center">
  <sub>Built for Hackathon Deeptech 2026 · Universitas Muhammadiyah Yogyakarta</sub>
</p>