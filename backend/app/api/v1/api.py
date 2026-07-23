from fastapi import APIRouter
from app.api.v1.routers import resumes, ai, analyzer, export, bonus

api_router = APIRouter()

api_router.include_router(resumes.router)
api_router.include_router(ai.router)
api_router.include_router(analyzer.router)
api_router.include_router(export.router)
api_router.include_router(bonus.router)
