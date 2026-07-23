from pydantic import BaseModel
from typing import List, Dict, Optional, Any
from datetime import datetime

class AnalysisResponse(BaseModel):
    id: Optional[str] = None
    ats_score: float
    formatting_score: float
    grammar_score: float
    readability_score: float
    keyword_density_score: float
    summary: str
    strengths: List[str]
    weaknesses: List[str]
    recommendations: List[str]
    missing_sections: List[str]
    extracted_skills: List[str]
    created_at: Optional[datetime] = None

class JobMatchResponse(BaseModel):
    match_percentage: float
    matching_keywords: List[str]
    missing_keywords: List[str]
    missing_skills: List[str]
    recommended_skills: List[str]
    summary: str
    tailored_suggestions: List[str]
