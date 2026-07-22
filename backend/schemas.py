from pydantic import BaseModel, Field
from typing import List, Optional

class ContactInfoSchema(BaseModel):
    first_name: str = Field(description="First name of the applicant")
    last_name: str = Field(description="Last name of the applicant")
    email: str = Field(description="Email address")
    phone: Optional[str] = Field(None, description="Phone number")
    linkedin_url: Optional[str] = Field(None, description="LinkedIn profile URL")
    github_url: Optional[str] = Field(None, description="GitHub profile URL")
    portfolio_url: Optional[str] = Field(None, description="Portfolio or personal website URL")
    location: Optional[str] = Field(None, description="City, State, or Country of residence")

class EducationEntrySchema(BaseModel):
    institution: str = Field(description="Name of the university or school")
    degree: str = Field(description="Degree obtained, e.g., Bachelor of Science")
    field_of_study: Optional[str] = Field(None, description="Major or field of study")
    start_date: Optional[str] = Field(None, description="Start date (e.g., Aug 2018 or 2018)")
    end_date: Optional[str] = Field(None, description="End date (e.g., May 2022 or Present)")
    gpa: Optional[str] = Field(None, description="GPA if mentioned")
    location: Optional[str] = Field(None, description="Location of the institution")

class ExperienceEntrySchema(BaseModel):
    company: str = Field(description="Name of the company")
    role: str = Field(description="Job title or role")
    start_date: Optional[str] = Field(None, description="Start date")
    end_date: Optional[str] = Field(None, description="End date")
    location: Optional[str] = Field(None, description="Location of the job")
    description: str = Field(..., description="Details of responsibilities and achievements, separated by newlines if multiple bullet points")

class ProjectEntrySchema(BaseModel):
    title: str = Field(description="Title of the project")
    description: str = Field(..., description="Description and technical details of the project, separated by newlines if multiple bullet points")
    start_date: Optional[str] = Field(None, description="Start date")
    end_date: Optional[str] = Field(None, description="End date")
    live_url: Optional[str] = Field(None, description="URL where the project is deployed or live")
    github_url: Optional[str] = Field(None, description="GitHub URL for the project repository")

class SkillCategorySchema(BaseModel):
    category_name: str = Field(description="Category of skills, e.g., Programming Languages, Frameworks, Tools")
    skills_list: str = Field(description="Comma-separated list of skills in this category")

class ResumeExtractionSchema(BaseModel):
    contact_info: ContactInfoSchema
    education: List[EducationEntrySchema]
    experience: List[ExperienceEntrySchema]
    projects: List[ProjectEntrySchema]
    skills: List[SkillCategorySchema]
