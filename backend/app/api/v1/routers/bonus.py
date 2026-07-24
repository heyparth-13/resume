from fastapi import APIRouter
from pydantic import BaseModel
from typing import List, Dict, Any, Optional
from app.services.ai_service import ai_service

router = APIRouter(prefix="/bonus", tags=["Bonus AI Tools"])

class InterviewPrepReq(BaseModel):
    job_title: str
    skills: List[str] = []

class LinkedInOptReq(BaseModel):
    summary: str
    headline: str

class CareerRoadmapReq(BaseModel):
    current_role: str
    target_role: str

@router.post("/interview-prep")
async def generate_interview_prep(req: InterviewPrepReq):
    skills_str = ", ".join(req.skills) if req.skills else "core technologies"
    prompt = f"""
Generate 5 targeted technical and behavioral interview questions for a {req.job_title} role with expertise in {skills_str}.
For each question, provide a high-scoring sample STAR response tip.
Return JSON list: [{"question": "...", "tip": "..."}]
"""
    fallback = [
        {"question": f"Describe a complex architectural challenge you faced as a {req.job_title} and how you solved it.", "tip": "Use the STAR method: Situation, Task, Action (emphasizing your personal technical contribution), and Result with quantifiable metrics."},
        {"question": "How do you approach performance optimization and bottleneck identification?", "tip": "Focus on diagnostic tools (profilers, APM), data structures, indexing, and caching strategy."},
        {"question": "Tell me about a time you had a technical disagreement with a team member.", "tip": "Highlight active listening, benchmark testing/data-driven decisions, and maintaining team cohesion."},
        {"question": "How do you ensure zero-downtime deployments for critical services?", "tip": "Discuss blue-green deployments, canary releases, database migrations, and automated health checks."},
        {"question": "What is your strategy for keeping up with rapidly evolving technologies?", "tip": "Mention technical reading, open-source contributions, prototype building, and community engagement."}
    ]
    res_text = await ai_service.generate_text(prompt, "")
    if res_text:
        try:
            import json
            clean = res_text.replace("```json", "").replace("```", "").strip()
            parsed = json.loads(clean)
            if isinstance(parsed, list):
                return {"questions": parsed}
        except Exception:
            pass
    return {"questions": fallback}

@router.post("/linkedin-optimizer")
async def optimize_linkedin(req: LinkedInOptReq):
    prompt = f"""
Optimize this LinkedIn Headline and About Section for maximum recruiter search visibility.
Current Headline: {req.headline}
Current About: {req.summary}

Return JSON with keys: "optimized_headline", "optimized_about", "search_keywords".
"""
    fallback = {
        "optimized_headline": f"Senior {req.headline or 'Software Engineer'} | Building Scalable High-Performance Systems | Tech Speaker & Innovator",
        "optimized_about": f"🚀 Results-driven technology leader specializing in modern web architecture, cloud systems, and high-impact engineering.\n\nKey Strengths:\n• System Architecture & API Design\n• Performance Optimization\n• Cross-Functional Leadership\n\nContact me to connect on exciting engineering opportunities!",
        "search_keywords": ["Software Engineering", "Full Stack", "System Design", "Cloud Infrastructure", "Agile"]
    }
    res_text = await ai_service.generate_text(prompt, "")
    if res_text:
        try:
            import json
            clean = res_text.replace("```json", "").replace("```", "").strip()
            parsed = json.loads(clean)
            if isinstance(parsed, dict):
                return parsed
        except Exception:
            pass
    return fallback

@router.post("/career-roadmap")
async def generate_career_roadmap(req: CareerRoadmapReq):
    prompt = f"""
Generate a step-by-step 12-month career transition roadmap from '{req.current_role}' to '{req.target_role}'.
Return JSON list of phases: [{"phase": "Month 1-3", "focus": "...", "action_items": ["...", "..."]}]
"""
    fallback = [
        {"phase": "Months 1-3: Core Skill Mastery", "focus": "Deep-dive fundamentals and modern toolchains", "action_items": ["Master core advanced frameworks", "Build 2 full-stack portfolio projects", "Contribute to open source"]},
        {"phase": "Months 4-6: Advanced Architecture", "focus": "System design, performance & cloud deployment", "action_items": ["Learn containerization & CI/CD pipelines", "Implement automated unit & integration testing", "Obtain relevant cloud or domain certifications"]},
        {"phase": "Months 7-9: Personal Branding & Networking", "focus": "Positioning portfolio & recruiter reachout", "action_items": ["Optimize LinkedIn profile & GitHub README", "Publish technical writeups on tech stack", "Network with industry peers"]},
        {"phase": "Months 10-12: Interviewing & Negotiation", "focus": "Mock interviews & high-value offer securing", "action_items": ["Practice algorithmic coding & system design", "Execute targeted application strategy", "Evaluate and negotiate offer packages"]}
    ]
    res_text = await ai_service.generate_text(prompt, "")
    if res_text:
        try:
            import json
            clean = res_text.replace("```json", "").replace("```", "").strip()
            parsed = json.loads(clean)
            if isinstance(parsed, list):
                return {"roadmap": parsed}
        except Exception:
            pass
    return {"roadmap": fallback}

class PortfolioGenReq(BaseModel):
    job_title: str
    skills: List[str] = []

@router.post("/portfolio-generator")
async def generate_portfolio(req: PortfolioGenReq):
    skills_str = ", ".join(req.skills) if req.skills else "modern web technologies"
    prompt = f"""
Generate 3 standout portfolio project ideas for a {req.job_title} using {skills_str}.
These projects should be impressive for recruiters and solve real-world problems.
Return JSON list: [{{"title": "...", "description": "...", "tech_stack": ["...", "..."], "features": ["...", "..."]}}]
"""
    fallback = [
        {
            "title": "Real-time Collaborative Whiteboard",
            "description": "A scalable real-time collaboration tool supporting multiple concurrent users with conflict resolution.",
            "tech_stack": ["React", "WebSockets", "Node.js", "Redis"],
            "features": ["Live cursors and drawing", "Conflict-free replicated data types (CRDTs)", "Session recording"]
        },
        {
            "title": "AI-Powered Log Analyzer",
            "description": "An ingestion pipeline and dashboard that detects anomalies in system logs using machine learning.",
            "tech_stack": ["Python", "FastAPI", "Elasticsearch", "Scikit-Learn"],
            "features": ["High-throughput log ingestion", "Anomaly detection model", "Alerting system via Slack webhook"]
        },
        {
            "title": "E-Commerce Microservices Platform",
            "description": "A decoupled backend system for an e-commerce platform demonstrating distributed architecture.",
            "tech_stack": ["Docker", "Kubernetes", "PostgreSQL", "RabbitMQ"],
            "features": ["Payment processing queue", "Inventory management service", "API Gateway authentication"]
        }
    ]
    res_text = await ai_service.generate_text(prompt, "")
    if res_text:
        try:
            import json
            clean = res_text.replace("```json", "").replace("```", "").strip()
            parsed = json.loads(clean)
            if isinstance(parsed, list):
                return {"projects": parsed}
        except Exception:
            pass
    return {"projects": fallback}
