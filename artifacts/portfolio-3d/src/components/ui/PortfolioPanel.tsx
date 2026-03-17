import { useEffect, useState } from "react";
import { portfolioData } from "../../data/portfolio";
import { Zone } from "../GameScene";

interface PortfolioPanelProps {
  zone: Zone;
}

function useIsMobile() {
  const [mobile, setMobile] = useState(() => window.innerWidth < 700);
  useEffect(() => {
    const handler = () => setMobile(window.innerWidth < 700);
    window.addEventListener("resize", handler);
    return () => window.removeEventListener("resize", handler);
  }, []);
  return mobile;
}

export function PortfolioPanel({ zone }: PortfolioPanelProps) {
  const [visible, setVisible] = useState(false);
  const [animIn, setAnimIn] = useState(false);
  const isMobile = useIsMobile();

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

  /* ── Mobile: slides up from bottom ── */
  if (isMobile) {
    return (
      <div
        style={{
          position: "absolute",
          bottom: 0,
          left: 0,
          right: 0,
          transform: `translateY(${animIn ? "0" : "100%"})`,
          transition: "transform 0.4s cubic-bezier(0.34, 1.2, 0.64, 1), opacity 0.3s ease",
          opacity: animIn ? 1 : 0,
          maxHeight: "52vh",
          overflowY: "auto",
          zIndex: 100,
          borderRadius: "16px 16px 0 0",
        }}
        className="portfolio-card"
      >
        {/* drag handle */}
        <div style={{
          width: "36px", height: "4px",
          background: "rgba(148,163,184,0.4)",
          borderRadius: "2px",
          margin: "10px auto 0",
        }} />
        <div style={{ padding: "0.75rem 1rem 5rem" }}>
          {zone === "about" && <AboutPanel />}
          {zone === "projects" && <ProjectsPanel />}
          {zone === "skills" && <SkillsPanel />}
          {zone === "contact" && <ContactPanel />}
        </div>
      </div>
    );
  }

  /* ── Desktop: slides in from right ── */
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

/* ── Panels ── */

function AboutPanel() {
  return (
    <div>
      <div style={{ display: "flex", alignItems: "center", gap: "12px", marginBottom: "0.75rem" }}>
        <div style={{
          width: 44, height: 44, flexShrink: 0,
          background: "linear-gradient(135deg, #3b82f6, #8b5cf6)",
          borderRadius: "50%",
          display: "flex", alignItems: "center", justifyContent: "center",
          fontSize: "14px", fontWeight: "bold", color: "#fff",
        }}>
          NU
        </div>
        <div>
          <h2 style={{ margin: 0, fontSize: "1.1rem", fontWeight: 700, color: "#f0f9ff" }}>
            {portfolioData.name}
          </h2>
          <p style={{ margin: 0, fontSize: "0.78rem", color: "#60a5fa" }}>
            {portfolioData.title}
          </p>
        </div>
      </div>

      <div style={{
        background: "rgba(59,130,246,0.1)",
        border: "1px solid rgba(59,130,246,0.3)",
        borderRadius: "8px",
        padding: "10px 12px",
        marginBottom: "0.75rem",
      }}>
        <p style={{ margin: 0, fontSize: "0.82rem", lineHeight: 1.6, color: "#bfdbfe" }}>
          {portfolioData.about}
        </p>
      </div>

      <h3 style={{ margin: "0 0 0.4rem", fontSize: "0.7rem", textTransform: "uppercase", letterSpacing: "0.1em", color: "#60a5fa" }}>
        Experience
      </h3>
      {portfolioData.experience.map((exp, i) => (
        <div key={i} style={{
          display: "flex", justifyContent: "space-between",
          padding: "7px 0",
          borderBottom: i < portfolioData.experience.length - 1 ? "1px solid rgba(59,130,246,0.15)" : "none",
        }}>
          <div>
            <div style={{ fontSize: "0.82rem", fontWeight: 600, color: "#e0f2fe" }}>{exp.role}</div>
            <div style={{ fontSize: "0.72rem", color: "#7dd3fc" }}>{exp.company}</div>
          </div>
          <div style={{ fontSize: "0.72rem", color: "#475569", alignSelf: "center" }}>{exp.years}</div>
        </div>
      ))}

      <div style={{
        marginTop: "0.6rem",
        padding: "7px 10px",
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
  return (
    <div>
      <h2 style={{ margin: "0 0 0.75rem", fontSize: "1rem", fontWeight: 700, color: "#f0f9ff" }} className="neon-purple">
        Projects
      </h2>
      {portfolioData.projects.map((project) => (
        <div key={project.id} style={{
          marginBottom: "0.6rem",
          padding: "10px 12px",
          background: `rgba(${colorRGB(project.color)}, 0.1)`,
          border: `1px solid ${project.color}44`,
          borderRadius: "8px",
        }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: "3px" }}>
            <h3 style={{ margin: 0, fontSize: "0.88rem", fontWeight: 700, color: project.color }}>
              {project.title}
            </h3>
            <span style={{ fontSize: "0.6rem", color: project.color, opacity: 0.8, marginLeft: "6px", whiteSpace: "nowrap", fontWeight: 600 }}>
              {project.role}
            </span>
          </div>
          <p style={{ margin: "0 0 7px", fontSize: "0.76rem", color: "#94a3b8", lineHeight: 1.5 }}>
            {project.description}
          </p>
          <div style={{ display: "flex", flexWrap: "wrap", gap: "3px" }}>
            {project.tech.map((t) => (
              <span key={t} style={{
                fontSize: "0.62rem",
                padding: "2px 7px",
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
      <h2 style={{ margin: "0 0 0.75rem", fontSize: "1rem", fontWeight: 700, color: "#f0f9ff" }}>
        Skills
      </h2>
      {portfolioData.skills.map((skill, i) => (
        <div key={i} style={{ marginBottom: "0.65rem" }}>
          <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "3px" }}>
            <span style={{ fontSize: "0.8rem", fontWeight: 600, color: "#e0f2fe" }}>{skill.name}</span>
            <span style={{ fontSize: "0.72rem", color: skill.color, fontWeight: 700 }}>{skill.level}%</span>
          </div>
          <div style={{ background: "rgba(255,255,255,0.08)", borderRadius: "4px", height: "6px", overflow: "hidden" }}>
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
      <h2 style={{ margin: "0 0 0.5rem", fontSize: "1rem", fontWeight: 700, color: "#f0f9ff" }}>
        Get In Touch
      </h2>
      <p style={{ margin: "0 0 0.75rem", fontSize: "0.8rem", color: "#94a3b8", lineHeight: 1.5 }}>
        Ready to build something amazing together?
      </p>
      {items.map((item, i) => (
        <div key={i} style={{
          display: "flex", alignItems: "center", gap: "10px",
          padding: "9px 11px",
          marginBottom: "7px",
          background: `${item.color}18`,
          border: `1px solid ${item.color}44`,
          borderRadius: "8px",
        }}>
          <span style={{ fontSize: "1rem" }}>{item.icon}</span>
          <div style={{ minWidth: 0 }}>
            <div style={{ fontSize: "0.65rem", textTransform: "uppercase", letterSpacing: "0.08em", color: item.color, fontWeight: 700 }}>
              {item.label}
            </div>
            <div style={{ fontSize: "0.78rem", color: "#cbd5e1", fontWeight: 500, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>
              {item.value}
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}

function colorRGB(hex: string): string {
  const map: Record<string, string> = {
    "#3b82f6": "59,130,246",
    "#8b5cf6": "139,92,246",
    "#06b6d4": "6,182,212",
    "#10b981": "16,185,129",
  };
  return map[hex] ?? "59,130,246";
}
