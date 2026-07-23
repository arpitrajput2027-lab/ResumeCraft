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

# --- Education Endpoints ---
@router.post("/{resume_id}/education")
def create_education(resume_id: int, edu_data: dict, session: Session = Depends(get_session)):
    new_edu = EducationEntry(resume_id=resume_id, **edu_data)
    session.add(new_edu)
    session.commit()
    session.refresh(new_edu)
    return new_edu

@router.put("/{resume_id}/education/{edu_id}")
def update_education(resume_id: int, edu_id: int, edu_data: dict, session: Session = Depends(get_session)):
    edu = session.get(EducationEntry, edu_id)
    if not edu or edu.resume_id != resume_id:
        raise HTTPException(status_code=404, detail="Education entry not found")
    
    for key, value in edu_data.items():
        setattr(edu, key, value)
    
    session.add(edu)
    session.commit()
    return {"message": "Education updated"}

@router.delete("/{resume_id}/education/{edu_id}")
def delete_education(resume_id: int, edu_id: int, session: Session = Depends(get_session)):
    edu = session.get(EducationEntry, edu_id)
    if not edu or edu.resume_id != resume_id:
        raise HTTPException(status_code=404, detail="Education entry not found")
    session.delete(edu)
    session.commit()
    return {"message": "Education deleted"}

# --- Experience Endpoints ---
@router.post("/{resume_id}/experience")
def create_experience(resume_id: int, exp_data: dict, session: Session = Depends(get_session)):
    new_exp = ExperienceEntry(resume_id=resume_id, **exp_data)
    session.add(new_exp)
    session.commit()
    session.refresh(new_exp)
    return new_exp

@router.put("/{resume_id}/experience/{exp_id}")
def update_experience(resume_id: int, exp_id: int, exp_data: dict, session: Session = Depends(get_session)):
    exp = session.get(ExperienceEntry, exp_id)
    if not exp or exp.resume_id != resume_id:
        raise HTTPException(status_code=404, detail="Experience entry not found")
    for key, value in exp_data.items():
        setattr(exp, key, value)
    session.add(exp)
    session.commit()
    return {"message": "Experience updated"}

@router.delete("/{resume_id}/experience/{exp_id}")
def delete_experience(resume_id: int, exp_id: int, session: Session = Depends(get_session)):
    exp = session.get(ExperienceEntry, exp_id)
    if not exp or exp.resume_id != resume_id:
        raise HTTPException(status_code=404, detail="Experience entry not found")
    session.delete(exp)
    session.commit()
    return {"message": "Experience deleted"}

# --- Project Endpoints ---
@router.post("/{resume_id}/projects")
def create_project(resume_id: int, proj_data: dict, session: Session = Depends(get_session)):
    new_proj = ProjectEntry(resume_id=resume_id, **proj_data)
    session.add(new_proj)
    session.commit()
    session.refresh(new_proj)
    return new_proj

@router.put("/{resume_id}/projects/{proj_id}")
def update_project(resume_id: int, proj_id: int, proj_data: dict, session: Session = Depends(get_session)):
    proj = session.get(ProjectEntry, proj_id)
    if not proj or proj.resume_id != resume_id:
        raise HTTPException(status_code=404, detail="Project entry not found")
    for key, value in proj_data.items():
        setattr(proj, key, value)
    session.add(proj)
    session.commit()
    return {"message": "Project updated"}

@router.delete("/{resume_id}/projects/{proj_id}")
def delete_project(resume_id: int, proj_id: int, session: Session = Depends(get_session)):
    proj = session.get(ProjectEntry, proj_id)
    if not proj or proj.resume_id != resume_id:
        raise HTTPException(status_code=404, detail="Project entry not found")
    session.delete(proj)
    session.commit()
    return {"message": "Project deleted"}

# --- Skill Endpoints ---
@router.post("/{resume_id}/skills")
def create_skill(resume_id: int, skill_data: dict, session: Session = Depends(get_session)):
    new_skill = SkillCategory(resume_id=resume_id, **skill_data)
    session.add(new_skill)
    session.commit()
    session.refresh(new_skill)
    return new_skill

@router.put("/{resume_id}/skills/{skill_id}")
def update_skill(resume_id: int, skill_id: int, skill_data: dict, session: Session = Depends(get_session)):
    skill = session.get(SkillCategory, skill_id)
    if not skill or skill.resume_id != resume_id:
        raise HTTPException(status_code=404, detail="Skill category not found")
    for key, value in skill_data.items():
        setattr(skill, key, value)
    session.add(skill)
    session.commit()
    return {"message": "Skill updated"}

@router.delete("/{resume_id}/skills/{skill_id}")
def delete_skill(resume_id: int, skill_id: int, session: Session = Depends(get_session)):
    skill = session.get(SkillCategory, skill_id)
    if not skill or skill.resume_id != resume_id:
        raise HTTPException(status_code=404, detail="Skill category not found")
    session.delete(skill)
    session.commit()
    return {"message": "Skill deleted"}
