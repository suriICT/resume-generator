import React from "react";
import { useState, useRef, useCallback, useEffect } from "react";

const SAMPLE_RESUME = `Emma Larsen
emma.larsen@email.com | (415) 555-0192 | San Francisco, CA | linkedin.com/in/emmalarsen | emmalarsen.com

SUMMARY
Results-driven Senior Product Manager with 8+ years of experience leading cross-functional teams to deliver customer-centric products at scale. Passionate about data-informed decision making and building high-performing teams.

Core competencies: Product Strategy - Roadmap Planning - Agile/Scrum - Stakeholder Management - OKR Framework - User Research - A/B Testing - Go-to-Market Strategy

EXPERIENCE

Senior Product Manager | Stripe, Inc. | San Francisco, CA | March 2021 – Present
Led product strategy for Stripe Billing, serving 120,000+ merchants globally
Increased merchant activation rate by 34% through redesigned onboarding experience
Partnered with engineering and design to ship 6 major product releases annually
Defined and tracked OKRs across a team of 40+ engineers and designers
Launched self-serve subscription management feature, reducing support tickets by 22%

Product Manager | Airbnb | San Francisco, CA | June 2018 – February 2021
Owned the guest checkout experience across web and mobile platforms
Drove a 12% uplift in checkout conversion through iterative A/B testing
Managed a $2M roadmap, prioritizing features based on user research and business impact
Collaborated with legal and compliance teams to ship GDPR-compliant features in 14 markets

Associate Product Manager | Dropbox | San Francisco, CA | August 2016 – May 2018
Supported launch of Dropbox Paper, reaching 500K users in first 6 months
Conducted 60+ user interviews to inform product decisions
Wrote detailed product specs and maintained the team backlog in Jira

EDUCATION

MBA, Product & Technology | Stanford Graduate School of Business | Stanford, CA | 2016
B.S. Computer Science | UC Berkeley | Berkeley, CA | 2014 | Graduated with Honors

CERTIFICATIONS

Certified Scrum Product Owner (CSPO) | Scrum Alliance | 2020
Google Analytics Individual Qualification | Google | 2022

AWARDS
Stripe "Builder of the Year" 2022
Airbnb Product Excellence Award 2020`;

const TEMPLATES = {
  corporate: {
    label: "Corporate",
    variants: [
      { id: "boardroom", label: "The Boardroom", accent: "#1B2B47", accentLight: "#E8EDF5", font: "Georgia, 'Times New Roman', serif" },
      { id: "partner", label: "The Partner", accent: "#1B2B47", accentLight: "#E8EDF5", font: "Georgia, 'Times New Roman', serif" }
    ]
  },
  tech: {
    label: "Tech",
    variants: [
      { id: "builder", label: "The Builder", accent: "#3B5168", accentLight: "#E8EEF3", font: "'Helvetica Neue', Arial, sans-serif" },
      { id: "architect", label: "The Architect", accent: "#3B5168", accentLight: "#E8EEF3", font: "'Helvetica Neue', Arial, sans-serif" }
    ]
  },
  creative: {
    label: "Creative",
    variants: [
      { id: "editorial", label: "The Editorial", accent: "#A85432", accentLight: "#F5EBE5", font: "Cambria, Georgia, serif" },
      { id: "studio", label: "The Studio", accent: "#6B7F5C", accentLight: "#EBF0E5", font: "Cambria, Georgia, serif" }
    ]
  },
  healthcare: {
    label: "Healthcare",
    variants: [
      { id: "practitioner", label: "The Practitioner", accent: "#2A6B6E", accentLight: "#E3F0F1", font: "Georgia, serif" },
      { id: "educator", label: "The Educator", accent: "#2A6B6E", accentLight: "#E3F0F1", font: "Georgia, serif" }
    ]
  },
  academic: {
    label: "Academic",
    variants: [
      { id: "scholar", label: "The Scholar", accent: "#6B2737", accentLight: "#EFE2E5", font: "Georgia, 'Times New Roman', serif" },
      { id: "researcher", label: "The Researcher", accent: "#6B2737", accentLight: "#EFE2E5", font: "Georgia, 'Times New Roman', serif" }
    ]
  },
  trades: {
    label: "Trades",
    variants: [
      { id: "operator", label: "The Operator", accent: "#2D2D2D", accentLight: "#EBEBEB", accentSecondary: "#C2511F", font: "'Calibri', Arial, sans-serif" },
      { id: "foreman", label: "The Foreman", accent: "#2D2D2D", accentLight: "#EBEBEB", accentSecondary: "#C2511F", font: "'Calibri', Arial, sans-serif" }
    ]
  }
};

function getTemplateConfig(templateId) {
  for (const [catKey, cat] of Object.entries(TEMPLATES)) {
    for (const v of cat.variants) {
      if (v.id === templateId) return { ...v, category: catKey };
    }
  }
  return TEMPLATES.corporate.variants[0];
}

function renderResumeHTML(data, templateId) {
  const cfg = getTemplateConfig(templateId);
  const { accent, accentLight, font, category } = cfg;
  const accentSecondary = cfg.accentSecondary || accent;
  const isLeftAligned = ["partner", "builder", "editorial", "educator", "researcher", "operator"].includes(templateId);
  const isSans = category === "tech" || category === "trades";
  const nameFont = isSans ? font : `Georgia, 'Times New Roman', serif`;

  const sectionHeader = (title) => {
    if (["partner", "builder", "researcher", "educator"].includes(templateId)) {
      return `<div style="margin:18px 0 6px;border-bottom:1.5px solid ${accent};padding-bottom:3px;">
        <span style="font-size:9.5px;letter-spacing:0.18em;text-transform:uppercase;font-weight:700;color:${accent};font-family:${font};">${title}</span>
      </div>`;
    }
    if (templateId === "operator") {
      return `<div style="background:#2D2D2D;margin:16px 0 6px;padding:3px 8px;border-left:3px solid ${accentSecondary};">
        <span style="font-size:9.5px;letter-spacing:0.18em;text-transform:uppercase;font-weight:700;color:#fff;font-family:${font};">${title}</span>
      </div>`;
    }
    return `<div style="background:${accentLight};margin:16px 0 6px;padding:3px 0;text-align:center;">
      <span style="font-size:9.5px;letter-spacing:0.18em;text-transform:uppercase;font-weight:700;color:${accent};font-family:${font};">${title}</span>
    </div>`;
  };

  const nameBlock = () => {
    if (templateId === "editorial") {
      const contact = [data.contact?.phone, data.contact?.email, data.contact?.location, data.contact?.linkedin].filter(Boolean).join(" · ");
      return `<div style="display:flex;justify-content:space-between;align-items:baseline;border-bottom:1.5px solid ${accent};padding-bottom:8px;margin-bottom:12px;">
        <div style="font-size:22px;letter-spacing:0.06em;font-family:${nameFont};color:#1a1a1a;font-weight:700;">${data.name || "Your Name"}</div>
        <div style="font-size:8px;color:#444;text-align:right;font-family:${font};max-width:45%;">${contact}</div>
      </div>`;
    }
    if (isLeftAligned) {
      const contact = [data.contact?.phone, data.contact?.email, data.contact?.location, data.contact?.linkedin].filter(Boolean).join(" · ");
      return `<div style="margin-bottom:12px;">
        <div style="font-size:22px;letter-spacing:0.04em;font-family:${nameFont};color:#1a1a1a;font-weight:700;margin-bottom:3px;">${data.name || "Your Name"}</div>
        <div style="width:40px;height:2px;background:${accent};margin-bottom:6px;"></div>
        <div style="font-size:8px;color:#555;font-family:${font};">${contact}</div>
      </div>`;
    }
    // Centered
    const contact = [data.contact?.phone, data.contact?.email, data.contact?.location, data.contact?.linkedin].filter(Boolean).filter(x=>x).join("  |  ");
    const cornerMark = `<div style="position:absolute;top:0;right:0;width:28px;height:28px;overflow:hidden;">
      <div style="width:28px;height:28px;border-radius:0 0 0 28px;background:${accent};position:absolute;top:0;right:0;"></div>
    </div>`;
    return `<div style="text-align:center;position:relative;margin-bottom:10px;padding:0 30px 8px;">
      ${cornerMark}
      <div style="font-size:24px;letter-spacing:0.2em;text-transform:uppercase;font-family:${nameFont};color:#1a1a1a;font-weight:700;">${data.name || "YOUR NAME"}</div>
      <div style="font-size:7.5px;color:#555;letter-spacing:0.05em;margin-top:4px;font-family:${font};">${contact}</div>
    </div>`;
  };

  const summaryBlock = () => {
    if (!data.summary) return "";
    const { tagline, bullets = [], skills = [] } = data.summary;
    return `${sectionHeader("Professional Summary")}
    <div style="font-size:9px;font-family:${font};line-height:1.55;color:#222;">
      ${tagline ? `<div style="font-style:italic;color:#444;margin-bottom:5px;">${tagline}</div>` : ""}
      ${bullets.map(b => `<div style="margin-bottom:2px;">• ${b}</div>`).join("")}
      ${skills.length ? `<div style="margin-top:4px;color:#444;font-style:italic;">${skills.join(" · ")}</div>` : ""}
    </div>`;
  };

  const experienceBlock = () => {
    if (!data.experience?.length) return "";
    return `${sectionHeader("Professional Experience")}
    ${data.experience.map(job => `
      <div style="margin-bottom:10px;">
        <div style="display:flex;justify-content:space-between;align-items:baseline;">
          <span style="font-size:9.5px;font-weight:700;color:#1a1a1a;font-family:${font};">${job.title || ""}</span>
          <span style="font-size:8.5px;color:#555;font-family:${font};">${[job.start, job.end].filter(Boolean).join(" – ")}</span>
        </div>
        <div style="font-size:8.5px;font-style:italic;color:#555;font-family:${font};margin-bottom:3px;">${[job.company, job.location].filter(Boolean).join(", ")}</div>
        ${job.summary ? `<div style="font-size:8.5px;color:#333;font-family:${font};margin-bottom:2px;">${job.summary}</div>` : ""}
        ${(job.bullets||[]).map(b=>`<div style="font-size:8.5px;color:#333;font-family:${font};padding-left:10px;margin-bottom:1px;">• ${b}</div>`).join("")}
      </div>`).join("")}`;
  };

  const educationBlock = () => {
    if (!data.education?.length) return "";
    return `${sectionHeader("Education")}
    ${data.education.map(e => `
      <div style="margin-bottom:6px;">
        <div style="display:flex;justify-content:space-between;align-items:baseline;">
          <span style="font-size:9.5px;font-weight:700;color:#1a1a1a;font-family:${font};">${e.degree || ""}</span>
          <span style="font-size:8.5px;color:#555;font-family:${font};">${e.date||""}</span>
        </div>
        <div style="font-size:8.5px;font-style:italic;color:#555;font-family:${font};">${[e.school, e.location].filter(Boolean).join(", ")}</div>
        ${e.honors ? `<div style="font-size:8.5px;color:#555;font-family:${font};">${e.honors}</div>` : ""}
      </div>`).join("")}`;
  };

  const certBlock = () => {
    if (!data.certifications?.length) return "";
    return `${sectionHeader("Certifications")}
    ${data.certifications.map(c => `
      <div style="margin-bottom:4px;display:flex;justify-content:space-between;">
        <span style="font-size:8.5px;color:#1a1a1a;font-family:${font};">${c.name}${c.org ? ` · <span style="color:#555;">${c.org}</span>` : ""}</span>
        <span style="font-size:8.5px;color:#555;font-family:${font};">${c.date||""}</span>
      </div>`).join("")}`;
  };

  const awardsBlock = () => {
    if (!data.awards?.length) return "";
    return `${sectionHeader("Awards & Recognition")}
    ${data.awards.map(a=>`<div style="font-size:8.5px;color:#333;font-family:${font};margin-bottom:2px;">• ${a}</div>`).join("")}`;
  };

  const projectsBlock = () => {
    if (!data.projects?.length) return "";
    return `${sectionHeader("Projects")}
    ${data.projects.map(p=>`
      <div style="margin-bottom:6px;">
        <div style="font-size:9.5px;font-weight:700;color:#1a1a1a;font-family:${font};">${p.name||""}</div>
        ${p.description?`<div style="font-size:8.5px;color:#444;font-family:${font};">${p.description}</div>`:""}
        ${(p.bullets||[]).map(b=>`<div style="font-size:8.5px;color:#333;font-family:${font};padding-left:10px;">• ${b}</div>`).join("")}
      </div>`).join("")}`;
  };

  // Foreman: certs before experience
  const sections = templateId === "foreman"
    ? [summaryBlock(), certBlock(), experienceBlock(), educationBlock(), awardsBlock(), projectsBlock()]
    : [summaryBlock(), experienceBlock(), educationBlock(), certBlock(), awardsBlock(), projectsBlock()];

  return `<div style="font-family:${font};padding:0.65in 0.65in 0.5in;min-height:11in;background:#FDFCF9;position:relative;box-sizing:border-box;">
    ${nameBlock()}
    ${sections.join("")}
  </div>`;
}

function EditField({ label, value, onChange, multiline }) {
  if (multiline) return (
    <div style={{ marginBottom: 8 }}>
      <div style={{ fontSize: 10, color: "#888", marginBottom: 2, textTransform: "uppercase", letterSpacing: "0.08em" }}>{label}</div>
      <textarea value={value||""} onChange={e=>onChange(e.target.value)}
        style={{ width: "100%", fontSize: 11, padding: "4px 6px", border: "0.5px solid #ccc", borderRadius: 4, resize: "vertical", minHeight: 48, fontFamily: "inherit", boxSizing: "border-box" }} />
    </div>
  );
  return (
    <div style={{ marginBottom: 6 }}>
      <div style={{ fontSize: 10, color: "#888", marginBottom: 2, textTransform: "uppercase", letterSpacing: "0.08em" }}>{label}</div>
      <input value={value||""} onChange={e=>onChange(e.target.value)}
        style={{ width: "100%", fontSize: 11, padding: "4px 6px", border: "0.5px solid #ccc", borderRadius: 4, fontFamily: "inherit", boxSizing: "border-box" }} />
    </div>
  );
}

function SectionHeader({ title, expanded, onToggle }) {
  return (
    <div onClick={onToggle}
      style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "8px 0", cursor: "pointer", borderBottom: "0.5px solid #e0e0e0", marginBottom: expanded ? 10 : 0, userSelect: "none" }}>
      <span style={{ fontSize: 12, fontWeight: 600, color: "#333", letterSpacing: "0.04em" }}>{title}</span>
      <span style={{ fontSize: 14, color: "#888" }}>{expanded ? "−" : "+"}</span>
    </div>
  );
}

export default function ResumeGenerator() {
  const [rawText, setRawText] = useState("");
  const [parsedData, setParsedData] = useState(null);
  const [parsing, setParsing] = useState(false);
  const [parseError, setParseError] = useState(null);
  const [selectedCategory, setSelectedCategory] = useState("corporate");
  const [selectedTemplate, setSelectedTemplate] = useState("boardroom");
  const [expandedSections, setExpandedSections] = useState({ contact: true, summary: false, experience: false, education: false, certs: false });
  const [exporting, setExporting] = useState(null);
  const previewRef = useRef(null);

  const toggleSection = (s) => setExpandedSections(p => ({ ...p, [s]: !p[s] }));

  const updateData = useCallback((path, value) => {
    setParsedData(prev => {
      const next = JSON.parse(JSON.stringify(prev));
      const keys = path.split(".");
      let obj = next;
      for (let i = 0; i < keys.length - 1; i++) obj = obj[keys[i]];
      obj[keys[keys.length - 1]] = value;
      return next;
    });
  }, []);

  const parseResume = async (text) => {
    setParsing(true);
    setParseError(null);
    try {
      const resp = await fetch("https://api.anthropic.com/v1/messages", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          model: "claude-sonnet-4-20250514",
          max_tokens: 2000,
          messages: [{
            role: "user",
            content: `You are a resume parser. Extract the following structured JSON from the pasted resume text.\n\nReturn ONLY valid JSON, no preamble, no markdown fences.\n\nSchema:\n{\n  "name": "string",\n  "contact": { "phone": "string", "email": "string", "location": "string", "linkedin": "string", "website": "string" },\n  "summary": { "tagline": "string", "bullets": ["string"], "skills": ["string"] },\n  "experience": [{ "title": "string", "company": "string", "location": "string", "start": "string", "end": "string", "summary": "string", "bullets": ["string"] }],\n  "education": [{ "degree": "string", "school": "string", "location": "string", "date": "string", "honors": "string" }],\n  "certifications": [{ "name": "string", "org": "string", "date": "string" }],\n  "projects": [{ "name": "string", "description": "string", "bullets": ["string"] }],\n  "awards": ["string"]\n}\n\nIf a field is missing, use empty string or empty array. Do not invent content.\n\nResume text:\n${text}`
          }]
        })
      });
      const data = await resp.json();
      const rawJSON = data.content?.find(b => b.type === "text")?.text || "";
      const clean = rawJSON.replace(/```json|```/g, "").trim();
      const parsed = JSON.parse(clean);
      setParsedData(parsed);
    } catch (e) {
      setParseError("Parsing failed — you can enter your details manually.");
      setParsedData({ name: "", contact: { phone: "", email: "", location: "", linkedin: "", website: "" }, summary: { tagline: "", bullets: [], skills: [] }, experience: [], education: [], certifications: [], projects: [], awards: [] });
    }
    setParsing(false);
  };

  const handleParse = () => { if (rawText.trim()) parseResume(rawText); };
  const handleSample = () => { setRawText(SAMPLE_RESUME); parseResume(SAMPLE_RESUME); };

  const handlePDFExport = async () => {
    if (!previewRef.current) return;
    setExporting("pdf");
    try {
      if (!window.html2pdf) {
        await new Promise((res, rej) => {
          const s = document.createElement("script");
          s.src = "https://cdnjs.cloudflare.com/ajax/libs/html2pdf.js/0.10.1/html2pdf.bundle.min.js";
          s.onload = res; s.onerror = rej;
          document.head.appendChild(s);
        });
      }
      const el = previewRef.current.querySelector(".resume-page");
      await window.html2pdf().from(el).set({
        margin: 0,
        filename: `${parsedData?.name?.replace(/\s+/g,"_") || "resume"}.pdf`,
        html2canvas: { scale: 2, useCORS: true },
        jsPDF: { format: "letter", unit: "in", orientation: "portrait" }
      }).save();
    } catch(e) { alert("PDF export failed. Try printing from your browser instead."); }
    setExporting(null);
  };

  const handleWordExport = async () => {
    if (!parsedData) return;
    setExporting("word");
    try {
      if (!window.docx) {
        await new Promise((res, rej) => {
          const s = document.createElement("script");
          s.src = "https://unpkg.com/docx@8.5.0/build/index.js";
          s.onload = res; s.onerror = rej;
          document.head.appendChild(s);
        });
      }
      const D = window.docx;
      const cfg = getTemplateConfig(selectedTemplate);
      const accentHex = cfg.accent.replace("#","");
      const accentRGB = [parseInt(accentHex.slice(0,2),16), parseInt(accentHex.slice(2,4),16), parseInt(accentHex.slice(4,6),16)];

      const makeSection = (title) => new D.Paragraph({
        children: [new D.TextRun({ text: title, bold: true, size: 18, color: accentHex.toUpperCase() })],
        shading: { type: D.ShadingType.SOLID, color: "E8E8E8", fill: "E8E8E8" },
        spacing: { before: 200, after: 80 }
      });

      const children = [
        new D.Paragraph({ children: [new D.TextRun({ text: parsedData.name || "", bold: true, size: 36 })], alignment: D.AlignmentType.CENTER }),
        new D.Paragraph({
          children: [new D.TextRun({ text: [parsedData.contact?.phone, parsedData.contact?.email, parsedData.contact?.location, parsedData.contact?.linkedin].filter(Boolean).join(" | "), size: 16, color: "444444" })],
          alignment: D.AlignmentType.CENTER, spacing: { after: 200 }
        }),
      ];

      if (parsedData.summary?.tagline || parsedData.summary?.bullets?.length) {
        children.push(makeSection("PROFESSIONAL SUMMARY"));
        if (parsedData.summary.tagline) children.push(new D.Paragraph({ children: [new D.TextRun({ text: parsedData.summary.tagline, italics: true, size: 18 })], spacing: { after: 60 } }));
        (parsedData.summary.bullets||[]).forEach(b => children.push(new D.Paragraph({ children: [new D.TextRun({ text: b, size: 18 })], bullet: { level: 0 }, spacing: { after: 40 } })));
        if (parsedData.summary.skills?.length) children.push(new D.Paragraph({ children: [new D.TextRun({ text: parsedData.summary.skills.join(" · "), italics: true, size: 18, color: "555555" })], spacing: { after: 80 } }));
      }

      if (parsedData.experience?.length) {
        children.push(makeSection("PROFESSIONAL EXPERIENCE"));
        parsedData.experience.forEach(job => {
          children.push(new D.Paragraph({
            children: [
              new D.TextRun({ text: job.title || "", bold: true, size: 19 }),
              new D.TextRun({ text: `\t${[job.start, job.end].filter(Boolean).join(" – ")}`, size: 18, color: "555555" })
            ],
            tabStops: [{ type: D.TabStopType.RIGHT, position: 9360 }],
            spacing: { before: 120, after: 40 }
          }));
          children.push(new D.Paragraph({ children: [new D.TextRun({ text: [job.company, job.location].filter(Boolean).join(", "), italics: true, size: 18, color: "555555" })], spacing: { after: 40 } }));
          if (job.summary) children.push(new D.Paragraph({ children: [new D.TextRun({ text: job.summary, size: 18 })], spacing: { after: 40 } }));
          (job.bullets||[]).forEach(b => children.push(new D.Paragraph({ children: [new D.TextRun({ text: b, size: 18 })], bullet: { level: 0 }, spacing: { after: 30 } })));
        });
      }

      if (parsedData.education?.length) {
        children.push(makeSection("EDUCATION"));
        parsedData.education.forEach(e => {
          children.push(new D.Paragraph({
            children: [new D.TextRun({ text: e.degree || "", bold: true, size: 19 }), new D.TextRun({ text: `\t${e.date||""}`, size: 18, color: "555555" })],
            tabStops: [{ type: D.TabStopType.RIGHT, position: 9360 }], spacing: { before: 100, after: 40 }
          }));
          children.push(new D.Paragraph({ children: [new D.TextRun({ text: [e.school, e.location].filter(Boolean).join(", "), italics: true, size: 18, color: "555555" })], spacing: { after: e.honors ? 20 : 80 } }));
          if (e.honors) children.push(new D.Paragraph({ children: [new D.TextRun({ text: e.honors, size: 18, color: "555555" })], spacing: { after: 60 } }));
        });
      }

      if (parsedData.certifications?.length) {
        children.push(makeSection("CERTIFICATIONS"));
        parsedData.certifications.forEach(c => {
          children.push(new D.Paragraph({
            children: [new D.TextRun({ text: `${c.name}${c.org ? ` · ${c.org}` : ""}`, size: 18 }), new D.TextRun({ text: `\t${c.date||""}`, size: 18, color: "555555" })],
            tabStops: [{ type: D.TabStopType.RIGHT, position: 9360 }], spacing: { after: 40 }
          }));
        });
      }

      if (parsedData.awards?.length) {
        children.push(makeSection("AWARDS & RECOGNITION"));
        parsedData.awards.forEach(a => children.push(new D.Paragraph({ children: [new D.TextRun({ text: a, size: 18 })], bullet: { level: 0 }, spacing: { after: 30 } })));
      }

      const doc = new D.Document({ sections: [{ properties: {}, children }] });
      const blob = await D.Packer.toBlob(doc);
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url; a.download = `${parsedData?.name?.replace(/\s+/g,"_") || "resume"}.docx`;
      a.click(); URL.revokeObjectURL(url);
    } catch(e) { console.error(e); alert("Word export failed."); }
    setExporting(null);
  };

  const previewHTML = parsedData ? renderResumeHTML(parsedData, selectedTemplate) : null;

  return (
    <div style={{ fontFamily: "'Helvetica Neue', Arial, sans-serif", minHeight: "100vh", background: "#F4F3EF", display: "flex", flexDirection: "column" }}>
      {/* Header */}
      <div style={{ background: "#1a1a1a", padding: "14px 24px", display: "flex", alignItems: "center", gap: 12 }}>
        <div style={{ width: 28, height: 28, borderRadius: "50%", background: "#fff", display: "flex", alignItems: "center", justifyContent: "center" }}>
          <div style={{ width: 12, height: 14, background: "#1a1a1a", borderRadius: 1 }} />
        </div>
        <span style={{ color: "#fff", fontSize: 15, fontWeight: 600, letterSpacing: "0.04em" }}>Resume Builder</span>
        <span style={{ color: "#888", fontSize: 12, marginLeft: 4 }}>AI-Powered · ATS-Friendly</span>
      </div>

      <div style={{ display: "flex", flex: 1, minHeight: 0, flexWrap: "wrap" }}>
        {/* LEFT PANEL */}
        <div style={{ width: 300, minWidth: 260, background: "#fff", borderRight: "0.5px solid #ddd", overflowY: "auto", padding: "16px 16px 80px", flexShrink: 0 }}>
          {!parsedData ? (
            <div>
              <div style={{ fontSize: 13, fontWeight: 600, color: "#222", marginBottom: 8 }}>Paste Your Resume</div>
              <textarea
                value={rawText}
                onChange={e => setRawText(e.target.value)}
                placeholder="Paste your resume as plain text here..."
                style={{ width: "100%", height: 220, fontSize: 11, padding: "8px", border: "0.5px solid #ccc", borderRadius: 6, resize: "vertical", fontFamily: "inherit", boxSizing: "border-box", color: "#333" }}
              />
              <div style={{ display: "flex", gap: 8, marginTop: 8 }}>
                <button onClick={handleParse} disabled={!rawText.trim() || parsing}
                  style={{ flex: 1, background: "#1a1a1a", color: "#fff", border: "none", padding: "9px 0", borderRadius: 6, fontSize: 12, fontWeight: 600, cursor: rawText.trim() && !parsing ? "pointer" : "not-allowed", opacity: rawText.trim() && !parsing ? 1 : 0.5 }}>
                  {parsing ? "Parsing..." : "Parse Resume"}
                </button>
                <button onClick={handleSample} disabled={parsing}
                  style={{ background: "#fff", border: "0.5px solid #ccc", color: "#444", padding: "9px 12px", borderRadius: 6, fontSize: 12, cursor: "pointer" }}>
                  Try Sample
                </button>
              </div>
              {parsing && <div style={{ textAlign: "center", marginTop: 16, color: "#888", fontSize: 12 }}>Analyzing your resume with AI...</div>}
              {parseError && <div style={{ marginTop: 10, padding: "8px 10px", background: "#FEF2F2", border: "0.5px solid #FCA5A5", borderRadius: 6, fontSize: 11, color: "#B91C1C" }}>{parseError}</div>}
            </div>
          ) : (
            <div>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 12 }}>
                <span style={{ fontSize: 13, fontWeight: 600, color: "#222" }}>Edit Details</span>
                <button onClick={() => { setParsedData(null); setRawText(""); }}
                  style={{ fontSize: 10, color: "#666", background: "none", border: "0.5px solid #ccc", padding: "3px 8px", borderRadius: 4, cursor: "pointer" }}>
                  ↩ Start Over
                </button>
              </div>

              <EditField label="Full Name" value={parsedData.name} onChange={v => updateData("name", v)} />

              <SectionHeader title="Contact" expanded={expandedSections.contact} onToggle={() => toggleSection("contact")} />
              {expandedSections.contact && (
                <div style={{ paddingBottom: 8 }}>
                  {["phone","email","location","linkedin","website"].map(k => (
                    <EditField key={k} label={k.charAt(0).toUpperCase()+k.slice(1)} value={parsedData.contact?.[k]} onChange={v => updateData(`contact.${k}`, v)} />
                  ))}
                </div>
              )}

              <SectionHeader title="Summary" expanded={expandedSections.summary} onToggle={() => toggleSection("summary")} />
              {expandedSections.summary && (
                <div style={{ paddingBottom: 8 }}>
                  <EditField label="Tagline" value={parsedData.summary?.tagline} onChange={v => updateData("summary.tagline", v)} />
                  <EditField label="Bullets (one per line)" value={(parsedData.summary?.bullets||[]).join("\n")} onChange={v => updateData("summary.bullets", v.split("\n").filter(Boolean))} multiline />
                  <EditField label="Skills (comma-separated)" value={(parsedData.summary?.skills||[]).join(", ")} onChange={v => updateData("summary.skills", v.split(",").map(s=>s.trim()).filter(Boolean))} />
                </div>
              )}

              <SectionHeader title={`Experience (${parsedData.experience?.length||0})`} expanded={expandedSections.experience} onToggle={() => toggleSection("experience")} />
              {expandedSections.experience && (parsedData.experience||[]).map((job, i) => (
                <div key={i} style={{ background: "#F9F9F7", borderRadius: 6, padding: "8px 10px", marginBottom: 8 }}>
                  <div style={{ fontSize: 10, fontWeight: 600, color: "#444", marginBottom: 6 }}>{job.company || `Role ${i+1}`}</div>
                  {["title","company","location","start","end"].map(k => (
                    <EditField key={k} label={k} value={job[k]} onChange={v => { const exp = [...parsedData.experience]; exp[i] = {...exp[i], [k]: v}; updateData("experience", exp); }} />
                  ))}
                  <EditField label="Bullets (one per line)" value={(job.bullets||[]).join("\n")} onChange={v => { const exp = [...parsedData.experience]; exp[i] = {...exp[i], bullets: v.split("\n").filter(Boolean)}; updateData("experience", exp); }} multiline />
                </div>
              ))}

              <SectionHeader title={`Education (${parsedData.education?.length||0})`} expanded={expandedSections.education} onToggle={() => toggleSection("education")} />
              {expandedSections.education && (parsedData.education||[]).map((e, i) => (
                <div key={i} style={{ background: "#F9F9F7", borderRadius: 6, padding: "8px 10px", marginBottom: 8 }}>
                  {["degree","school","location","date","honors"].map(k => (
                    <EditField key={k} label={k} value={e[k]} onChange={v => { const ed = [...parsedData.education]; ed[i] = {...ed[i], [k]: v}; updateData("education", ed); }} />
                  ))}
                </div>
              ))}

              <SectionHeader title={`Certifications (${parsedData.certifications?.length||0})`} expanded={expandedSections.certs} onToggle={() => toggleSection("certs")} />
              {expandedSections.certs && (parsedData.certifications||[]).map((c, i) => (
                <div key={i} style={{ background: "#F9F9F7", borderRadius: 6, padding: "8px 10px", marginBottom: 8 }}>
                  {["name","org","date"].map(k => (
                    <EditField key={k} label={k} value={c[k]} onChange={v => { const certs = [...parsedData.certifications]; certs[i] = {...certs[i], [k]: v}; updateData("certifications", certs); }} />
                  ))}
                </div>
              ))}
            </div>
          )}
        </div>

        {/* RIGHT PANEL */}
        <div style={{ flex: 1, minWidth: 0, display: "flex", flexDirection: "column" }}>
          {/* Template Picker */}
          <div style={{ background: "#fff", borderBottom: "0.5px solid #ddd", padding: "10px 20px", display: "flex", gap: 6, flexWrap: "wrap", alignItems: "center" }}>
            <span style={{ fontSize: 10, color: "#888", fontWeight: 600, letterSpacing: "0.08em", marginRight: 4, textTransform: "uppercase" }}>Template:</span>
            {Object.entries(TEMPLATES).map(([key, cat]) => (
              <div key={key} style={{ display: "flex", gap: 3 }}>
                {cat.variants.map(v => {
                  const active = selectedTemplate === v.id;
                  return (
                    <button key={v.id} onClick={() => { setSelectedCategory(key); setSelectedTemplate(v.id); }}
                      style={{ fontSize: 10, padding: "4px 10px", borderRadius: 20, border: active ? `1.5px solid ${v.accent}` : "0.5px solid #ddd", background: active ? v.accentLight : "#fff", color: active ? v.accent : "#555", cursor: "pointer", fontWeight: active ? 600 : 400, whiteSpace: "nowrap", transition: "all 0.15s" }}>
                      {v.label}
                    </button>
                  );
                })}
                {key !== "trades" && <div style={{ width: "0.5px", background: "#e0e0e0", margin: "0 2px" }} />}
              </div>
            ))}
          </div>

          {/* Preview Area */}
          <div style={{ flex: 1, overflowY: "auto", padding: "24px", background: "#E8E7E3", display: "flex", justifyContent: "center" }}>
            <div ref={previewRef} style={{ width: "8.5in", maxWidth: "100%", boxShadow: "0 4px 24px rgba(0,0,0,0.15)" }}>
              {previewHTML ? (
                <div className="resume-page" dangerouslySetInnerHTML={{ __html: previewHTML }} />
              ) : (
                <div style={{ background: "#FDFCF9", minHeight: "11in", display: "flex", alignItems: "center", justifyContent: "center", flexDirection: "column", gap: 16, padding: "40px" }}>
                  <div style={{ width: 60, height: 60, borderRadius: "50%", background: "#f0eeea", display: "flex", alignItems: "center", justifyContent: "center" }}>
                    <div style={{ width: 24, height: 28, background: "#d0cdc7", borderRadius: 2 }} />
                  </div>
                  <div style={{ textAlign: "center" }}>
                    <div style={{ fontSize: 18, fontWeight: 600, color: "#555", marginBottom: 6 }}>Your resume preview will appear here</div>
                    <div style={{ fontSize: 13, color: "#888" }}>Paste your resume and click Parse, or try the sample</div>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Sticky Export Bar */}
      {parsedData && (
        <div style={{ position: "fixed", bottom: 24, right: 24, display: "flex", gap: 10, zIndex: 100 }}>
          <button onClick={handleWordExport} disabled={!!exporting}
            style={{ background: "#2563EB", color: "#fff", border: "none", padding: "11px 20px", borderRadius: 8, fontSize: 12, fontWeight: 600, cursor: exporting ? "wait" : "pointer", opacity: exporting && exporting !== "word" ? 0.6 : 1, boxShadow: "0 2px 12px rgba(37,99,235,0.35)" }}>
            {exporting === "word" ? "Exporting..." : "⬇ Download Word"}
          </button>
          <button onClick={handlePDFExport} disabled={!!exporting}
            style={{ background: "#1a1a1a", color: "#fff", border: "none", padding: "11px 20px", borderRadius: 8, fontSize: 12, fontWeight: 600, cursor: exporting ? "wait" : "pointer", opacity: exporting && exporting !== "pdf" ? 0.6 : 1, boxShadow: "0 2px 12px rgba(0,0,0,0.25)" }}>
            {exporting === "pdf" ? "Exporting..." : "⬇ Download PDF"}
          </button>
        </div>
      )}

      <style>{`
        @media print { body { margin: 0; } .resume-page { box-shadow: none; } }
        @media (max-width: 700px) { div[style*="width: 300px"] { width: 100% !important; border-right: none !important; border-bottom: 0.5px solid #ddd; } }
        button:hover { filter: brightness(0.95); }
      `}</style>
    </div>
  );
}
