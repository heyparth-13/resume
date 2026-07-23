from pydantic import BaseModel, Field, EmailStr
from typing import List, Dict, Optional, Any
from datetime import datetime

class ExperienceItem(BaseModel):
    id: Optional[str] = None
    title: str = ""
    company: str = ""
    location: str = ""
    start_date: str = ""
    end_date: str = ""
    current: bool = False
    description: str = ""
    highlights: List[str] = []

class EducationItem(BaseModel):
    id: Optional[str] = None
    degree: str = ""
    institution: str = ""
    location: str = ""
    start_date: str = ""
    end_date: str = ""
    gpa: str = ""
    highlights: List[str] = []

class ProjectItem(BaseModel):
    id: Optional[str] = None
    title: str = ""
    tech_stack: str = ""
    link: str = ""
    description: str = ""
    highlights: List[str] = []

class SkillCategories(BaseModel):
    technical: List[str] = []
    soft: List[str] = []
    languages: List[str] = []
    frameworks: List[str] = []
    databases: List[str] = []
    tools: List[str] = []

class CertificationItem(BaseModel):
    id: Optional[str] = None
    name: str = ""
    issuer: str = ""
    date: str = ""
    link: str = ""

class AchievementItem(BaseModel):
    id: Optional[str] = None
    title: str = ""
    description: str = ""
    date: str = ""

class LanguageItem(BaseModel):
    language: str = ""
    proficiency: str = "Fluent" # Native, Fluent, Intermediate, Basic

class CustomSectionItem(BaseModel):
    id: Optional[str] = None
    title: str = ""
    content: str = ""

class ThemeConfig(BaseModel):
    primaryColor: str = "#2563eb"
    secondaryColor: str = "#475569"
    fontFamily: str = "Inter"
    fontSize: str = "medium"
    spacing: str = "normal"

class ResumeBase(BaseModel):
    title: str = "Untitled Resume"
    template_id: str = "ats-professional"
    full_name: str = ""
    email: str = ""
    phone: str = ""
    address: str = ""
    linkedin: str = ""
    github: str = ""
    portfolio: str = ""
    photo_url: str = ""
    summary: str = ""
    objective: str = ""
    experience: List[ExperienceItem] = []
    education: List[EducationItem] = []
    projects: List[ProjectItem] = []
    skills: SkillCategories = Field(default_factory=SkillCategories)
    certifications: List[CertificationItem] = []
    achievements: List[AchievementItem] = []
    languages: List[LanguageItem] = []
    custom_sections: List[CustomSectionItem] = []
    theme_config: ThemeConfig = Field(default_factory=ThemeConfig)

class ResumeCreate(ResumeBase):
    pass

class ResumeUpdate(ResumeBase):
    pass

class ResumeResponse(ResumeBase):
    id: str
    ats_score: float = 0.0
    completion_percentage: float = 0.0
    created_at: datetime
    updated_at: datetime

    class Config:
        from_attributes = True
