import os
import shutil
from fastapi import APIRouter, UploadFile, File, Depends, HTTPException
from sqlmodel import Session
from database import get_session
from models import ResumeProfile, ContactInfo, EducationEntry, ExperienceEntry, ProjectEntry, SkillCategory
from parsing import extract_text_from_pdf
from llm_service import extract_resume_data

router = APIRouter()

@router.post("")
async def upload_resume(file: UploadFile = File(...), session: Session = Depends(get_session)):
    if not file.filename.endswith(".pdf"):
        raise HTTPException(status_code=400, detail="Only PDF files are supported.")
        
    # Save the file locally
    file_path = os.path.join("uploads", file.filename)
    with open(file_path, "wb") as buffer:
        shutil.copyfileobj(file.file, buffer)
        
    # Extract raw text
    raw_text = extract_text_from_pdf(file_path)
    if not raw_text or not raw_text.strip():
        raise HTTPException(
            status_code=400, 
            detail="Failed to extract text. Make sure your PDF is a text-based document, not a scanned image."
        )
        
    # Extract structured data using LLM
    try:
        structured_data = extract_resume_data(raw_text)
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"LLM extraction failed: {str(e)}")
        
    # Save to SQLite
    resume = ResumeProfile(file_path=file_path)
    session.add(resume)
    session.commit()
    session.refresh(resume)
    
    # Save Contact Info
    contact = ContactInfo(
        resume_id=resume.id,
        first_name=structured_data.contact_info.first_name,
        last_name=structured_data.contact_info.last_name,
        email=structured_data.contact_info.email,
        phone=structured_data.contact_info.phone,
        linkedin_url=structured_data.contact_info.linkedin_url,
        github_url=structured_data.contact_info.github_url,
        portfolio_url=structured_data.contact_info.portfolio_url,
        location=structured_data.contact_info.location
    )
    session.add(contact)
    
    # Save Education
    for edu in structured_data.education:
        session.add(EducationEntry(
            resume_id=resume.id,
            institution=edu.institution,
            degree=edu.degree,
            field_of_study=edu.field_of_study,
            start_date=edu.start_date,
            end_date=edu.end_date,
            gpa=edu.gpa,
            location=edu.location
        ))
        
    # Save Experience
    for exp in structured_data.experience:
        session.add(ExperienceEntry(
            resume_id=resume.id,
            company=exp.company,
            role=exp.role,
            start_date=exp.start_date,
            end_date=exp.end_date,
            location=exp.location,
            description=exp.description
        ))
        
    # Save Projects
    for proj in structured_data.projects:
        session.add(ProjectEntry(
            resume_id=resume.id,
            title=proj.title,
            description=proj.description,
            start_date=proj.start_date,
            end_date=proj.end_date,
            live_url=proj.live_url,
            github_url=proj.github_url
        ))
        
    # Save Skills
    for skill in structured_data.skills:
        session.add(SkillCategory(
            resume_id=resume.id,
            category_name=skill.category_name,
            skills_list=skill.skills_list
        ))
        
    session.commit()
    
    return {"message": "Resume processed successfully", "resume_id": resume.id}
