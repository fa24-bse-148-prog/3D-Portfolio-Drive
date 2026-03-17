import { useEffect, useState } from "react";
import { portfolioData } from "../../data/portfolio";
import { Zone } from "../GameScene";

interface PortfolioPanelProps {
  zone: Zone;
}

export function PortfolioPanel({ zone }: PortfolioPanelProps) {
  const [visible, setVisible] = useState(false);
  const [animIn, setAnimIn] = useState(false);

  useEffect(() => {
    if (zone !== "none") {
      setVisible(true);
      requestAnimationFrame(() => setAnimIn(true));
      return;
    }
    setAnimIn(false);
    const t = setTimeout(() => setVisible(false), 400);
    return () => { clearTimeout(t); };
  }, [zone]);

  if (!visible) return null;

  return (
    <div
      style={{
        position: "absolute",
        top: "50%",
        right: "2rem",
        transform: `translateY(-50%) translateX(${animIn ? "0" : "120%"})`,
        transition: "transform 0.4s cubic-bezier(0.34, 1.56, 0.64, 1), opacity 0.3s ease",
        opacity: animIn ? 1 : 0,
        width: "380px",
        maxHeight: "80vh",
        overflowY: "auto",
        zIndex: 100,
      }}
      className="portfolio-card"
    >
      <div style={{ padding: "1.5rem" }}>
        {zone === "about" && <AboutPanel />}
        {zone === "projects" && <ProjectsPanel />}
        {zone === "skills" && <SkillsPanel />}
        {zone === "contact" && <ContactPanel />}
      </div>
    </div>
  );
}

function AboutPanel() {
  return (
    <div>
      <div style={{ display: "flex", alignItems: "center", gap: "12px", marginBottom: "1rem" }}>
        <div style={{
          width: 48, height: 48,
          background: "linear-gradient(135deg, #3b82f6, #8b5cf6)",
          borderRadius: "50%",
          display: "flex", alignItems: "center", justifyContent: "center",
          fontSize: "20px", fontWeight: "bold",
        }}>
          AR
        </div>
        <div>
          <h2 style={{ margin: 0, fontSize: "1.25rem", fontWeight: 700, color: "#f0f9ff" }}>
            {portfolioData.name}
          </h2>
          <p style={{ margin: 0, fontSize: "0.8rem", color: "#60a5fa" }}>
            {portfolioData.title}
          </p>
        </div>
      </div>

      <div style={{
        background: "rgba(59,130,246,0.1)",
        border: "1px solid rgba(59,130,246,0.3)",
        borderRadius: "8px",
        padding: "12px",
        marginBottom: "1rem",
      }}>
        <p style={{ margin: 0, fontSize: "0.85rem", lineHeight: 1.6, color: "#bfdbfe" }}>
          {portfolioData.about}
        </p>
      </div>

      <h3 style={{ margin: "0 0 0.5rem", fontSize: "0.75rem", textTransform: "uppercase", letterSpacing: "0.1em", color: "#60a5fa" }}>
        Experience
      </h3>
      {portfolioData.experience.map((exp, i) => (
        <div key={i} style={{
          display: "flex", justifyContent: "space-between",
          padding: "8px 0",
          borderBottom: i < portfolioData.experience.length - 1 ? "1px solid rgba(59,130,246,0.15)" : "none",
        }}>
          <div>
            <div style={{ fontSize: "0.85rem", fontWeight: 600, color: "#e0f2fe" }}>{exp.role}</div>
            <div style={{ fontSize: "0.75rem", color: "#7dd3fc" }}>{exp.company}</div>
          </div>
          <div style={{ fontSize: "0.75rem", color: "#475569", alignSelf: "center" }}>{exp.years}</div>
        </div>
      ))}
      <div style={{
        marginTop: "0.75rem",
        padding: "8px 10px",
        background: "rgba(59,130,246,0.08)",
        borderRadius: "6px",
        fontSize: "0.75rem",
        color: "#7dd3fc",
      }}>
        🎓 {portfolioData.education}
      </div>
    </div>
  );
}

function ProjectsPanel() {
  const colors: Record<number, string> = {
    1: "#3b82f6",
    2: "#8b5cf6",
    3: "#06b6d4",
    4: "#10b981",
  };
  
  return (
    <div>
      <h2 style={{ margin: "0 0 1rem", fontSize: "1.1rem", fontWeight: 700, color: "#f0f9ff" }} className="neon-purple">
        Projects
      </h2>
      {portfolioData.projects.map((project) => (
        <div key={project.id} style={{
          marginBottom: "0.75rem",
          padding: "12px",
          background: `rgba(${project.color === "#3b82f6" ? "59,130,246" : project.color === "#8b5cf6" ? "139,92,246" : project.color === "#06b6d4" ? "6,182,212" : "16,185,129"}, 0.1)`,
          border: `1px solid ${project.color}44`,
          borderRadius: "8px",
        }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "start", marginBottom: "2px" }}>
            <h3 style={{ margin: 0, fontSize: "0.9rem", fontWeight: 700, color: project.color }}>
              {project.title}
            </h3>
            <span style={{ fontSize: "0.62rem", color: project.color, opacity: 0.8, marginLeft: "6px", whiteSpace: "nowrap", fontWeight: 600 }}>
              {project.role}
            </span>
          </div>
          <p style={{ margin: "0 0 8px", fontSize: "0.78rem", color: "#94a3b8", lineHeight: 1.5 }}>
            {project.description}
          </p>
          <div style={{ display: "flex", flexWrap: "wrap", gap: "4px" }}>
            {project.tech.map((t) => (
              <span key={t} style={{
                fontSize: "0.65rem",
                padding: "2px 8px",
                background: `${project.color}22`,
                border: `1px solid ${project.color}55`,
                borderRadius: "4px",
                color: project.color,
                fontWeight: 600,
              }}>{t}</span>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}

function SkillsPanel() {
  return (
    <div>
      <h2 style={{ margin: "0 0 1rem", fontSize: "1.1rem", fontWeight: 700, color: "#f0f9ff" }}>
        Skills
      </h2>
      {portfolioData.skills.map((skill, i) => (
        <div key={i} style={{ marginBottom: "0.75rem" }}>
          <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "4px" }}>
            <span style={{ fontSize: "0.82rem", fontWeight: 600, color: "#e0f2fe" }}>{skill.name}</span>
            <span style={{ fontSize: "0.75rem", color: skill.color, fontWeight: 700 }}>{skill.level}%</span>
          </div>
          <div style={{
            background: "rgba(255,255,255,0.08)",
            borderRadius: "4px",
            height: "6px",
            overflow: "hidden",
          }}>
            <div
              className="skill-bar"
              style={{
                width: `${skill.level}%`,
                height: "100%",
                background: `linear-gradient(90deg, ${skill.color}, ${skill.color}88)`,
                boxShadow: `0 0 8px ${skill.color}88`,
                borderRadius: "4px",
                transition: "width 1s ease",
              }}
            />
          </div>
        </div>
      ))}
    </div>
  );
}

function ContactPanel() {
  const items = [
    { icon: "✉️", label: "Email", value: portfolioData.contact.email, color: "#3b82f6" },
    { icon: "📞", label: "Phone", value: portfolioData.contact.phone, color: "#10b981" },
    { icon: "🐙", label: "GitHub", value: portfolioData.contact.github, color: "#8b5cf6" },
    { icon: "💼", label: "LinkedIn", value: portfolioData.contact.linkedin, color: "#06b6d4" },
  ];

  return (
    <div>
      <h2 style={{ margin: "0 0 1rem", fontSize: "1.1rem", fontWeight: 700, color: "#f0f9ff" }}>
        Get In Touch
      </h2>
      <p style={{ margin: "0 0 1.25rem", fontSize: "0.82rem", color: "#94a3b8", lineHeight: 1.6 }}>
        Ready to build something amazing together? I'm always open to discussing new opportunities.
      </p>
      {items.map((item, i) => (
        <div key={i} style={{
          display: "flex", alignItems: "center", gap: "12px",
          padding: "10px 12px",
          marginBottom: "8px",
          background: `${item.color}18`,
          border: `1px solid ${item.color}44`,
          borderRadius: "8px",
          cursor: "pointer",
        }}>
          <span style={{ fontSize: "1.1rem" }}>{item.icon}</span>
          <div>
            <div style={{ fontSize: "0.7rem", textTransform: "uppercase", letterSpacing: "0.08em", color: item.color, fontWeight: 700 }}>
              {item.label}
            </div>
            <div style={{ fontSize: "0.82rem", color: "#cbd5e1", fontWeight: 500 }}>
              {item.value}
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}
