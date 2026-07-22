"use client";

import { useEffect, useState } from "react";
import { useParams, useSearchParams } from "next/navigation";
import axios from "axios";

export default function ResumePreviewOnlyPage() {
  const { id } = useParams();
  const searchParams = useSearchParams();
  const [profile, setProfile] = useState<any>(null);
  
  const fontFamily = searchParams.get("font") || "'Times New Roman', Times, serif";
  const fontSize = searchParams.get("size") || "11pt";

  useEffect(() => {
    async function fetchProfile() {
      try {
        const res = await axios.get(`http://localhost:8000/api/profile/${id}`);
        setProfile(res.data);
      } catch (error) {
        console.error("Error fetching profile", error);
      }
    }
    if (id) fetchProfile();
  }, [id]);

  if (!profile) return <div className="p-8">Loading...</div>;

  // Helper to render bullet points from a block of text
  const renderBullets = (text: string) => {
    if (!text) return null;
    const items = text.split('\n').filter(i => i.trim() !== '' && i.trim() !== '•' && i.trim() !== '-');
    return (
      <ul className="list-disc ml-5 mt-1 space-y-1">
        {items.map((item, i) => (
          <li key={i}>{item.replace(/^[•-]\s*/, '')}</li>
        ))}
      </ul>
    );
  };

  return (
    <div 
      className="max-w-[850px] mx-auto bg-white text-black min-h-screen px-12 py-10"
      style={{ fontFamily, fontSize, lineHeight: "1.3" }}
    >
      <header className="text-center mb-4">
        <h1 className="font-bold mb-1" style={{ fontSize: "24pt" }}>
          {profile.contact_info?.first_name} {profile.contact_info?.last_name}
        </h1>
        <div className="flex justify-center flex-wrap gap-x-2 text-center" style={{ fontSize }}>
          {profile.contact_info?.location && <span>{profile.contact_info.location} |</span>}
          {profile.contact_info?.phone && <span>{profile.contact_info.phone} |</span>}
          {profile.contact_info?.email && (
            <a href={`mailto:${profile.contact_info.email}`} className="underline text-blue-800">
              {profile.contact_info.email}
            </a>
          )}
          {profile.contact_info?.linkedin_url && (
            <>
              <span>|</span>
              <a href={profile.contact_info.linkedin_url} className="underline text-blue-800">LinkedIn</a>
            </>
          )}
          {profile.contact_info?.github_url && (
            <>
              <span>|</span>
              <a href={profile.contact_info.github_url} className="underline text-blue-800">GitHub</a>
            </>
          )}
          {profile.contact_info?.portfolio_url && (
            <>
              <span>|</span>
              <a href={profile.contact_info.portfolio_url} className="underline text-blue-800">Portfolio</a>
            </>
          )}
        </div>
      </header>

      {/* Education */}
      {profile.education && profile.education.length > 0 && (
        <section className="mb-4">
          <h2 className="font-bold uppercase border-b border-black mb-2" style={{ fontSize: "1.1em" }}>Education</h2>
          {profile.education.map((edu: any, idx: number) => (
            <div key={idx} className="mb-2">
              <div className="flex justify-between items-baseline font-bold">
                <span>{edu.institution}</span>
                <span className="font-normal italic">{edu.location}</span>
              </div>
              <div className="flex justify-between items-baseline">
                <span className="italic">{edu.degree} in {edu.field_of_study}{edu.gpa ? `, GPA: ${edu.gpa}` : ''}</span>
                <span className="italic">{edu.start_date ? `${edu.start_date} - ` : ''}{edu.end_date}</span>
              </div>
            </div>
          ))}
        </section>
      )}

      {/* Experience */}
      {profile.experience && profile.experience.length > 0 && (
        <section className="mb-4">
          <h2 className="font-bold uppercase border-b border-black mb-2" style={{ fontSize: "1.1em" }}>Experience</h2>
          {profile.experience.map((exp: any, idx: number) => (
            <div key={idx} className="mb-2">
              <div className="flex justify-between items-baseline font-bold">
                <span>{exp.role}</span>
                <span className="font-normal italic">{exp.start_date} - {exp.end_date}</span>
              </div>
              <div className="flex justify-between items-baseline mb-1">
                <span className="italic">{exp.company}</span>
                <span className="italic">{exp.location}</span>
              </div>
              {renderBullets(exp.description)}
            </div>
          ))}
        </section>
      )}

      {/* Projects */}
      {profile.projects && profile.projects.length > 0 && (
        <section className="mb-4">
          <h2 className="font-bold uppercase border-b border-black mb-2" style={{ fontSize: "1.1em" }}>Projects</h2>
          {profile.projects.map((proj: any, idx: number) => (
            <div key={idx} className="mb-2">
              <div className="flex justify-between items-baseline font-bold">
                <span>
                  {proj.title}
                  {proj.live_url && <span className="font-normal italic text-sm"> | <a href={proj.live_url} className="underline text-blue-800">Live</a></span>}
                  {proj.github_url && <span className="font-normal italic text-sm"> | <a href={proj.github_url} className="underline text-blue-800">GitHub.</a></span>}
                </span>
                <span className="font-normal italic">{proj.start_date ? `${proj.start_date} - ` : ''}{proj.end_date}</span>
              </div>
              {renderBullets(proj.description)}
            </div>
          ))}
        </section>
      )}

      {/* Skills */}
      {profile.skills && profile.skills.length > 0 && (
        <section className="mb-4">
          <h2 className="font-bold uppercase border-b border-black mb-2" style={{ fontSize: "1.1em" }}>Technical Skills</h2>
          {profile.skills.map((skill: any, idx: number) => (
            <div key={idx} className="mb-1">
              <span className="font-bold">{skill.category_name}: </span>
              <span>{skill.skills_list}</span>
            </div>
          ))}
        </section>
      )}
    </div>
  );
}
