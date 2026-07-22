"use client";

import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import axios from "axios";
import { useForm } from "react-hook-form";
import { Save, ArrowRight } from "lucide-react";

export default function ProfilePage() {
  const { id } = useParams();
  const router = useRouter();
  const [profile, setProfile] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  // Form for Contact Info
  const { register: registerContact, handleSubmit: handleSubmitContact, reset: resetContact } = useForm();

  useEffect(() => {
    async function fetchProfile() {
      try {
        const res = await axios.get(`http://localhost:8000/api/profile/${id}`);
        setProfile(res.data);
        resetContact(res.data.contact_info);
      } catch (error) {
        console.error("Error fetching profile", error);
      } finally {
        setLoading(false);
      }
    }
    if (id) fetchProfile();
  }, [id, resetContact]);

  const onSubmitContact = async (data: any) => {
    try {
      await axios.put(`http://localhost:8000/api/profile/${id}/contact`, data);
      alert("Contact info saved.");
    } catch (error) {
      console.error(error);
    }
  };

  if (loading) return <div className="p-24 text-center font-mono uppercase tracking-widest text-text-caption">Loading profile...</div>;
  if (!profile) return <div className="p-24 text-center">Profile not found.</div>;

  return (
    <div className="container mx-auto px-6 py-12 max-w-5xl flex">
      {/* Sidebar / Scroll Spy (Simplified) */}
      <aside className="w-64 hidden lg:block sticky top-32 h-fit pr-12">
        <nav className="space-y-6 font-mono text-xs uppercase tracking-widest text-text-caption">
          <a href="#contact" className="block hover:text-accent transition-hover">— 01 / Contact</a>
          <a href="#education" className="block hover:text-accent transition-hover">— 02 / Education</a>
          <a href="#experience" className="block hover:text-accent transition-hover">— 03 / Experience</a>
          <a href="#projects" className="block hover:text-accent transition-hover">— 04 / Projects</a>
          <a href="#skills" className="block hover:text-accent transition-hover">— 05 / Skills</a>
        </nav>

        <button 
          onClick={() => router.push(`/resume/${id}`)}
          className="mt-16 flex items-center space-x-2 text-text-primary hover:text-accent transition-hover font-mono text-xs uppercase tracking-widest"
        >
          <span>Preview Resume</span>
          <ArrowRight className="w-4 h-4" />
        </button>
      </aside>

      {/* Main Content */}
      <div className="flex-1 space-y-24">
        {/* Section 01: Contact */}
        <section id="contact" className="scroll-mt-32">
          <div className="flex items-baseline space-x-4 mb-10 border-b border-hairline pb-4">
            <span className="font-mono text-accent text-sm">01</span>
            <h2 className="font-serif text-3xl text-text-primary">Contact & Identity</h2>
          </div>
          
          <form onSubmit={handleSubmitContact(onSubmitContact)} className="space-y-8 bg-card border border-border-light rounded-[var(--radius-md)] p-8">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block font-mono text-xs uppercase tracking-widest text-text-caption mb-2">First Name</label>
                <input {...registerContact("first_name")} className="w-full bg-transparent border-b border-border-dark focus:border-accent outline-none py-2 text-text-primary font-body" />
              </div>
              <div>
                <label className="block font-mono text-xs uppercase tracking-widest text-text-caption mb-2">Last Name</label>
                <input {...registerContact("last_name")} className="w-full bg-transparent border-b border-border-dark focus:border-accent outline-none py-2 text-text-primary font-body" />
              </div>
              <div>
                <label className="block font-mono text-xs uppercase tracking-widest text-text-caption mb-2">Email</label>
                <input {...registerContact("email")} className="w-full bg-transparent border-b border-border-dark focus:border-accent outline-none py-2 text-text-primary font-body" />
              </div>
              <div>
                <label className="block font-mono text-xs uppercase tracking-widest text-text-caption mb-2">Phone</label>
                <input {...registerContact("phone")} className="w-full bg-transparent border-b border-border-dark focus:border-accent outline-none py-2 text-text-primary font-body" />
              </div>
              <div className="md:col-span-2">
                <label className="block font-mono text-xs uppercase tracking-widest text-text-caption mb-2">Location</label>
                <input {...registerContact("location")} className="w-full bg-transparent border-b border-border-dark focus:border-accent outline-none py-2 text-text-primary font-body" />
              </div>
            </div>
            
            <div className="flex justify-end">
              <button type="submit" className="flex items-center space-x-2 bg-text-primary text-cream px-6 py-2 rounded-[var(--radius-sm)] font-mono text-xs uppercase tracking-widest hover:bg-text-secondary transition-hover">
                <Save className="w-4 h-4" />
                <span>Save Contact</span>
              </button>
            </div>
          </form>
        </section>

        {/* Section 02: Education */}
        <section id="education" className="scroll-mt-32">
          <div className="flex items-baseline space-x-4 mb-10 border-b border-hairline pb-4">
            <span className="font-mono text-accent text-sm">02</span>
            <h2 className="font-serif text-3xl text-text-primary">Education</h2>
          </div>
          <div className="space-y-4">
            {profile.education?.length === 0 && <p className="text-text-caption font-mono text-xs">No education entries found.</p>}
            {profile.education?.map((edu: any, idx: number) => (
              <div key={idx} className="bg-card border border-border-light rounded-[var(--radius-md)] p-6">
                <h3 className="font-serif text-xl">{edu.institution}</h3>
                <p className="font-mono text-xs text-text-secondary mt-1">{edu.degree} in {edu.field_of_study}</p>
                <p className="font-mono text-xs text-text-caption mt-2">{edu.start_date} - {edu.end_date}</p>
              </div>
            ))}
          </div>
        </section>
        
        {/* Section 03: Experience */}
        <section id="experience" className="scroll-mt-32">
          <div className="flex items-baseline space-x-4 mb-10 border-b border-hairline pb-4">
            <span className="font-mono text-accent text-sm">03</span>
            <h2 className="font-serif text-3xl text-text-primary">Experience</h2>
          </div>
          <div className="space-y-4">
            {profile.experience?.length === 0 && <p className="text-text-caption font-mono text-xs">No experience entries found.</p>}
            {profile.experience?.map((exp: any, idx: number) => (
              <div key={idx} className="bg-card border border-border-light rounded-[var(--radius-md)] p-6">
                <h3 className="font-serif text-xl">{exp.role} at {exp.company}</h3>
                <p className="font-mono text-xs text-text-caption mt-2 mb-4">{exp.start_date} - {exp.end_date}</p>
                <div className="text-sm whitespace-pre-wrap">{exp.description}</div>
              </div>
            ))}
          </div>
        </section>

        {/* Section 04: Projects */}
        <section id="projects" className="scroll-mt-32">
          <div className="flex items-baseline space-x-4 mb-10 border-b border-hairline pb-4">
            <span className="font-mono text-accent text-sm">04</span>
            <h2 className="font-serif text-3xl text-text-primary">Projects</h2>
          </div>
          <div className="space-y-4">
            {profile.projects?.length === 0 && <p className="text-text-caption font-mono text-xs">No project entries found.</p>}
            {profile.projects?.map((proj: any, idx: number) => (
              <div key={idx} className="bg-card border border-border-light rounded-[var(--radius-md)] p-6">
                <h3 className="font-serif text-xl">{proj.title}</h3>
                <p className="font-mono text-xs text-text-caption mt-2 mb-4">{proj.start_date} - {proj.end_date}</p>
                <div className="text-sm whitespace-pre-wrap">{proj.description}</div>
              </div>
            ))}
          </div>
        </section>

        {/* Section 05: Skills */}
        <section id="skills" className="scroll-mt-32">
          <div className="flex items-baseline space-x-4 mb-10 border-b border-hairline pb-4">
            <span className="font-mono text-accent text-sm">05</span>
            <h2 className="font-serif text-3xl text-text-primary">Skills</h2>
          </div>
          <div className="space-y-4">
            {profile.skills?.length === 0 && <p className="text-text-caption font-mono text-xs">No skills found.</p>}
            {profile.skills?.map((skill: any, idx: number) => (
              <div key={idx} className="bg-card border border-border-light rounded-[var(--radius-md)] p-6">
                <h3 className="font-serif text-xl capitalize mb-2">{skill.category_name}</h3>
                <div className="flex flex-wrap gap-2">
                  {skill.skills_list.split(',').map((s: string, sIdx: number) => (
                    <span key={sIdx} className="bg-accent/10 text-accent font-mono text-xs px-3 py-1 rounded-full">
                      {s.trim()}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
