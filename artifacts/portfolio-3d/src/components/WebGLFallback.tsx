import { portfolioData } from "../data/portfolio";

export function WebGLFallback() {
  return (
    <div style={{
      width: "100vw",
      height: "100vh",
      background: "radial-gradient(ellipse at center, #0f1f3d 0%, #020817 70%)",
      color: "#f0f9ff",
      fontFamily: "'Inter', sans-serif",
      overflow: "auto",
      padding: "2rem",
      boxSizing: "border-box",
    }}>
      {/* Header */}
      <div style={{ textAlign: "center", marginBottom: "3rem", paddingTop: "2rem" }}>
        <div style={{ fontSize: "3rem", marginBottom: "1rem" }}>🏎️</div>
        <h1 style={{
          fontSize: "3rem",
          fontWeight: 900,
          margin: "0 0 0.5rem",
          background: "linear-gradient(135deg, #60a5fa, #a78bfa)",
          WebkitBackgroundClip: "text",
          WebkitTextFillColor: "transparent",
        }}>
          {portfolioData.name}
        </h1>
        <p style={{ color: "#60a5fa", fontSize: "1.1rem", margin: "0 0 0.5rem" }}>
          {portfolioData.title}
        </p>
        <p style={{ color: "#64748b", fontSize: "0.85rem" }}>
          3D Drive Portfolio (WebGL required for interactive mode)
        </p>
      </div>

      {/* Content grid */}
      <div style={{
        display: "grid",
        gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))",
        gap: "1.5rem",
        maxWidth: "1200px",
        margin: "0 auto",
      }}>
        {/* About */}
        <div style={{
          background: "rgba(59,130,246,0.08)",
          border: "1px solid rgba(59,130,246,0.3)",
          borderRadius: "16px",
          padding: "1.5rem",
        }}>
          <h2 style={{ color: "#3b82f6", marginTop: 0, fontSize: "1rem", letterSpacing: "0.1em", textTransform: "uppercase" }}>
            About Me
          </h2>
          <p style={{ color: "#bfdbfe", lineHeight: 1.7, fontSize: "0.9rem" }}>
            {portfolioData.about}
          </p>
          <h3 style={{ color: "#60a5fa", fontSize: "0.8rem", textTransform: "uppercase", letterSpacing: "0.1em" }}>
            Experience
          </h3>
          {portfolioData.experience.map((e, i) => (
            <div key={i} style={{ marginBottom: "0.5rem" }}>
              <div style={{ color: "#e0f2fe", fontSize: "0.85rem", fontWeight: 600 }}>{e.role}</div>
              <div style={{ color: "#7dd3fc", fontSize: "0.75rem" }}>{e.company} &middot; {e.years}</div>
            </div>
          ))}
        </div>

        {/* Projects */}
        <div style={{
          background: "rgba(139,92,246,0.08)",
          border: "1px solid rgba(139,92,246,0.3)",
          borderRadius: "16px",
          padding: "1.5rem",
        }}>
          <h2 style={{ color: "#8b5cf6", marginTop: 0, fontSize: "1rem", letterSpacing: "0.1em", textTransform: "uppercase" }}>
            Projects
          </h2>
          {portfolioData.projects.map((p) => (
            <div key={p.id} style={{
              marginBottom: "0.75rem",
              padding: "0.75rem",
              background: `${p.color}15`,
              border: `1px solid ${p.color}44`,
              borderRadius: "8px",
            }}>
              <div style={{ color: p.color, fontWeight: 700, fontSize: "0.9rem" }}>{p.title}</div>
              <div style={{ color: "#94a3b8", fontSize: "0.78rem", lineHeight: 1.5 }}>{p.description}</div>
            </div>
          ))}
        </div>

        {/* Skills */}
        <div style={{
          background: "rgba(6,182,212,0.08)",
          border: "1px solid rgba(6,182,212,0.3)",
          borderRadius: "16px",
          padding: "1.5rem",
        }}>
          <h2 style={{ color: "#06b6d4", marginTop: 0, fontSize: "1rem", letterSpacing: "0.1em", textTransform: "uppercase" }}>
            Skills
          </h2>
          {portfolioData.skills.map((s, i) => (
            <div key={i} style={{ marginBottom: "0.75rem" }}>
              <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "3px" }}>
                <span style={{ color: "#e0f2fe", fontSize: "0.82rem", fontWeight: 600 }}>{s.name}</span>
                <span style={{ color: s.color, fontSize: "0.75rem", fontWeight: 700 }}>{s.level}%</span>
              </div>
              <div style={{ background: "rgba(255,255,255,0.08)", borderRadius: "4px", height: "5px" }}>
                <div style={{
                  width: `${s.level}%`,
                  height: "100%",
                  background: `linear-gradient(90deg, ${s.color}, ${s.color}88)`,
                  borderRadius: "4px",
                }} />
              </div>
            </div>
          ))}
        </div>

        {/* Contact */}
        <div style={{
          background: "rgba(16,185,129,0.08)",
          border: "1px solid rgba(16,185,129,0.3)",
          borderRadius: "16px",
          padding: "1.5rem",
        }}>
          <h2 style={{ color: "#10b981", marginTop: 0, fontSize: "1rem", letterSpacing: "0.1em", textTransform: "uppercase" }}>
            Contact
          </h2>
          {[
            { icon: "✉️", label: "Email", value: portfolioData.contact.email },
            { icon: "🐙", label: "GitHub", value: portfolioData.contact.github },
            { icon: "💼", label: "LinkedIn", value: portfolioData.contact.linkedin },
            { icon: "🐦", label: "Twitter", value: portfolioData.contact.twitter },
          ].map((c, i) => (
            <div key={i} style={{
              display: "flex", gap: "10px", alignItems: "center",
              padding: "8px 0",
              borderBottom: i < 3 ? "1px solid rgba(16,185,129,0.15)" : "none",
            }}>
              <span>{c.icon}</span>
              <div>
                <div style={{ color: "#6ee7b7", fontSize: "0.7rem", textTransform: "uppercase", fontWeight: 700 }}>{c.label}</div>
                <div style={{ color: "#94a3b8", fontSize: "0.82rem" }}>{c.value}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
