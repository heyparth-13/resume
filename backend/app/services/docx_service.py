import docx
from docx.shared import Inches, Pt, RGBColor
from docx.enum.text import WD_ALIGN_PARAGRAPH
import io
import logging

logger = logging.getLogger(__name__)

class DOCXService:
    @staticmethod
    def generate_docx(resume_data: dict) -> bytes:
        doc = docx.Document()
        
        # Page Margins
        sections = doc.sections
        for section in sections:
            section.top_margin = Inches(0.5)
            section.bottom_margin = Inches(0.5)
            section.left_margin = Inches(0.5)
            section.right_margin = Inches(0.5)

        # Primary Color Theme
        theme = resume_data.get("theme_config", {})
        primary_hex = theme.get("primaryColor", "#2563eb").lstrip('#')
        try:
            r = int(primary_hex[0:2], 16)
            g = int(primary_hex[2:4], 16)
            b = int(primary_hex[4:6], 16)
            primary_rgb = RGBColor(r, g, b)
        except Exception:
            primary_rgb = RGBColor(37, 99, 235)

        # Header: Name
        full_name = resume_data.get("full_name") or "Your Name"
        p_name = doc.add_paragraph()
        p_name.alignment = WD_ALIGN_PARAGRAPH.CENTER
        run_name = p_name.add_run(full_name.upper())
        run_name.bold = True
        run_name.font.size = Pt(20)
        run_name.font.color.rgb = primary_rgb

        # Contact Info
        contact_parts = []
        if resume_data.get("email"): contact_parts.append(resume_data.get("email"))
        if resume_data.get("phone"): contact_parts.append(resume_data.get("phone"))
        if resume_data.get("address"): contact_parts.append(resume_data.get("address"))
        if resume_data.get("linkedin"): contact_parts.append(resume_data.get("linkedin"))
        if resume_data.get("github"): contact_parts.append(resume_data.get("github"))
        if resume_data.get("portfolio"): contact_parts.append(resume_data.get("portfolio"))

        if contact_parts:
            p_contact = doc.add_paragraph()
            p_contact.alignment = WD_ALIGN_PARAGRAPH.CENTER
            run_c = p_contact.add_run(" | ".join(contact_parts))
            run_c.font.size = Pt(9.5)
            run_c.font.color.rgb = RGBColor(100, 116, 139)

        doc.add_paragraph() # Spacing

        # Helper function for section headings
        def add_heading(title_text):
            p = doc.add_paragraph()
            p.paragraph_format.space_before = Pt(12)
            p.paragraph_format.space_after = Pt(4)
            run = p.add_run(title_text.upper())
            run.bold = True
            run.font.size = Pt(12)
            run.font.color.rgb = primary_rgb

        # Summary
        summary = resume_data.get("summary")
        if summary:
            add_heading("Professional Summary")
            p_sum = doc.add_paragraph(summary)
            p_sum.paragraph_format.space_after = Pt(6)

        # Work Experience
        experience = resume_data.get("experience", [])
        if experience:
            add_heading("Work Experience")
            for exp in experience:
                title = exp.get("title", "")
                company = exp.get("company", "")
                start = exp.get("start_date", "")
                end = exp.get("end_date", "Present") if not exp.get("current") else "Present"
                loc = exp.get("location", "")

                p_exp = doc.add_paragraph()
                r_title = p_exp.add_run(f"{title} — {company}")
                r_title.bold = True
                p_exp.add_run(f" ({start} - {end}" + (f", {loc}" if loc else "") + ")")
                
                desc = exp.get("description")
                if desc:
                    doc.add_paragraph(desc)
                
                for h in exp.get("highlights", []):
                    if h.strip():
                        p_b = doc.add_paragraph(h.strip(), style='List Bullet')
                        p_b.paragraph_format.space_after = Pt(2)

        # Projects
        projects = resume_data.get("projects", [])
        if projects:
            add_heading("Projects")
            for proj in projects:
                p_proj = doc.add_paragraph()
                r_p = p_proj.add_run(proj.get("title", ""))
                r_p.bold = True
                if proj.get("tech_stack"):
                    p_proj.add_run(f" | {proj.get('tech_stack')}")
                if proj.get("description"):
                    doc.add_paragraph(proj.get("description"))
                for h in proj.get("highlights", []):
                    if h.strip():
                        doc.add_paragraph(h.strip(), style='List Bullet')

        # Education
        education = resume_data.get("education", [])
        if education:
            add_heading("Education")
            for edu in education:
                p_edu = doc.add_paragraph()
                r_edu = p_edu.add_run(f"{edu.get('degree', '')} — {edu.get('institution', '')}")
                r_edu.bold = True
                dates = f"{edu.get('start_date', '')} - {edu.get('end_date', '')}"
                if edu.get("gpa"):
                    dates += f" (GPA: {edu.get('gpa')})"
                p_edu.add_run(f" | {dates}")

        # Skills
        skills = resume_data.get("skills", {})
        if isinstance(skills, dict):
            add_heading("Skills")
            for cat, items in skills.items():
                if isinstance(items, list) and items:
                    p_sk = doc.add_paragraph()
                    r_cat = p_sk.add_run(f"{cat.capitalize()}: ")
                    r_cat.bold = True
                    p_sk.add_run(", ".join(items))

        buffer = io.BytesIO()
        doc.save(buffer)
        docx_bytes = buffer.getvalue()
        buffer.close()
        return docx_bytes

docx_service = DOCXService()
