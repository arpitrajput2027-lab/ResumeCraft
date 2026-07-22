from sqlmodel import SQLModel, Field, Relationship
from typing import List, Optional

class ResumeProfile(SQLModel, table=True):
    id: Optional[int] = Field(default=None, primary_key=True)
    file_path: Optional[str] = None # Path to uploaded PDF
    
    # Relationships
    contact_info: Optional["ContactInfo"] = Relationship(back_populates="resume")
    education_entries: List["EducationEntry"] = Relationship(back_populates="resume")
    experience_entries: List["ExperienceEntry"] = Relationship(back_populates="resume")
    project_entries: List["ProjectEntry"] = Relationship(back_populates="resume")
    skills: List["SkillCategory"] = Relationship(back_populates="resume")

class ContactInfo(SQLModel, table=True):
    id: Optional[int] = Field(default=None, primary_key=True)
    resume_id: int = Field(foreign_key="resumeprofile.id")
    resume: ResumeProfile = Relationship(back_populates="contact_info")
    
    first_name: str
    last_name: str
    email: str
    phone: Optional[str] = None
    linkedin_url: Optional[str] = None
    github_url: Optional[str] = None
    portfolio_url: Optional[str] = None
    location: Optional[str] = None

class EducationEntry(SQLModel, table=True):
    id: Optional[int] = Field(default=None, primary_key=True)
    resume_id: int = Field(foreign_key="resumeprofile.id")
    resume: ResumeProfile = Relationship(back_populates="education_entries")
    
    institution: str
    degree: str
    field_of_study: Optional[str] = None
    start_date: Optional[str] = None
    end_date: Optional[str] = None
    gpa: Optional[str] = None
    location: Optional[str] = None

class ExperienceEntry(SQLModel, table=True):
    id: Optional[int] = Field(default=None, primary_key=True)
    resume_id: int = Field(foreign_key="resumeprofile.id")
    resume: ResumeProfile = Relationship(back_populates="experience_entries")
    
    company: str
    role: str
    start_date: Optional[str] = None
    end_date: Optional[str] = None
    location: Optional[str] = None
    description: str = "" # Can be bullet points separated by newlines

class ProjectEntry(SQLModel, table=True):
    id: Optional[int] = Field(default=None, primary_key=True)
    resume_id: int = Field(foreign_key="resumeprofile.id")
    resume: ResumeProfile = Relationship(back_populates="project_entries")
    
    title: str
    description: str = ""
    start_date: Optional[str] = None
    end_date: Optional[str] = None
    live_url: Optional[str] = None
    github_url: Optional[str] = None

class SkillCategory(SQLModel, table=True):
    id: Optional[int] = Field(default=None, primary_key=True)
    resume_id: int = Field(foreign_key="resumeprofile.id")
    resume: ResumeProfile = Relationship(back_populates="skills")
    
    category_name: str
    skills_list: str # Comma separated list of skills
