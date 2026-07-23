# ResumAI Pro - AI-Powered Resume Builder & ATS Analyzer 🚀

ResumAI Pro is a production-ready, full-stack AI platform designed to help job seekers craft ATS-optimized resumes, analyze existing CVs, calculate ATS compliance scores, match job descriptions, generate company-tailored cover letters, and export pixel-perfect PDFs and Word (.docx) documents.

Built with **Python (FastAPI)** on the backend and **React (Vite) + Tailwind CSS** on the frontend, powered by **Google Gemini API**.

---

## 🌟 Key Features

- ❌ **Zero Login / Registration Constraints**: Opens directly to the interactive dashboard.
- 🤖 **Google Gemini AI Engine**:
  - Auto-generates high-impact executive summaries and career objectives.
  - Improves work experience bullets with action verbs and quantifiable metrics.
  - Recommends missing technical and soft skills.
  - Writes customized, company-specific cover letters.
- 📊 **ATS Parser & Audit Engine**:
  - Upload PDF or DOCX files parsed via PyMuPDF (`fitz`) and `python-docx`.
  - Detailed score breakdown across formatting, grammar, readability, and keyword density.
- 🎯 **Job Description Matcher**:
  - Compare resume against target job postings.
  - Highlights matching keywords, missing keywords, and recommended skills.
- 🎨 **8 Premium Resume Templates**:
  - ATS Professional, Modern Minimal, Executive Leadership, Creative Portfolio, Corporate Classic, Tech Minimal, Elegant Serif, One-Page Compact.
- 📄 **High-Resolution Exports**:
  - Direct ReportLab PDF engine generation.
  - Python-docx Word document export.
  - Browser `@media print` support matching live preview.
- 🛠️ **Bonus Career Tools**:
  - AI Interview Questions & STAR method tips.
  - LinkedIn Profile Headline & About Optimizer.
  - 12-Month Executive Career Transition Roadmap Generator.

---

## 🛠️ Tech Stack

### Backend
- **Core**: Python 3.12+, FastAPI, Uvicorn
- **Database & ORM**: SQLite (Dev) / PostgreSQL (Prod), SQLAlchemy 2.0
- **AI Service**: Google Gemini API (`google-generativeai`)
- **Document Parsing**: PyMuPDF (`fitz`), `python-docx`
- **Export Services**: ReportLab (PDF), `python-docx` (DOCX)
- **Validation**: Pydantic v2, Pydantic-Settings

### Frontend
- **Framework**: React.js (Vite)
- **Styling**: Tailwind CSS, Glassmorphic UI Tokens, Custom Color Palettes
- **Animations & Icons**: Framer Motion, Lucide React
- **Data Visualization**: Recharts
- **Routing**: React Router DOM (v6)
- **HTTP Client**: Axios

---

## 📁 Directory Structure

```
resume/
├── backend/
│   ├── app/
│   │   ├── api/v1/
│   │   │   ├── routers/ (resumes.py, ai.py, analyzer.py, export.py, bonus.py)
│   │   │   └── api.py
│   │   ├── core/ (config.py, database.py)
│   │   ├── models/ (resume.py)
│   │   ├── schemas/ (resume.py, ai.py, analyzer.py)
│   │   ├── services/ (ai_service.py, parser_service.py, ats_service.py, pdf_service.py, docx_service.py)
│   │   └── main.py
│   ├── requirements.txt
│   └── .env.example
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   │   ├── common/ (Navbar.jsx, Footer.jsx)
│   │   │   └── templates/ (8 Layout Templates + TemplateRenderer.jsx)
│   │   ├── context/ (ResumeContext.jsx, ThemeContext.jsx)
│   │   ├── pages/ (Home.jsx, Dashboard.jsx, Builder.jsx, Preview.jsx, Analyzer.jsx, JobMatch.jsx, CoverLetter.jsx, TemplatesPage.jsx, BonusTools.jsx, NotFound.jsx)
│   │   ├── services/ (api.js)
│   │   ├── App.jsx
│   │   ├── index.css
│   │   └── main.jsx
│   ├── package.json
│   ├── tailwind.config.js
│   └── vite.config.js
└── README.md
```

---

## 🚀 Quick Start & Installation

### 1. Backend Setup (FastAPI)

```bash
cd backend
python -m venv venv
# Windows:
venv\Scripts\activate
# Linux/macOS:
source venv/bin/activate

pip install -r requirements.txt
cp .env.example .env
```

Add your `GEMINI_API_KEY` to `.env`:
```env
GEMINI_API_KEY="your-google-gemini-api-key-here"
```

Start backend dev server:
```bash
uvicorn app.main:app --reload --port 8000
```
Swagger API docs: `http://localhost:8000/docs`

### 2. Frontend Setup (React + Vite)

```bash
cd frontend
npm install
npm run dev
```

Open `http://localhost:5173` in your browser.

---

## 🔌 API Documentation Overview

| Method | Endpoint | Description |
| :--- | :--- | :--- |
| `GET` | `/api/v1/resumes` | Fetch stored resumes |
| `POST` | `/api/v1/resumes` | Create new resume |
| `POST` | `/api/v1/ai/summary` | Generate executive summary using Gemini AI |
| `POST` | `/api/v1/ai/experience` | Improve work bullets using Gemini AI |
| `POST` | `/api/v1/analyzer/upload` | Parse PDF/DOCX resume & calculate ATS score |
| `POST` | `/api/v1/ai/job-match` | Compare resume against job description |
| `POST` | `/api/v1/ai/cover-letter` | Write company-tailored cover letter |
| `POST` | `/api/v1/export/pdf` | Download ReportLab rendered PDF |
| `POST` | `/api/v1/export/docx` | Download python-docx rendered Word file |

---

## 🌐 Deployment Guide

### Frontend Deployment (Vercel)
1. Push project to GitHub.
2. Connect repository to Vercel.
3. Set Root Directory to `frontend`.
4. Set Build Command to `npm run build` and Output Directory to `dist`.

### Backend Deployment (Render)
1. Create a new Web Service on Render connecting `backend/`.
2. Set Environment to `Python 3`.
3. Build Command: `pip install -r requirements.txt`
4. Start Command: `uvicorn app.main:app --host 0.0.0.0 --port $PORT`
5. Add `GEMINI_API_KEY` under Environment Variables.

---

## 🤝 Contributing

Contributions, issues, and feature requests are welcome! Feel free to open a pull request.

---

## 📜 License

Distributed under the MIT License. See `LICENSE` for more information.
