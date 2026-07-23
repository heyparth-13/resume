from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.orm import Session
from typing import List
from app.core.database import get_db
from app.models.resume import ResumeModel
from app.schemas.resume import ResumeCreate, ResumeUpdate, ResumeResponse
from app.services.ats_service import ats_service

router = APIRouter(prefix="/resumes", tags=["Resumes"])

def calculate_completion(resume_dict: dict) -> float:
    score = 0
    total = 8
    if resume_dict.get("full_name") and resume_dict.get("email"): score += 1
    if resume_dict.get("summary") or resume_dict.get("objective"): score += 1
    if resume_dict.get("experience"): score += 1
    if resume_dict.get("education"): score += 1
    if resume_dict.get("projects"): score += 1
    skills = resume_dict.get("skills", {})
    if any(skills.values() if isinstance(skills, dict) else []): score += 1
    if resume_dict.get("certifications") or resume_dict.get("achievements"): score += 1
    if resume_dict.get("languages"): score += 1
    return round((score / total) * 100.0, 1)

@router.get("", response_model=List[ResumeResponse])
def get_all_resumes(db: Session = Depends(get_db)):
    resumes = db.query(ResumeModel).order_by(ResumeModel.updated_at.desc()).all()
    return resumes

@router.post("", response_model=ResumeResponse, status_code=status.HTTP_201_CREATED)
def create_resume(resume_in: ResumeCreate, db: Session = Depends(get_db)):
    data = resume_in.dict()
    comp_pct = calculate_completion(data)
    
    # Estimate basic ATS score for stored resume
    flat_text = f"{data.get('summary')} {data.get('full_name')} " + " ".join([e.get('title','') for e in data.get('experience', [])])
    ats_res = ats_service.analyze_resume_text(flat_text)

    db_resume = ResumeModel(
        **data,
        completion_percentage=comp_pct,
        ats_score=ats_res["ats_score"]
    )
    db.add(db_resume)
    db.commit()
    db.refresh(db_resume)
    return db_resume

@router.get("/{resume_id}", response_model=ResumeResponse)
def get_resume(resume_id: str, db: Session = Depends(get_db)):
    resume = db.query(ResumeModel).filter(ResumeModel.id == resume_id).first()
    if not resume:
        raise HTTPException(status_code=404, detail="Resume not found")
    return resume

@router.put("/{resume_id}", response_model=ResumeResponse)
def update_resume(resume_id: str, resume_in: ResumeUpdate, db: Session = Depends(get_db)):
    db_resume = db.query(ResumeModel).filter(ResumeModel.id == resume_id).first()
    if not db_resume:
        raise HTTPException(status_code=404, detail="Resume not found")
    
    update_data = resume_in.dict(exclude_unset=True)
    for field, value in update_data.items():
        setattr(db_resume, field, value)
    
    db_resume.completion_percentage = calculate_completion(update_data)
    db.commit()
    db.refresh(db_resume)
    return db_resume

@router.delete("/{resume_id}", status_code=status.HTTP_204_NO_CONTENT)
def delete_resume(resume_id: str, db: Session = Depends(get_db)):
    db_resume = db.query(ResumeModel).filter(ResumeModel.id == resume_id).first()
    if not db_resume:
        raise HTTPException(status_code=404, detail="Resume not found")
    db.delete(db_resume)
    db.commit()
    return None
