import fitz  # PyMuPDF
import docx
import io
import logging

logger = logging.getLogger(__name__)

class ParserService:
    @staticmethod
    def extract_text_from_pdf(file_bytes: bytes) -> str:
        try:
            doc = fitz.open(stream=file_bytes, filetype="pdf")
            text = ""
            for page in doc:
                text += page.get_text("text") + "\n"
            return text.strip()
        except Exception as e:
            logger.error(f"Error parsing PDF file: {e}")
            raise ValueError(f"Could not parse PDF file: {str(e)}")

    @staticmethod
    def extract_text_from_docx(file_bytes: bytes) -> str:
        try:
            doc_file = io.BytesIO(file_bytes)
            doc = docx.Document(doc_file)
            full_text = []
            for para in doc.paragraphs:
                if para.text:
                    full_text.append(para.text)
            for table in doc.tables:
                for row in table.rows:
                    row_text = [cell.text.strip() for cell in row.cells if cell.text.strip()]
                    if row_text:
                        full_text.append(" | ".join(row_text))
            return "\n".join(full_text).strip()
        except Exception as e:
            logger.error(f"Error parsing DOCX file: {e}")
            raise ValueError(f"Could not parse DOCX file: {str(e)}")

    @classmethod
    def parse_file(cls, filename: str, file_bytes: bytes) -> str:
        ext = filename.lower().split('.')[-1]
        if ext == 'pdf':
            return cls.extract_text_from_pdf(file_bytes)
        elif ext in ['docx', 'doc']:
            return cls.extract_text_from_docx(file_bytes)
        else:
            raise ValueError("Unsupported file format. Please upload PDF or DOCX.")

parser_service = ParserService()
