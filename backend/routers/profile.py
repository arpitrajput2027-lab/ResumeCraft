from fastapi import APIRouter, Depends, HTTPException
from sqlmodel import Session, select
from database import get_session
from models import ResumeProfile, ContactInfo, EducationEntry, ExperienceEntry, ProjectEntry, SkillCategory

router = APIRouter()

@router.get("/{resume_id}")
def get_profile(resume_id: int, session: Session = Depends(get_session)):
    resume = session.get(ResumeProfile, resume_id)
    if not resume:
        raise HTTPException(status_code=404, detail="Resume profile not found")
        
    return {
        "id": resume.id,
        "contact_info": resume.contact_info,
        "education": resume.education_entries,
        "experience": resume.experience_entries,
        "projects": resume.project_entries,
        "skills": resume.skills
    }

# Update Contact Info
@router.put("/{resume_id}/contact")
def update_contact(resume_id: int, contact_data: dict, session: Session = Depends(get_session)):
    statement = select(ContactInfo).where(ContactInfo.resume_id == resume_id)
    contact = session.exec(statement).first()
    if not contact:
        raise HTTPException(status_code=404, detail="Contact info not found")
        
    for key, value in contact_data.items():
        setattr(contact, key, value)
        
    session.add(contact)
    session.commit()
    return {"message": "Contact updated"}

# For other sections, similar CRUD operations can be added here
# e.g., POST/PUT/DELETE for Education, Experience, Projects, Skills
