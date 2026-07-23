"use client";

import { useEffect, useState, useRef } from "react";
import { useParams, useRouter } from "next/navigation";
import axios from "axios";
import { Download, Save, AlignLeft, AlignCenter, AlignJustify } from "lucide-react";
// We dynamically import html2pdf so it doesn't break SSR
import dynamic from 'next/dynamic';

export default function ResumeEditorPage() {
  const { id } = useParams();
  const router = useRouter();
  
  const [profile, setProfile] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  
  // Toolbar state
  const [font, setFont] = useState("'Times New Roman', Times, serif");
  const [size, setSize] = useState("11pt");
  const [alignment, setAlignment] = useState<"left" | "center" | "justify">("left");
  const [exporting, setExporting] = useState(false);
  const [saving, setSaving] = useState(false);

  const resumeRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    async function fetchProfile() {
      try {
        const res = await axios.get(`http://localhost:8000/api/profile/${id}`);
        setProfile(res.data);
      } catch (error) {
        console.error("Error fetching profile", error);
      } finally {
        setLoading(false);
      }
    }
    if (id) fetchProfile();
  }, [id]);

  const handleExport = async () => {
    if (!resumeRef.current) return;
    setExporting(true);
    try {
      const html2pdf = (await import('html2pdf.js')).default;
      const opt = {
        margin:       [0.5, 0.5, 0.5, 0.5],
        filename:     `Resume_${id}.pdf`,
        image:        { type: 'jpeg', quality: 0.98 },
        html2canvas:  { scale: 2, useCORS: true },
        jsPDF:        { unit: 'in', format: 'letter', orientation: 'portrait' }
      };
      await html2pdf().set(opt).from(resumeRef.current).save();
    } catch (error) {
      console.error("Export failed", error);
      alert("Failed to export PDF.");
    } finally {
      setExporting(false);
    }
  };

  const handleSave = async () => {
    setSaving(true);
    try {
      // Save Contact Info
      if (profile.contact_info) {
        await axios.put(`http://localhost:8000/api/profile/${id}/contact`, profile.contact_info);
      }
      
      // Save arrays: In a real app we'd track dirty state, but for MVP we just PUT all existing
      for (const edu of profile.education || []) {
        if (edu.id) await axios.put(`http://localhost:8000/api/profile/${id}/education/${edu.id}`, edu);
      }
      for (const exp of profile.experience || []) {
        if (exp.id) await axios.put(`http://localhost:8000/api/profile/${id}/experience/${exp.id}`, exp);
      }
      for (const proj of profile.projects || []) {
        if (proj.id) await axios.put(`http://localhost:8000/api/profile/${id}/projects/${proj.id}`, proj);
      }
      for (const skill of profile.skills || []) {
        if (skill.id) await axios.put(`http://localhost:8000/api/profile/${id}/skills/${skill.id}`, skill);
      }

      alert("Changes saved successfully!");
    } catch (error) {
      console.error("Error saving profile", error);
      alert("Failed to save changes.");
    } finally {
      setSaving(false);
    }
  };

  // --- Update Handlers ---
  const updateContact = (field: string, value: string) => {
    setProfile((prev: any) => ({ ...prev, contact_info: { ...prev.contact_info, [field]: value } }));
  };

  const updateArrayItem = (arrayName: string, index: number, field: string, value: string) => {
    setProfile((prev: any) => {
      const newArray = [...prev[arrayName]];
      newArray[index] = { ...newArray[index], [field]: value };
      return { ...prev, [arrayName]: newArray };
    });
  };

  const renderBullets = (text: string, arrayName: string, itemIndex: number, field: string) => {
    if (!text) return null;
    const items = text.split('\n').filter(i => i.trim() !== '' && i.trim() !== '•' && i.trim() !== '-');
    return (
      <ul className="list-disc ml-5 mt-1 space-y-1">
        {items.map((item, bulletIdx) => (
          <li 
            key={bulletIdx}
            contentEditable 
            suppressContentEditableWarning 
            onBlur={(e) => {
              const newBulletText = e.currentTarget.textContent || "";
              const newItems = [...items];
              if (newBulletText.trim() === "") {
                // If empty, remove the bullet
                newItems.splice(bulletIdx, 1);
              } else {
                newItems[bulletIdx] = newBulletText;
              }
              updateArrayItem(arrayName, itemIndex, field, newItems.join('\n'));
            }}
            className="focus:outline-none focus:bg-blue-50/50 editor-hover-area/50 rounded px-1 transition-colors"
          >
            {item.replace(/^[•-]\s*/, '')}
          </li>
        ))}
      </ul>
    );
  };

  if (loading) return <div className="p-24 text-center font-mono uppercase tracking-widest text-text-caption">Loading editor...</div>;
  if (!profile) return <div className="p-24 text-center">Profile not found.</div>;

  return (
    <div className="flex flex-col h-screen bg-[#f3f4f6]">
      {/* Top Navbar */}
      <nav className="bg-white border-b border-gray-200 px-6 py-4 flex items-center justify-between z-10 shadow-sm">
        <div className="font-serif text-xl font-bold italic text-text-primary">ProjectX</div>
        <div className="flex space-x-6 font-mono text-xs uppercase tracking-widest text-text-muted">
          <button onClick={() => router.push('/')} className="hover:text-text-primary transition-colors">Dashboard</button>
          <button onClick={() => router.push(`/profile/${id}`)} className="hover:text-text-primary transition-colors">Profile</button>
          <button className="text-accent font-semibold">Resume</button>
        </div>
      </nav>

      {/* Editor Sub-Header */}
      <div className="bg-white border-b border-gray-200 px-6 py-3 flex items-center justify-between z-10 shadow-sm sticky top-0">
        <div className="flex items-center space-x-3">
          <span className="font-mono text-accent text-xs">04</span>
          <h2 className="font-serif text-2xl text-text-primary">Resume Editor</h2>
        </div>
        
        <div className="flex items-center space-x-4">
          <div className="flex items-center space-x-2 bg-gray-50 px-3 py-1.5 rounded-md border border-gray-200">
            <span className="text-xs text-gray-500 font-medium mr-1">Template</span>
            <span className="text-sm font-semibold">Standard</span>
          </div>

          <div className="flex items-center space-x-3 bg-gray-50 px-3 py-1.5 rounded-md border border-gray-200">
            <select 
              className="bg-transparent text-sm outline-none text-text-secondary cursor-pointer"
              value={font}
              onChange={(e) => setFont(e.target.value)}
            >
              <option value="'Times New Roman', Times, serif">Times New Roman</option>
              <option value="Arial, sans-serif">Arial</option>
              <option value="Calibri, sans-serif">Calibri</option>
              <option value="Garamond, serif">Garamond</option>
              <option value="Georgia, serif">Georgia</option>
            </select>
            <div className="w-px h-4 bg-gray-300"></div>
            <select 
              className="bg-transparent text-sm outline-none text-text-secondary cursor-pointer"
              value={size}
              onChange={(e) => setSize(e.target.value)}
            >
              <option value="11pt">11pt</option>
              <option value="12pt">12pt</option>
              <option value="10pt">10pt</option>
            </select>
            <div className="w-px h-4 bg-gray-300"></div>
            <div className="flex space-x-1 text-gray-500">
              <button onClick={() => setAlignment("left")} className={`p-1 rounded hover:bg-gray-200 ${alignment === "left" ? "text-accent bg-green-50" : ""}`}><AlignLeft className="w-4 h-4" /></button>
              <button onClick={() => setAlignment("center")} className={`p-1 rounded hover:bg-gray-200 ${alignment === "center" ? "text-accent bg-green-50" : ""}`}><AlignCenter className="w-4 h-4" /></button>
              <button onClick={() => setAlignment("justify")} className={`p-1 rounded hover:bg-gray-200 ${alignment === "justify" ? "text-accent bg-green-50" : ""}`}><AlignJustify className="w-4 h-4" /></button>
            </div>
          </div>
          
          <button 
            onClick={handleSave}
            disabled={saving}
            className="flex items-center space-x-2 bg-white border border-border-dark text-text-primary px-4 py-1.5 rounded-md text-sm font-medium editor-hover-area transition-colors"
          >
            <Save className="w-4 h-4" />
            <span>{saving ? "Saving..." : "Save"}</span>
          </button>

          <button 
            onClick={handleExport}
            disabled={exporting}
            className="flex items-center space-x-2 bg-text-primary text-white px-4 py-1.5 rounded-md text-sm font-medium hover:bg-black transition-colors"
          >
            <Download className="w-4 h-4" />
            <span>{exporting ? "Generating..." : "Download PDF"}</span>
          </button>
        </div>
      </div>

      {/* Main Canvas Area */}
      <div className="flex-1 overflow-auto py-10 flex justify-center">
        {/* A4 Paper Container */}
        <div 
          className="bg-white shadow-2xl relative"
          style={{ width: "816px", minHeight: "1056px" }} /* 8.5x11 inches at 96 DPI */
        >
          {/* Actual Resume Content - Referenced for html2pdf */}
          <div 
            ref={resumeRef}
            className="w-full h-full p-12"
            style={{ 
              color: '#000000',
              backgroundColor: '#ffffff',
              fontFamily: font, 
              fontSize: size, 
              lineHeight: "1.4",
              textAlign: alignment
            }}
          >
            {/* Header */}
            <header className="text-center mb-6">
              <h1 className="font-bold mb-2 leading-none" style={{ fontSize: "24pt" }}>
                <span contentEditable suppressContentEditableWarning onBlur={(e) => updateContact("first_name", e.currentTarget.textContent || "")} className="focus:outline-none editor-hover-area px-1 rounded">{profile.contact_info?.first_name}</span>{" "}
                <span contentEditable suppressContentEditableWarning onBlur={(e) => updateContact("last_name", e.currentTarget.textContent || "")} className="focus:outline-none editor-hover-area px-1 rounded">{profile.contact_info?.last_name}</span>
              </h1>
              <div className="flex justify-center flex-wrap gap-x-2 text-center" style={{ fontSize: size }}>
                {profile.contact_info?.location && <span contentEditable suppressContentEditableWarning onBlur={(e) => updateContact("location", e.currentTarget.textContent || "")} className="focus:outline-none editor-hover-area px-1">{profile.contact_info.location}</span>}
                {profile.contact_info?.location && <span>|</span>}
                
                {profile.contact_info?.phone && <span contentEditable suppressContentEditableWarning onBlur={(e) => updateContact("phone", e.currentTarget.textContent || "")} className="focus:outline-none editor-hover-area px-1">{profile.contact_info.phone}</span>}
                {profile.contact_info?.phone && <span>|</span>}
                
                {profile.contact_info?.email && (
                  <span contentEditable suppressContentEditableWarning onBlur={(e) => updateContact("email", e.currentTarget.textContent || "")} className="editor-link focus:outline-none editor-hover-area px-1">
                    {profile.contact_info.email}
                  </span>
                )}
                
                {profile.contact_info?.linkedin_url && (
                  <>
                    <span>|</span>
                    <a href={profile.contact_info.linkedin_url} className="editor-link focus:outline-none editor-hover-area px-1">LinkedIn</a>
                  </>
                )}
                {profile.contact_info?.github_url && (
                  <>
                    <span>|</span>
                    <a href={profile.contact_info.github_url} className="editor-link focus:outline-none editor-hover-area px-1">GitHub</a>
                  </>
                )}
                {profile.contact_info?.portfolio_url && (
                  <>
                    <span>|</span>
                    <a href={profile.contact_info.portfolio_url} className="editor-link focus:outline-none editor-hover-area px-1">Portfolio</a>
                  </>
                )}
              </div>
            </header>

            {/* Education */}
            {profile.education && profile.education.length > 0 && (
              <section className="mb-5">
                <h2 className="font-bold uppercase border-b-2 editor-border-black mb-3 pb-1" style={{ fontSize: "1.2em", letterSpacing: "0.05em" }}>Education</h2>
                {profile.education.map((edu: any, idx: number) => (
                  <div key={idx} className="mb-3">
                    <div className="flex justify-between items-baseline font-bold">
                      <span contentEditable suppressContentEditableWarning onBlur={(e) => updateArrayItem("education", idx, "institution", e.currentTarget.textContent || "")} className="focus:outline-none editor-hover-area rounded px-1 -ml-1">{edu.institution}</span>
                      <span contentEditable suppressContentEditableWarning onBlur={(e) => updateArrayItem("education", idx, "location", e.currentTarget.textContent || "")} className="font-normal italic focus:outline-none editor-hover-area px-1">{edu.location}</span>
                    </div>
                    <div className="flex justify-between items-baseline">
                      <span className="italic">
                        <span contentEditable suppressContentEditableWarning onBlur={(e) => updateArrayItem("education", idx, "degree", e.currentTarget.textContent || "")} className="focus:outline-none editor-hover-area px-1 -ml-1">{edu.degree}</span> in <span contentEditable suppressContentEditableWarning onBlur={(e) => updateArrayItem("education", idx, "field_of_study", e.currentTarget.textContent || "")} className="focus:outline-none editor-hover-area px-1">{edu.field_of_study}</span>
                        {edu.gpa && <>, GPA: <span contentEditable suppressContentEditableWarning onBlur={(e) => updateArrayItem("education", idx, "gpa", e.currentTarget.textContent || "")} className="focus:outline-none editor-hover-area px-1">{edu.gpa}</span></>}
                      </span>
                      <span className="italic">
                        {edu.start_date && <><span contentEditable suppressContentEditableWarning onBlur={(e) => updateArrayItem("education", idx, "start_date", e.currentTarget.textContent || "")} className="focus:outline-none editor-hover-area px-1">{edu.start_date}</span> - </>}
                        <span contentEditable suppressContentEditableWarning onBlur={(e) => updateArrayItem("education", idx, "end_date", e.currentTarget.textContent || "")} className="focus:outline-none editor-hover-area px-1">{edu.end_date}</span>
                      </span>
                    </div>
                  </div>
                ))}
              </section>
            )}

            {/* Experience */}
            {profile.experience && profile.experience.length > 0 && (
              <section className="mb-5">
                <h2 className="font-bold uppercase border-b-2 editor-border-black mb-3 pb-1" style={{ fontSize: "1.2em", letterSpacing: "0.05em" }}>Experience</h2>
                {profile.experience.map((exp: any, idx: number) => (
                  <div key={idx} className="mb-4">
                    <div className="flex justify-between items-baseline font-bold">
                      <span contentEditable suppressContentEditableWarning onBlur={(e) => updateArrayItem("experience", idx, "role", e.currentTarget.textContent || "")} className="focus:outline-none editor-hover-area rounded px-1 -ml-1 text-[1.05em]">{exp.role}</span>
                      <span className="font-normal italic">
                        {exp.start_date && <><span contentEditable suppressContentEditableWarning onBlur={(e) => updateArrayItem("experience", idx, "start_date", e.currentTarget.textContent || "")} className="focus:outline-none editor-hover-area px-1">{exp.start_date}</span> - </>}
                        <span contentEditable suppressContentEditableWarning onBlur={(e) => updateArrayItem("experience", idx, "end_date", e.currentTarget.textContent || "")} className="focus:outline-none editor-hover-area px-1">{exp.end_date}</span>
                      </span>
                    </div>
                    <div className="flex justify-between items-baseline mb-2">
                      <span contentEditable suppressContentEditableWarning onBlur={(e) => updateArrayItem("experience", idx, "company", e.currentTarget.textContent || "")} className="italic focus:outline-none editor-hover-area px-1 -ml-1 font-medium">{exp.company}</span>
                      <span contentEditable suppressContentEditableWarning onBlur={(e) => updateArrayItem("experience", idx, "location", e.currentTarget.textContent || "")} className="italic focus:outline-none editor-hover-area px-1">{exp.location}</span>
                    </div>
                    {renderBullets(exp.description, "experience", idx, "description")}
                  </div>
                ))}
              </section>
            )}

            {/* Projects */}
            {profile.projects && profile.projects.length > 0 && (
              <section className="mb-5">
                <h2 className="font-bold uppercase border-b-2 editor-border-black mb-3 pb-1" style={{ fontSize: "1.2em", letterSpacing: "0.05em" }}>Projects</h2>
                {profile.projects.map((proj: any, idx: number) => (
                  <div key={idx} className="mb-4">
                    <div className="flex justify-between items-baseline font-bold">
                      <span>
                        <span contentEditable suppressContentEditableWarning onBlur={(e) => updateArrayItem("projects", idx, "title", e.currentTarget.textContent || "")} className="focus:outline-none editor-hover-area rounded px-1 -ml-1 text-[1.05em]">{proj.title}</span>
                        {proj.live_url && <span className="font-normal italic text-sm"> | <a href={proj.live_url} className="editor-link">Live</a></span>}
                        {proj.github_url && <span className="font-normal italic text-sm"> | <a href={proj.github_url} className="editor-link">GitHub</a></span>}
                      </span>
                      <span className="font-normal italic">
                        {proj.start_date && <><span contentEditable suppressContentEditableWarning onBlur={(e) => updateArrayItem("projects", idx, "start_date", e.currentTarget.textContent || "")} className="focus:outline-none editor-hover-area px-1">{proj.start_date}</span> - </>}
                        <span contentEditable suppressContentEditableWarning onBlur={(e) => updateArrayItem("projects", idx, "end_date", e.currentTarget.textContent || "")} className="focus:outline-none editor-hover-area px-1">{proj.end_date}</span>
                      </span>
                    </div>
                    {renderBullets(proj.description, "projects", idx, "description")}
                  </div>
                ))}
              </section>
            )}

            {/* Skills */}
            {profile.skills && profile.skills.length > 0 && (
              <section className="mb-4">
                <h2 className="font-bold uppercase border-b-2 editor-border-black mb-3 pb-1" style={{ fontSize: "1.2em", letterSpacing: "0.05em" }}>Technical Skills</h2>
                {profile.skills.map((skill: any, idx: number) => (
                  <div key={idx} className="mb-2 pl-1 leading-relaxed">
                    <span contentEditable suppressContentEditableWarning onBlur={(e) => updateArrayItem("skills", idx, "category_name", e.currentTarget.textContent || "")} className="font-bold focus:outline-none editor-hover-area px-1 -ml-1">{skill.category_name}</span>:{" "}
                    <span contentEditable suppressContentEditableWarning onBlur={(e) => updateArrayItem("skills", idx, "skills_list", e.currentTarget.textContent || "")} className="focus:outline-none editor-hover-area px-1 rounded inline-block min-w-[50px]">{skill.skills_list}</span>
                  </div>
                ))}
              </section>
            )}

          </div>
        </div>
      </div>
    </div>
  );
}

