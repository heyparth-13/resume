from fastapi import APIRouter, UploadFile, File, HTTPException, Depends
from sqlalchemy.orm import Session
from app.core.database import get_db
from app.models.resume import AnalysisModel
from app.services.parser_service import parser_service
from app.services.ats_service import ats_service
from app.schemas.analyzer import AnalysisResponse

router = APIRouter(prefix="/analyzer", tags=["Resume Analyzer"])

@router.post("/upload", response_model=AnalysisResponse)
async def upload_and_analyze_resume(file: UploadFile = File(...), db: Session = Depends(get_db)):
    if not file.filename.endswith(('.pdf', '.docx', '.doc')):
        raise HTTPException(status_code=400, detail="Invalid file type. Please upload a PDF or DOCX file.")
    
    contents = await file.read()
    try:
        extracted_text = parser_service.parse_file(file.filename, contents)
    except Exception as e:
        raise HTTPException(status_code=422, detail=f"Failed to parse resume file: {str(e)}")

    if not extracted_text or len(extracted_text.strip()) < 20:
        raise HTTPException(status_code=422, detail="No legible text could be extracted from this document.")

    analysis_data = ats_service.analyze_resume_text(extracted_text)

    # Store analysis record in DB
    db_analysis = AnalysisModel(
        filename=file.filename,
        ats_score=analysis_data["ats_score"],
        formatting_score=analysis_data["formatting_score"],
        grammar_score=analysis_data["grammar_score"],
        readability_score=analysis_data["readability_score"],
        keyword_density_score=analysis_data["keyword_density_score"],
        summary=analysis_data["summary"],
        strengths=analysis_data["strengths"],
        weaknesses=analysis_data["weaknesses"],
        recommendations=analysis_data["recommendations"],
        missing_sections=analysis_data["missing_sections"],
        extracted_skills=analysis_data["extracted_skills"]
    )
    db.add(db_analysis)
    db.commit()
    db.refresh(db_analysis)

    return db_analysis
