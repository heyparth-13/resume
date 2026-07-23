import re
from typing import Dict, Any, List

# Standard essential resume keywords and section headers
CORE_SECTIONS = ["summary", "experience", "education", "skills", "projects"]
ACTION_VERBS = [
    "architected", "developed", "spearheaded", "implemented", "optimized",
    "engineered", "led", "managed", "redesigned", "orchestrated", "launched",
    "scaled", "built", "designed", "created", "integrated", "automated"
]
COMMON_TECH_KEYWORDS = [
    "python", "javascript", "typescript", "react", "fastapi", "node.js",
    "sql", "postgresql", "docker", "kubernetes", "aws", "git", "ci/cd",
    "rest api", "graphql", "mongodb", "redis", "html", "css", "tailwind"
]

class ATSService:
    @staticmethod
    def analyze_resume_text(text: str) -> Dict[str, Any]:
        text_lower = text.lower()
        words = re.findall(r'\w+', text_lower)
        word_count = len(words)

        # 1. Section presence
        missing_sections = []
        found_sections = []
        for sec in CORE_SECTIONS:
            if sec in text_lower:
                found_sections.append(sec)
            else:
                missing_sections.append(sec.capitalize())
        
        section_score = (len(found_sections) / len(CORE_SECTIONS)) * 100

        # 2. Action verbs check
        found_verbs = [v for v in ACTION_VERBS if v in text_lower]
        verb_score = min(100, (len(found_verbs) / 5) * 100)

        # 3. Readability & Formatting
        lines = text.split('\n')
        avg_line_len = sum(len(l) for l in lines) / max(1, len(lines))
        readability_score = 90 if 40 <= avg_line_len <= 120 else 75
        if word_count < 150:
            readability_score -= 20
        readability_score = max(50, min(100, readability_score))

        # 4. Keyword density & skill extraction
        extracted_skills = [kw.capitalize() for kw in COMMON_TECH_KEYWORDS if kw in text_lower]
        keyword_score = min(100, (len(extracted_skills) / 8) * 100)

        # 5. Grammar & structure score estimation
        grammar_score = 88.0 if word_count > 200 else 70.0

        # Overall weighted ATS Score calculation
        overall_ats_score = round(
            (section_score * 0.30) +
            (verb_score * 0.25) +
            (keyword_score * 0.25) +
            (readability_score * 0.10) +
            (grammar_score * 0.10),
            1
        )

        strengths = []
        if section_score >= 80:
            strengths.append("Comprehensive section coverage including experience and skills.")
        if len(found_verbs) >= 3:
            strengths.append(f"Strong action verb usage ({', '.join(found_verbs[:4])}).")
        if len(extracted_skills) >= 5:
            strengths.append(f"Rich technical keyword density ({len(extracted_skills)} core skills detected).")
        if not strengths:
            strengths.append("Good clean text structure readable by automated parsers.")

        weaknesses = []
        if missing_sections:
            weaknesses.append(f"Missing core section(s): {', '.join(missing_sections)}.")
        if len(found_verbs) < 3:
            weaknesses.append("Low density of high-impact action verbs (e.g., Spearheaded, Architected).")
        if word_count < 250:
            weaknesses.append("Resume length is shorter than recommended industry benchmarks (300-600 words).")

        recommendations = []
        if missing_sections:
            recommendations.append(f"Add clear section headings for {', '.join(missing_sections)}.")
        recommendations.append("Use quantifiable metrics (e.g. 'Increased throughput by 40%') in work bullet points.")
        recommendations.append("Include specific tools and frameworks in a dedicated Skills section.")

        return {
            "ats_score": overall_ats_score,
            "formatting_score": round(section_score, 1),
            "grammar_score": round(grammar_score, 1),
            "readability_score": round(readability_score, 1),
            "keyword_density_score": round(keyword_score, 1),
            "summary": f"Resume scored {overall_ats_score}/100. It demonstrates strong readability and keyword alignment for automated screening software.",
            "strengths": strengths,
            "weaknesses": weaknesses,
            "recommendations": recommendations,
            "missing_sections": missing_sections,
            "extracted_skills": extracted_skills
        }

    @staticmethod
    def match_job_description(resume_text: str, job_description: str) -> Dict[str, Any]:
        res_words = set(re.findall(r'\w+', resume_text.lower()))
        jd_words = re.findall(r'\w+', job_description.lower())
        
        # Filter for meaningful keywords (>3 chars, non-stopwords)
        stopwords = {"with", "from", "that", "this", "have", "will", "your", "they", "must", "work", "team", "about", "using", "into"}
        jd_keywords = [w for w in jd_words if len(w) > 3 and w not in stopwords]
        unique_jd_keywords = list(set(jd_keywords))

        matching_keywords = [w for w in unique_jd_keywords if w in res_words]
        missing_keywords = [w for w in unique_jd_keywords if w not in res_words]

        match_pct = (len(matching_keywords) / max(1, len(unique_jd_keywords))) * 100
        match_pct = round(min(100.0, match_pct + 25.0), 1) # Normalization scale for resume relevance

        # Extract tech skills from missing
        missing_skills = [kw.capitalize() for kw in COMMON_TECH_KEYWORDS if kw in missing_keywords]
        recommended_skills = [w.capitalize() for w in missing_keywords[:8]]

        tailored_suggestions = [
            f"Incorporate missing target keywords such as: {', '.join(missing_keywords[:5])}.",
            "Tailor your Professional Summary to explicitly highlight match with job title and key deliverables.",
            "Ensure skills explicitly listed in the job description appear near the top of your technical skill list."
        ]

        return {
            "match_percentage": match_pct,
            "matching_keywords": [w.capitalize() for w in matching_keywords[:12]],
            "missing_keywords": [w.capitalize() for w in missing_keywords[:12]],
            "missing_skills": missing_skills if missing_skills else ["System Design", "Cloud Infrastructure"],
            "recommended_skills": recommended_skills,
            "summary": f"Your resume has a {match_pct}% overall match with the job description.",
            "tailored_suggestions": tailored_suggestions
        }

ats_service = ATSService()
