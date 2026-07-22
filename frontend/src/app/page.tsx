"use client";

import { useState } from "react";
import { UploadCloud, FileText, ArrowRight } from "lucide-react";
import axios from "axios";
import { useRouter } from "next/navigation";

export default function DashboardPage() {
  const [file, setFile] = useState<File | null>(null);
  const [uploading, setUploading] = useState(false);
  const router = useRouter();

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setFile(e.target.files[0]);
    }
  };

  const handleUpload = async () => {
    if (!file) return;
    setUploading(true);
    try {
      const formData = new FormData();
      formData.append("file", file);
      const res = await axios.post("http://localhost:8000/api/upload", formData);
      if (res.data.resume_id) {
        router.push(`/profile/${res.data.resume_id}`);
      }
    } catch (error: any) {
      console.error("Upload failed", error.response?.data || error);
      alert(`Upload failed: ${error.response?.data?.detail || "Make sure the backend is running and the file is a PDF."}`);
    } finally {
      setUploading(false);
    }
  };

  return (
    <div className="container mx-auto px-6 py-24 max-w-4xl">
      <div className="space-y-6 text-center mb-16">
        <h1 className="text-5xl md:text-7xl font-serif text-text-primary tracking-tight">
          Craft your <span className="italic">narrative</span>.
        </h1>
        <p className="text-lg md:text-xl text-text-secondary max-w-2xl mx-auto">
          Upload your existing resume. Our AI extracts your experience into an editorial layout, ready for perfection.
        </p>
      </div>

      <div className="bg-card border border-border-light rounded-[var(--radius-md)] p-12 transition-hover hover:bg-card-hover shadow-sm flex flex-col items-center justify-center text-center">
        <div className="w-16 h-16 rounded-full bg-accent-15 flex items-center justify-center mb-6">
          <UploadCloud className="w-8 h-8 text-accent" />
        </div>
        
        <h3 className="font-serif text-2xl mb-2 text-text-primary">Upload PDF Resume</h3>
        <p className="font-mono text-sm text-text-caption mb-8">
          Strictly .pdf format. Max 5MB.
        </p>
        
        <div className="relative group">
          <input 
            type="file" 
            accept=".pdf" 
            onChange={handleFileChange} 
            className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
          />
          <button className="bg-text-primary text-cream px-8 py-3 rounded-[var(--radius-sm)] font-mono uppercase tracking-wider text-sm transition-hover group-hover:bg-text-secondary">
            {file ? file.name : "Select File"}
          </button>
        </div>
        
        {file && (
          <button 
            onClick={handleUpload}
            disabled={uploading}
            className="mt-8 flex items-center space-x-2 text-accent hover:text-text-primary transition-hover font-mono uppercase tracking-wider text-sm"
          >
            <span>{uploading ? "Extracting..." : "Process Document"}</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        )}
      </div>

      <div className="mt-24">
        <div className="flex items-center space-x-4 mb-8">
          <span className="font-mono text-xs text-text-caption uppercase tracking-widest">Recent Documents</span>
          <div className="h-px bg-hairline flex-grow"></div>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Placeholder for recent documents */}
          <div className="p-6 border border-border-light rounded-[var(--radius-md)] flex items-start space-x-4 hover:border-accent transition-hover cursor-pointer group">
            <div className="p-3 bg-card rounded-[var(--radius-sm)] group-hover:bg-accent-8 transition-hover">
              <FileText className="w-6 h-6 text-text-secondary group-hover:text-accent transition-hover" />
            </div>
            <div>
              <h4 className="font-serif text-lg text-text-primary mb-1">Software Engineer Resume</h4>
              <p className="font-mono text-xs text-text-caption">Last edited 2 days ago</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
