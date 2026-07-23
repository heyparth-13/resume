from pydantic import BaseModel
from typing import List, Optional, Dict, Any

class AISummaryRequest(BaseModel):
    full_name: Optional[str] = ""
    job_title: str
    experience_level: Optional[str] = "Mid-Level" # Entry, Mid-Level, Senior, Executive
    key_skills: List[str] = []
    tone: Optional[str] = "Professional"

class AIObjectiveRequest(BaseModel):
    job_title: str
    target_industry: Optional[str] = ""
    key_strengths: List[str] = []

class AIExperienceRequest(BaseModel):
    title: str
    company: str
    raw_description: str
    key_achievements: Optional[List[str]] = []

class AIProjectRequest(BaseModel):
    title: str
    tech_stack: str
    raw_description: str

class AIImproveTextRequest(BaseModel):
    text: str
    type: Optional[str] = "bullet_point" # bullet_point, summary, achievements
    target_role: Optional[str] = ""

class AISkillRecommendationRequest(BaseModel):
    job_title: str
    existing_skills: List[str] = []

class AIJobMatchRequest(BaseModel):
    resume_text: str
    job_description: str

class AICoverLetterRequest(BaseModel):
    job_title: str
    company_name: str
    job_description: str
    resume_text: str
    tone: Optional[str] = "Professional"
    recipient: Optional[str] = "Hiring Manager"

class AIInterviewPrepRequest(BaseModel):
    job_title: str
    resume_summary: Optional[str] = ""
    key_skills: List[str] = []

class AILinkedInOptRequest(BaseModel):
    resume_summary: str
    experience: List[Dict[str, Any]] = []
    skills: List[str] = []

class AIResponse(BaseModel):
    success: bool = True
    content: Any
    message: Optional[str] = None
