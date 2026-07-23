"use client";

import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import axios from "axios";
import { useForm } from "react-hook-form";
import { Save, ArrowRight, Pencil, FileText } from "lucide-react";

import ProjectModal from "@/components/modals/ProjectModal";
import EducationModal from "@/components/modals/EducationModal";
import ExperienceModal from "@/components/modals/ExperienceModal";
import SkillModal from "@/components/modals/SkillModal";

export default function ProfilePage() {
  const { id } = useParams();
  const router = useRouter();
  const [profile, setProfile] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  // Modal states
  const [isProjectModalOpen, setIsProjectModalOpen] = useState(false);
  const [isEducationModalOpen, setIsEducationModalOpen] = useState(false);
  const [isExperienceModalOpen, setIsExperienceModalOpen] = useState(false);
  const [isSkillModalOpen, setIsSkillModalOpen] = useState(false);

  // Form for Contact Info
  const { register: registerContact, handleSubmit: handleSubmitContact, reset: resetContact } = useForm();

  const fetchProfile = async () => {
    try {
      const res = await axios.get(`http://localhost:8000/api/profile/${id}`);
      setProfile(res.data);
      resetContact(res.data.contact_info);
    } catch (error) {
      console.error("Error fetching profile", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (id) fetchProfile();
  }, [id, resetContact]);

  const onSubmitContact = async (data: any) => {
    try {
      await axios.put(`http://localhost:8000/api/profile/${id}/contact`, data);
      // alert("Contact info saved.");
    } catch (error) {
      console.error(error);
    }
  };

  if (loading) return <div className="p-24 text-center font-mono uppercase tracking-widest text-text-caption">Loading profile...</div>;
  if (!profile) return <div className="p-24 text-center">Profile not found.</div>;

  return (
    <div className="container mx-auto px-4 py-8 max-w-6xl">
      
      {/* Top Banner: Identity & Documents */}
      <div className="mb-12">
        <h2 className="text-xs font-semibold text-text-muted uppercase tracking-widest mb-4">Identity & Documents</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-card rounded-xl border border-border-light p-6 flex items-center justify-between shadow-sm">
            <div className="flex items-center space-x-4">
              <div className="w-12 h-12 bg-text-primary text-white flex items-center justify-center rounded-lg font-bold text-xl">
                {profile.contact_info?.first_name?.charAt(0)}{profile.contact_info?.last_name?.charAt(0)}
              </div>
              <div>
                <h3 className="font-semibold text-text-primary">{profile.contact_info?.first_name} {profile.contact_info?.last_name}</h3>
                <p className="text-xs text-text-muted mt-1 truncate max-w-[200px]">{profile.contact_info?.email}</p>
              </div>
            </div>
            <button className="text-xs font-medium text-text-muted hover:text-text-primary flex items-center space-x-1 transition-colors">
              <span>Edit</span>
              <ArrowRight className="w-3 h-3" />
            </button>
          </div>

          <div className="bg-card rounded-xl border border-border-light p-6 flex items-center justify-between shadow-sm cursor-pointer hover:border-accent/50 transition-colors" onClick={() => router.push(`/resume/${id}`)}>
            <div className="flex items-center space-x-4">
              <div className="w-10 h-10 bg-accent/10 text-accent flex items-center justify-center rounded-lg">
                <FileText className="w-5 h-5" />
              </div>
              <div>
                <h3 className="font-semibold text-text-primary">Resume</h3>
                <p className="text-xs text-text-muted mt-1">Wording, order and formatting</p>
              </div>
            </div>
            <button className="text-xs font-medium text-text-muted hover:text-text-primary flex items-center space-x-1 transition-colors">
              <span>Preview</span>
              <ArrowRight className="w-3 h-3" />
            </button>
          </div>
        </div>
      </div>

      {/* Main Layout Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* Left Column: Profile Details */}
        <div className="lg:col-span-2 space-y-6">
          <h2 className="text-xs font-semibold text-text-muted uppercase tracking-widest mb-2">Profile Details</h2>

          {/* Education Section */}
          <div className="bg-card rounded-xl border border-border-light p-6 shadow-sm">
            <div className="flex items-center justify-between mb-6">
              <h3 className="font-semibold text-lg text-text-primary flex items-center space-x-2">
                <span className="w-8 h-8 rounded-full bg-purple-100 flex items-center justify-center text-purple-600 text-sm">🎓</span>
                <span>Education</span>
              </h3>
              <button 
                onClick={() => setIsEducationModalOpen(true)}
                className="flex items-center space-x-2 px-3 py-1.5 rounded-md border border-border-light hover:bg-cream transition-colors text-sm font-medium text-text-secondary"
              >
                <Pencil className="w-4 h-4" />
                <span>Edit</span>
              </button>
            </div>
            
            <div className="space-y-6">
              {profile.education?.length === 0 && <p className="text-text-caption text-sm">No education entries found.</p>}
              {profile.education?.map((edu: any, idx: number) => (
                <div key={idx} className="flex space-x-4">
                  <div className="w-10 h-10 rounded-full bg-cream border border-border-light flex-shrink-0 flex items-center justify-center text-text-muted font-bold">
                    {edu.institution.charAt(0)}
                  </div>
                  <div>
                    <h4 className="font-medium text-text-primary">{edu.institution} {edu.location ? `, ${edu.location}` : ''}</h4>
                    <p className="text-sm text-text-secondary mt-0.5">{edu.degree} - {edu.field_of_study}</p>
                    <p className="text-xs text-text-caption mt-1">{edu.start_date} - {edu.end_date} {edu.gpa ? `• GPA: ${edu.gpa}` : ''}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Experience Section */}
          <div className="bg-card rounded-xl border border-border-light p-6 shadow-sm">
            <div className="flex items-center justify-between mb-6">
              <h3 className="font-semibold text-lg text-text-primary flex items-center space-x-2">
                <span className="w-8 h-8 rounded-full bg-blue-100 flex items-center justify-center text-blue-600 text-sm">💼</span>
                <span>Experience</span>
              </h3>
              <button 
                onClick={() => setIsExperienceModalOpen(true)}
                className="flex items-center space-x-2 px-3 py-1.5 rounded-md border border-border-light hover:bg-cream transition-colors text-sm font-medium text-text-secondary"
              >
                <Pencil className="w-4 h-4" />
                <span>Edit</span>
              </button>
            </div>
            
            <div className="space-y-6">
              {profile.experience?.length === 0 && <p className="text-text-caption text-sm">No experience entries found.</p>}
              {profile.experience?.map((exp: any, idx: number) => (
                <div key={idx} className="flex space-x-4">
                  <div className="w-10 h-10 rounded-full bg-cream border border-border-light flex-shrink-0 flex items-center justify-center text-text-muted font-bold">
                    {exp.company.charAt(0)}
                  </div>
                  <div>
                    <h4 className="font-medium text-text-primary">{exp.company} {exp.location ? `, ${exp.location}` : ''}</h4>
                    <p className="text-sm text-text-secondary mt-0.5">{exp.role}</p>
                    <p className="text-xs text-text-caption mt-1 mb-2">{exp.start_date} - {exp.end_date}</p>
                    <div className="text-sm text-text-secondary whitespace-pre-wrap">{exp.description}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Projects Section */}
          <div className="bg-card rounded-xl border border-border-light p-6 shadow-sm">
            <div className="flex items-center justify-between mb-6">
              <h3 className="font-semibold text-lg text-text-primary flex items-center space-x-2">
                <span className="w-8 h-8 rounded-full bg-orange-100 flex items-center justify-center text-orange-600 text-sm">🚀</span>
                <span>Projects</span>
              </h3>
              <button 
                onClick={() => setIsProjectModalOpen(true)}
                className="flex items-center space-x-2 px-3 py-1.5 rounded-md border border-border-light hover:bg-cream transition-colors text-sm font-medium text-text-secondary"
              >
                <Pencil className="w-4 h-4" />
                <span>Edit</span>
              </button>
            </div>
            
            <div className="space-y-6">
              {profile.projects?.length === 0 && <p className="text-text-caption text-sm">No project entries found.</p>}
              {profile.projects?.map((proj: any, idx: number) => (
                <div key={idx} className="border-l-2 border-border-light pl-4 ml-2">
                  <h4 className="font-medium text-text-primary flex items-center space-x-2">
                    <span>{proj.title}</span>
                    {proj.live_url && <a href={proj.live_url} target="_blank" className="text-xs text-accent hover:underline">Live Demo</a>}
                  </h4>
                  <p className="text-xs text-text-caption mt-1 mb-2">{proj.start_date} - {proj.end_date}</p>
                  <div className="text-sm text-text-secondary whitespace-pre-wrap">{proj.description}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Skills Section */}
          <div className="bg-card rounded-xl border border-border-light p-6 shadow-sm">
            <div className="flex items-center justify-between mb-6">
              <h3 className="font-semibold text-lg text-text-primary flex items-center space-x-2">
                <span className="w-8 h-8 rounded-full bg-green-100 flex items-center justify-center text-green-600 text-sm">⚙️</span>
                <span>Skills</span>
              </h3>
              <button 
                onClick={() => setIsSkillModalOpen(true)}
                className="flex items-center space-x-2 px-3 py-1.5 rounded-md border border-border-light hover:bg-cream transition-colors text-sm font-medium text-text-secondary"
              >
                <Pencil className="w-4 h-4" />
                <span>Edit</span>
              </button>
            </div>
            
            <div className="space-y-4">
              {profile.skills?.length === 0 && <p className="text-text-caption text-sm">No skills found.</p>}
              {profile.skills?.map((skill: any, idx: number) => (
                <div key={idx}>
                  <h4 className="text-sm font-medium text-text-primary capitalize mb-2">{skill.category_name}</h4>
                  <div className="flex flex-wrap gap-2">
                    {skill.skills_list.split(',').filter((s:string) => s.trim()).map((s: string, sIdx: number) => (
                      <span key={sIdx} className="bg-cream text-text-secondary border border-border-light text-xs px-3 py-1 rounded-md">
                        {s.trim()}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>

        </div>

        {/* Right Column: Settings / Contact Form */}
        <div className="space-y-6">
          <h2 className="text-xs font-semibold text-text-muted uppercase tracking-widest mb-2">Settings & Contact</h2>
          <div className="bg-card rounded-xl border border-border-light p-6 shadow-sm sticky top-6">
            <h3 className="font-medium text-text-primary mb-4 flex items-center justify-between">
              <span>Contact Information</span>
              <button 
                onClick={handleSubmitContact(onSubmitContact)}
                className="text-xs text-accent hover:text-accent/80 font-medium flex items-center space-x-1"
              >
                <Save className="w-3 h-3" />
                <span>Save</span>
              </button>
            </h3>
            <form className="space-y-4">
              <div>
                <label className="block text-xs text-text-caption mb-1">First Name</label>
                <input {...registerContact("first_name")} className="w-full bg-cream border border-border-light rounded-md px-3 py-1.5 text-sm focus:border-accent outline-none" />
              </div>
              <div>
                <label className="block text-xs text-text-caption mb-1">Last Name</label>
                <input {...registerContact("last_name")} className="w-full bg-cream border border-border-light rounded-md px-3 py-1.5 text-sm focus:border-accent outline-none" />
              </div>
              <div>
                <label className="block text-xs text-text-caption mb-1">Email</label>
                <input {...registerContact("email")} className="w-full bg-cream border border-border-light rounded-md px-3 py-1.5 text-sm focus:border-accent outline-none" />
              </div>
              <div>
                <label className="block text-xs text-text-caption mb-1">Phone</label>
                <input {...registerContact("phone")} className="w-full bg-cream border border-border-light rounded-md px-3 py-1.5 text-sm focus:border-accent outline-none" />
              </div>
              <div>
                <label className="block text-xs text-text-caption mb-1">Location</label>
                <input {...registerContact("location")} className="w-full bg-cream border border-border-light rounded-md px-3 py-1.5 text-sm focus:border-accent outline-none" />
              </div>
            </form>
          </div>
        </div>
      </div>

      {/* Modals */}
      <ProjectModal 
        isOpen={isProjectModalOpen} 
        onClose={() => setIsProjectModalOpen(false)} 
        resumeId={id as string} 
        initialProjects={profile.projects || []} 
        onSave={() => fetchProfile()} 
      />
      
      <EducationModal 
        isOpen={isEducationModalOpen} 
        onClose={() => setIsEducationModalOpen(false)} 
        resumeId={id as string} 
        initialEducation={profile.education || []} 
        onSave={() => fetchProfile()} 
      />
      
      <ExperienceModal 
        isOpen={isExperienceModalOpen} 
        onClose={() => setIsExperienceModalOpen(false)} 
        resumeId={id as string} 
        initialExperience={profile.experience || []} 
        onSave={() => fetchProfile()} 
      />
      
      <SkillModal 
        isOpen={isSkillModalOpen} 
        onClose={() => setIsSkillModalOpen(false)} 
        resumeId={id as string} 
        initialSkills={profile.skills || []} 
        onSave={() => fetchProfile()} 
      />

    </div>
  );
}

