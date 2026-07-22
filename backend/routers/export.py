import os
from fastapi import APIRouter, BackgroundTasks
from fastapi.responses import FileResponse
from render import render_resume_to_pdf
import uuid

router = APIRouter()

@router.get("/{resume_id}")
async def export_resume_pdf(resume_id: int):
    # In a real scenario, you might want to pass query params for fonts
    # Assuming frontend preview URL is http://localhost:3000/resume/preview/{resume_id}
    # For now, we will just use a generic url
    url = f"http://localhost:3000/resume/preview/{resume_id}"
    
    filename = f"resume_export_{resume_id}_{uuid.uuid4().hex[:8]}.pdf"
    output_path = os.path.join("exports", filename)
    
    await render_resume_to_pdf(url, output_path)
    
    return FileResponse(
        path=output_path,
        filename=f"Resume_{resume_id}.pdf",
        media_type="application/pdf"
    )
