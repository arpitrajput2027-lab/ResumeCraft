"use client";

import { useState } from "react";
import { useParams } from "next/navigation";
import { Download } from "lucide-react";

export default function ResumeEditorPage() {
  const { id } = useParams();
  const [font, setFont] = useState("'Times New Roman', Times, serif");
  const [size, setSize] = useState("11pt");
  const [exporting, setExporting] = useState(false);

  const previewUrl = `/resume/preview/${id}?font=${font}&size=${size}`;

  const handleExport = async () => {
    setExporting(true);
    try {
      // In a real app we might pass font/size as query params
      const response = await fetch(`http://localhost:8000/api/export/${id}`);
      const blob = await response.blob();
      const url = window.URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = `Resume_${id}.pdf`;
      document.body.appendChild(a);
      a.click();
      a.remove();
    } catch (error) {
      console.error("Export failed", error);
      alert("Failed to export PDF.");
    } finally {
      setExporting(false);
    }
  };

  return (
    <div className="container mx-auto px-6 py-12 flex flex-col h-[calc(100vh-4rem)]">
      <div className="flex items-center justify-between mb-8">
        <div className="flex items-baseline space-x-4">
          <span className="font-mono text-accent text-sm">04</span>
          <h2 className="font-serif text-3xl text-text-primary">Resume Editor</h2>
        </div>
        
        <div className="flex items-center space-x-6">
          <div className="flex items-center space-x-4 bg-card px-4 py-2 rounded-[var(--radius-sm)] border border-border-light">
            <select 
              className="bg-transparent font-mono text-xs outline-none text-text-secondary"
              value={font}
              onChange={(e) => setFont(e.target.value)}
            >
              <option value="'Times New Roman', Times, serif">Times New Roman</option>
              <option value="Arial, sans-serif">Arial</option>
              <option value="Calibri, sans-serif">Calibri</option>
              <option value="Garamond, serif">Garamond</option>
              <option value="Georgia, serif">Georgia</option>
            </select>
            <div className="w-px h-4 bg-border-dark"></div>
            <select 
              className="bg-transparent font-mono text-xs outline-none text-text-secondary"
              value={size}
              onChange={(e) => setSize(e.target.value)}
            >
              <option value="11pt">11pt</option>
              <option value="12pt">12pt</option>
              <option value="10pt">10pt</option>
            </select>
          </div>
          
          <button 
            onClick={handleExport}
            disabled={exporting}
            className="flex items-center space-x-2 bg-text-primary text-cream px-6 py-2 rounded-[var(--radius-sm)] font-mono text-xs uppercase tracking-widest hover:bg-text-secondary transition-hover"
          >
            <Download className="w-4 h-4" />
            <span>{exporting ? "Generating..." : "Download PDF"}</span>
          </button>
        </div>
      </div>
      
      <div className="flex-1 bg-card border border-border-light rounded-[var(--radius-md)] overflow-hidden shadow-sm flex items-center justify-center p-8">
        <div className="w-full max-w-4xl h-full bg-white shadow-xl overflow-hidden rounded-[var(--radius-sm)]">
          <iframe 
            src={previewUrl} 
            className="w-full h-full border-none"
            title="Resume Preview"
          />
        </div>
      </div>
    </div>
  );
}
