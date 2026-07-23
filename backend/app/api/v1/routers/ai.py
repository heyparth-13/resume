from fastapi import APIRouter, HTTPException
from app.schemas.ai import (
    AISummaryRequest, AIObjectiveRequest, AIExperienceRequest,
    AIProjectRequest, AIImproveTextRequest, AISkillRecommendationRequest,
    AIJobMatchRequest, AICoverLetterRequest, AIResponse
)
from app.services.ai_service import ai_service
from app.services.ats_service import ats_service

router = APIRouter(prefix="/ai", tags=["AI Engine"])

@router.post("/summary", response_model=AIResponse)
async def generate_summary(req: AISummaryRequest):
    summary = await ai_service.generate_summary(
        job_title=req.job_title,
        experience_level=req.experience_level or "Mid-Level",
        key_skills=req.key_skills,
        tone=req.tone or "Professional"
    )
    return AIResponse(success=True, content={"summary": summary})

@router.post("/objective", response_model=AIResponse)
async def generate_objective(req: AIObjectiveRequest):
    objective = await ai_service.generate_objective(
        job_title=req.job_title,
        target_industry=req.target_industry or "",
        key_strengths=req.key_strengths
    )
    return AIResponse(success=True, content={"objective": objective})

@router.post("/experience", response_model=AIResponse)
async def improve_experience(req: AIExperienceRequest):
    bullets = await ai_service.improve_experience(
        title=req.title,
        company=req.company,
        raw_description=req.raw_description
    )
    return AIResponse(success=True, content={"bullets": bullets})

@router.post("/project", response_model=AIResponse)
async def improve_project(req: AIProjectRequest):
    bullets = await ai_service.improve_project(
        title=req.title,
        tech_stack=req.tech_stack,
        raw_description=req.raw_description
    )
    return AIResponse(success=True, content={"bullets": bullets})

@router.post("/improve", response_model=AIResponse)
async def improve_text(req: AIImproveTextRequest):
    enhanced = await ai_service.improve_text(
        text=req.text,
        text_type=req.type or "bullet_point",
        target_role=req.target_role or ""
    )
    return AIResponse(success=True, content={"enhanced_text": enhanced})

@router.post("/skills", response_model=AIResponse)
async def recommend_skills(req: AISkillRecommendationRequest):
    recommended = await ai_service.recommend_skills(
        job_title=req.job_title,
        existing_skills=req.existing_skills
    )
    return AIResponse(success=True, content=recommended)

@router.post("/job-match", response_model=AIResponse)
async def match_job(req: AIJobMatchRequest):
    result = ats_service.match_job_description(
        resume_text=req.resume_text,
        job_description=req.job_description
    )
    return AIResponse(success=True, content=result)

@router.post("/cover-letter", response_model=AIResponse)
async def generate_cover_letter(req: AICoverLetterRequest):
    letter = await ai_service.generate_cover_letter(
        job_title=req.job_title,
        company_name=req.company_name,
        job_description=req.job_description,
        resume_text=req.resume_text,
        tone=req.tone or "Professional",
        recipient=req.recipient or "Hiring Manager"
    )
    return AIResponse(success=True, content={"cover_letter": letter})
