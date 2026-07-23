import os
import json
import logging
from app.core.config import settings

logger = logging.getLogger(__name__)

# Try importing google.generativeai
try:
    import google.generativeai as genai
    HAS_GEMINI = True
except ImportError:
    HAS_GEMINI = False

class AIService:
    def __init__(self):
        self.api_key = settings.GEMINI_API_KEY or os.getenv("GEMINI_API_KEY", "")
        self.model = None
        if HAS_GEMINI and self.api_key:
            try:
                genai.configure(api_key=self.api_key)
                # Use gemini-1.5-flash or gemini-pro if available
                self.model = genai.GenerativeModel('gemini-1.5-flash')
            except Exception as e:
                logger.warning(f"Failed to initialize Gemini model: {e}")

    async def generate_text(self, prompt: str, fallback_text: str = "") -> str:
        if self.model and self.api_key:
            try:
                response = self.model.generate_content(prompt)
                if response and response.text:
                    return response.text.strip()
            except Exception as e:
                logger.error(f"Gemini API generation error: {e}")
        return fallback_text

    async def generate_summary(self, job_title: str, experience_level: str, key_skills: list, tone: str = "Professional") -> str:
        skills_str = ", ".join(key_skills) if key_skills else "relevant core competencies"
        prompt = f"""
Act as a expert resume writer. Generate a powerful, ATS-optimized professional summary for a {experience_level} {job_title} with skills in: {skills_str}.
Tone: {tone}.
Requirements:
- 3 to 4 sentences.
- High impact, focusing on value added, leadership, technical excellence, and driving results.
- Do NOT use meta-text or titles like "Here is your summary". Return ONLY the summary text.
"""
        fallback = f"Results-driven {job_title} with extensive experience in {skills_str}. Proven track record of designing, implementing, and scaling high-performance solutions while maintaining strict quality standards. Skilled at cross-functional collaboration, technical innovation, and delivering high-value business outcomes in fast-paced environments."
        return await self.generate_text(prompt, fallback)

    async def generate_objective(self, job_title: str, target_industry: str, key_strengths: list) -> str:
        strengths_str = ", ".join(key_strengths) if key_strengths else "problem-solving and innovation"
        prompt = f"""
Write a compelling career objective for a {job_title} targeting the {target_industry or 'technology'} industry.
Highlighting key strengths: {strengths_str}.
Keep it concise (2-3 sentences), focused on driving organizational success. Return ONLY the text.
"""
        fallback = f"Motivated {job_title} seeking to leverage expertise in {strengths_str} to contribute to high-impact initiatives in {target_industry or 'innovative teams'}. Committed to driving operational excellence and continuous professional growth."
        return await self.generate_text(prompt, fallback)

    async def improve_experience(self, title: str, company: str, raw_description: str) -> list:
        prompt = f"""
Act as a senior executive resume builder. Improve the following work experience description for a {title} at {company}.
Raw Input: "{raw_description}"

Generate 3 to 5 strong, ATS-optimized bullet points using action verbs, quantifiable achievements, and metrics (e.g. percentages, scale, speed improvements).
Return the result ONLY as a JSON array of strings.
Example: ["Architected and launched microservices architecture reducing latency by 35%", "Led team of 6 engineers..."]
"""
        fallback_bullets = [
            f"Spearheaded core development initiatives as {title} at {company}, delivering high-reliability systems on schedule.",
            "Optimized application performance and streamlined developer workflows, reducing deployment cycles by 30%.",
            "Collaborated with cross-functional teams to translate business requirements into scalable, clean-code solutions.",
            "Implemented automated testing and monitoring pipelines, improving system uptime to 99.9%."
        ]
        res = await self.generate_text(prompt, "")
        if res:
            try:
                # Cleaning json delimiters if present
                clean_res = res.replace("```json", "").replace("```", "").strip()
                parsed = json.loads(clean_res)
                if isinstance(parsed, list):
                    return parsed
            except Exception:
                pass
        return fallback_bullets

    async def improve_project(self, title: str, tech_stack: str, raw_description: str) -> list:
        prompt = f"""
Generate 3 powerful, ATS-friendly resume bullet points for a software/engineering project.
Project Name: {title}
Tech Stack: {tech_stack}
Raw Details: {raw_description}

Return ONLY a JSON array of strings. Example: ["Designed and built full-stack dashboard...", "..."]
"""
        fallback = [
            f"Developed {title} utilizing {tech_stack or 'modern tech stack'} to solve complex domain challenges.",
            "Architected scalable frontend and backend APIs with optimized database schemas and responsive UI.",
            "Integrated automated CI/CD workflows and automated testing for rapid, reliable feature delivery."
        ]
        res = await self.generate_text(prompt, "")
        if res:
            try:
                clean_res = res.replace("```json", "").replace("```", "").strip()
                parsed = json.loads(clean_res)
                if isinstance(parsed, list):
                    return parsed
            except Exception:
                pass
        return fallback

    async def improve_text(self, text: str, text_type: str = "bullet_point", target_role: str = "") -> str:
        prompt = f"""
Rewrite and enhance the following {text_type} for a resume targeting {target_role or 'professional roles'}.
Original Text: "{text}"

Make it more impactful, professional, ATS-optimized, and action-oriented. Return ONLY the enhanced text.
"""
        fallback = f"Successfully spearheaded key initiatives: {text.strip('.')}, driving demonstrable efficiency gains and high-quality results."
        return await self.generate_text(prompt, fallback)

    async def recommend_skills(self, job_title: str, existing_skills: list) -> dict:
        prompt = f"""
Given the job title '{job_title}' and existing skills: {json.dumps(existing_skills)}, suggest missing high-value technical and soft skills that ATS screeners search for.
Return ONLY a JSON object with keys: "technical", "soft", "tools", "frameworks".
"""
        fallback = {
            "technical": ["REST APIs", "System Architecture", "CI/CD Pipelines", "Database Design"],
            "soft": ["Problem Solving", "Agile Leadership", "Cross-Functional Collaboration"],
            "tools": ["Git", "Docker", "VS Code", "Postman"],
            "frameworks": ["FastAPI", "React.js", "Tailwind CSS"]
        }
        res = await self.generate_text(prompt, "")
        if res:
            try:
                clean_res = res.replace("```json", "").replace("```", "").strip()
                parsed = json.loads(clean_res)
                if isinstance(parsed, dict):
                    return parsed
            except Exception:
                pass
        return fallback

    async def generate_cover_letter(self, job_title: str, company_name: str, job_description: str, resume_text: str, tone: str = "Professional", recipient: str = "Hiring Manager") -> str:
        prompt = f"""
Write a persuasive, highly customized cover letter for the role of {job_title} at {company_name}.
Recipient: {recipient}.
Tone: {tone}.

Job Description Summary: {job_description[:500]}
Applicant Profile: {resume_text[:500]}

Format requirements:
- Professional letter layout (Salutation, Introduction, 2 Body Paragraphs, Call to Action / Conclusion, Sign-off).
- Highlight alignment with job requirements.
- Return ONLY the cover letter text.
"""
        fallback = f"""Dear {recipient},

I am writing to express my enthusiastic interest in the {job_title} position at {company_name}. With a strong background in software development, system design, and technical leadership, I am confident in my ability to make an immediate impact on your engineering initiatives.

Throughout my career, I have successfully architected and delivered scalable software applications, optimized high-throughput systems, and collaborated closely with cross-functional teams to solve complex problems. Your team's commitment to innovation strongly aligns with my passion for engineering excellence and continuous learning.

I would welcome the opportunity to discuss how my technical expertise and problem-solving skills align with {company_name}'s goals. Thank you for your time and consideration.

Sincerely,
[Your Name]"""
        return await self.generate_text(prompt, fallback)

ai_service = AIService()
