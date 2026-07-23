import io
import logging
from reportlab.lib.pagesizes import letter
from reportlab.lib import colors
from reportlab.platypus import SimpleDocTemplate, Paragraph, Spacer, HRFlowable, Table, TableStyle
from reportlab.lib.styles import getSampleStyleSheet, ParagraphStyle
from reportlab.lib.enums import TA_CENTER, TA_LEFT, TA_RIGHT, TA_JUSTIFY

logger = logging.getLogger(__name__)

class PDFService:
    @staticmethod
    def generate_pdf(resume_data: dict) -> bytes:
        buffer = io.BytesIO()
        doc = SimpleDocTemplate(
            buffer,
            pagesize=letter,
            rightMargin=36,
            leftMargin=36,
            topMargin=36,
            bottomMargin=36
        )

        styles = getSampleStyleSheet()
        
        # Color Theme based on configuration
        theme = resume_data.get("theme_config", {})
        primary_hex = theme.get("primaryColor", "#2563eb")
        try:
            primary_color = colors.HexColor(primary_hex)
        except Exception:
            primary_color = colors.HexColor("#2563eb")
            
        dark_text = colors.HexColor("#1e293b")
        gray_text = colors.HexColor("#64748b")

        # Custom Styles
        title_style = ParagraphStyle(
            'NameTitle',
            parent=styles['Normal'],
            fontName='Helvetica-Bold',
            fontSize=22,
            leading=26,
            textColor=primary_color,
            alignment=TA_CENTER
        )
        
        contact_style = ParagraphStyle(
            'ContactInfo',
            parent=styles['Normal'],
            fontName='Helvetica',
            fontSize=9,
            leading=12,
            textColor=gray_text,
            alignment=TA_CENTER
        )

        section_heading_style = ParagraphStyle(
            'SectionHeading',
            parent=styles['Normal'],
            fontName='Helvetica-Bold',
            fontSize=13,
            leading=16,
            textColor=primary_color,
            spaceAfter=4,
            spaceBefore=8
        )

        body_style = ParagraphStyle(
            'Body',
            parent=styles['Normal'],
            fontName='Helvetica',
            fontSize=10,
            leading=14,
            textColor=dark_text,
            alignment=TA_LEFT,
            spaceAfter=4
        )

        item_title_style = ParagraphStyle(
            'ItemTitle',
            parent=styles['Normal'],
            fontName='Helvetica-Bold',
            fontSize=11,
            leading=14,
            textColor=dark_text
        )

        subtitle_style = ParagraphStyle(
            'Subtitle',
            parent=styles['Normal'],
            fontName='Helvetica-Oblique',
            fontSize=10,
            leading=13,
            textColor=gray_text
        )

        bullet_style = ParagraphStyle(
            'BulletPoint',
            parent=styles['Normal'],
            fontName='Helvetica',
            fontSize=9.5,
            leading=13,
            textColor=dark_text,
            leftIndent=12,
            firstLineIndent=-8,
            spaceAfter=2
        )

        elements = []

        # 1. Header (Name + Contact Info)
        full_name = resume_data.get("full_name") or "Your Name"
        elements.append(Paragraph(full_name.upper(), title_style))
        elements.append(Spacer(1, 4))

        contact_parts = []
        if resume_data.get("email"): contact_parts.append(resume_data.get("email"))
        if resume_data.get("phone"): contact_parts.append(resume_data.get("phone"))
        if resume_data.get("address"): contact_parts.append(resume_data.get("address"))
        if resume_data.get("linkedin"): contact_parts.append(resume_data.get("linkedin"))
        if resume_data.get("github"): contact_parts.append(resume_data.get("github"))
        if resume_data.get("portfolio"): contact_parts.append(resume_data.get("portfolio"))

        if contact_parts:
            contact_str = " | ".join(contact_parts)
            elements.append(Paragraph(contact_str, contact_style))
        
        elements.append(Spacer(1, 8))
        elements.append(HRFlowable(width="100%", thickness=1.5, color=primary_color, spaceAfter=8, spaceBefore=2))

        # 2. Professional Summary
        summary = resume_data.get("summary")
        if summary:
            elements.append(Paragraph("PROFESSIONAL SUMMARY", section_heading_style))
            elements.append(Paragraph(summary, body_style))
            elements.append(Spacer(1, 6))

        # 3. Work Experience
        experience = resume_data.get("experience", [])
        if experience:
            elements.append(Paragraph("WORK EXPERIENCE", section_heading_style))
            for exp in experience:
                title = exp.get("title", "")
                company = exp.get("company", "")
                start = exp.get("start_date", "")
                end = exp.get("end_date", "Present") if not exp.get("current") else "Present"
                loc = exp.get("location", "")
                
                header_text = f"<b>{title}</b> — {company}"
                date_text = f"{start} – {end}" + (f" | {loc}" if loc else "")
                
                table_data = [[
                    Paragraph(header_text, item_title_style),
                    Paragraph(date_text, ParagraphStyle('RAlign', parent=subtitle_style, alignment=TA_RIGHT))
                ]]
                t = Table(table_data, colWidths=[380, 160])
                t.setStyle(TableStyle([
                    ('VALIGN', (0, 0), (-1, -1), 'TOP'),
                    ('LEFTPADDING', (0, 0), (-1, -1), 0),
                    ('RIGHTPADDING', (0, 0), (-1, -1), 0),
                    ('BOTTOMPADDING', (0, 0), (-1, -1), 2),
                    ('TOPPADDING', (0, 0), (-1, -1), 0),
                ]))
                elements.append(t)

                desc = exp.get("description")
                if desc:
                    elements.append(Paragraph(desc, body_style))
                
                highlights = exp.get("highlights", [])
                for h in highlights:
                    if h.strip():
                        elements.append(Paragraph(f"• {h.strip()}", bullet_style))
                elements.append(Spacer(1, 4))
            elements.append(Spacer(1, 4))

        # 4. Projects
        projects = resume_data.get("projects", [])
        if projects:
            elements.append(Paragraph("KEY PROJECTS", section_heading_style))
            for proj in projects:
                p_title = proj.get("title", "")
                tech = proj.get("tech_stack", "")
                desc = proj.get("description", "")
                link = proj.get("link", "")
                
                p_header = f"<b>{p_title}</b>" + (f" (<i>{tech}</i>)" if tech else "")
                elements.append(Paragraph(p_header, item_title_style))
                if desc:
                    elements.append(Paragraph(desc, body_style))
                highlights = proj.get("highlights", [])
                for h in highlights:
                    if h.strip():
                        elements.append(Paragraph(f"• {h.strip()}", bullet_style))
                elements.append(Spacer(1, 4))
            elements.append(Spacer(1, 4))

        # 5. Education
        education = resume_data.get("education", [])
        if education:
            elements.append(Paragraph("EDUCATION", section_heading_style))
            for edu in education:
                degree = edu.get("degree", "")
                institution = edu.get("institution", "")
                start = edu.get("start_date", "")
                end = edu.get("end_date", "")
                gpa = edu.get("gpa", "")

                header_text = f"<b>{degree}</b> — {institution}"
                date_text = f"{start} – {end}" if start or end else ""
                if gpa:
                    date_text += f" (GPA: {gpa})"

                table_data = [[
                    Paragraph(header_text, item_title_style),
                    Paragraph(date_text, ParagraphStyle('RAlignEdu', parent=subtitle_style, alignment=TA_RIGHT))
                ]]
                t = Table(table_data, colWidths=[380, 160])
                t.setStyle(TableStyle([
                    ('VALIGN', (0, 0), (-1, -1), 'TOP'),
                    ('LEFTPADDING', (0, 0), (-1, -1), 0),
                    ('RIGHTPADDING', (0, 0), (-1, -1), 0),
                    ('BOTTOMPADDING', (0, 0), (-1, -1), 2),
                ]))
                elements.append(t)
            elements.append(Spacer(1, 6))

        # 6. Skills
        skills = resume_data.get("skills", {})
        if isinstance(skills, dict):
            all_skills_flat = []
            for category, items in skills.items():
                if isinstance(items, list) and items:
                    all_skills_flat.append(f"<b>{category.capitalize()}:</b> {', '.join(items)}")
            if all_skills_flat:
                elements.append(Paragraph("SKILLS & COMPETENCIES", section_heading_style))
                for skill_line in all_skills_flat:
                    elements.append(Paragraph(skill_line, body_style))
                elements.append(Spacer(1, 6))

        # 7. Certifications & Achievements
        certs = resume_data.get("certifications", [])
        achievements = resume_data.get("achievements", [])
        if certs or achievements:
            elements.append(Paragraph("HONORS & CERTIFICATIONS", section_heading_style))
            for c in certs:
                c_name = c.get("name", "")
                issuer = c.get("issuer", "")
                date = c.get("date", "")
                elements.append(Paragraph(f"• <b>{c_name}</b> — {issuer} ({date})", bullet_style))
            for a in achievements:
                a_title = a.get("title", "")
                a_desc = a.get("description", "")
                elements.append(Paragraph(f"• <b>{a_title}</b>: {a_desc}", bullet_style))

        doc.build(elements)
        pdf_data = buffer.getvalue()
        buffer.close()
        return pdf_data

pdf_service = PDFService()
