from fastapi import APIRouter, Response, HTTPException
from app.schemas.resume import ResumeBase
from app.services.pdf_service import pdf_service
from app.services.docx_service import docx_service

router = APIRouter(prefix="/export", tags=["Export Services"])

@router.post("/pdf")
async def export_pdf(resume_data: ResumeBase):
    try:
        data_dict = resume_data.dict()
        pdf_bytes = pdf_service.generate_pdf(data_dict)
        filename = f"{resume_data.full_name.replace(' ', '_') or 'Resume'}_CV.pdf"
        
        return Response(
            content=pdf_bytes,
            media_type="application/pdf",
            headers={"Content-Disposition": f"attachment; filename={filename}"}
        )
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"PDF Generation failed: {str(e)}")

@router.post("/docx")
async def export_docx(resume_data: ResumeBase):
    try:
        data_dict = resume_data.dict()
        docx_bytes = docx_service.generate_docx(data_dict)
        filename = f"{resume_data.full_name.replace(' ', '_') or 'Resume'}_CV.docx"
        
        return Response(
            content=docx_bytes,
            media_type="application/vnd.openxmlformats-officedocument.wordprocessingml.document",
            headers={"Content-Disposition": f"attachment; filename={filename}"}
        )
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"DOCX Generation failed: {str(e)}")
