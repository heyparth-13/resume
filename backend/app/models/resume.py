from sqlalchemy import Column, String, Integer, DateTime, Text, JSON, Float
from datetime import datetime
import uuid
from app.core.database import Base

class ResumeModel(Base):
    __tablename__ = "resumes"

    id = Column(String, primary_key=True, default=lambda: str(uuid.uuid4()))
    title = Column(String, default="Untitled Resume")
    template_id = Column(String, default="ats-professional")
    
    # Personal Info
    full_name = Column(String, default="")
    email = Column(String, default="")
    phone = Column(String, default="")
    address = Column(String, default="")
    linkedin = Column(String, default="")
    github = Column(String, default="")
    portfolio = Column(String, default="")
    photo_url = Column(Text, default="")
    
    # Content Sections (Stored as JSON)
    summary = Column(Text, default="")
    objective = Column(Text, default="")
    experience = Column(JSON, default=list)
    education = Column(JSON, default=list)
    projects = Column(JSON, default=list)
    skills = Column(JSON, default=dict) # {technical: [], soft: [], languages: [], frameworks: [], databases: [], tools: []}
    certifications = Column(JSON, default=list)
    achievements = Column(JSON, default=list)
    languages = Column(JSON, default=list)
    custom_sections = Column(JSON, default=list)
    
    # Styling Configuration
    theme_config = Column(JSON, default=lambda: {
        "primaryColor": "#2563eb",
        "secondaryColor": "#475569",
        "fontFamily": "Inter",
        "fontSize": "medium",
        "spacing": "normal"
    })
    
    # Analytics / ATS metadata
    ats_score = Column(Float, default=0.0)
    completion_percentage = Column(Float, default=0.0)
    
    created_at = Column(DateTime, default=datetime.utcnow)
    updated_at = Column(DateTime, default=datetime.utcnow, onupdate=datetime.utcnow)


class AnalysisModel(Base):
    __tablename__ = "analyses"

    id = Column(String, primary_key=True, default=lambda: str(uuid.uuid4()))
    resume_id = Column(String, nullable=True)
    filename = Column(String, default="")
    ats_score = Column(Float, default=0.0)
    formatting_score = Column(Float, default=0.0)
    grammar_score = Column(Float, default=0.0)
    readability_score = Column(Float, default=0.0)
    keyword_density_score = Column(Float, default=0.0)
    
    summary = Column(Text, default="")
    strengths = Column(JSON, default=list)
    weaknesses = Column(JSON, default=list)
    recommendations = Column(JSON, default=list)
    missing_sections = Column(JSON, default=list)
    extracted_skills = Column(JSON, default=list)
    
    created_at = Column(DateTime, default=datetime.utcnow)


class CoverLetterModel(Base):
    __tablename__ = "cover_letters"

    id = Column(String, primary_key=True, default=lambda: str(uuid.uuid4()))
    job_title = Column(String, default="")
    company_name = Column(String, default="")
    job_description = Column(Text, default="")
    content = Column(Text, default="")
    recipient_name = Column(String, default="Hiring Manager")
    tone = Column(String, default="Professional")
    created_at = Column(DateTime, default=datetime.utcnow)
