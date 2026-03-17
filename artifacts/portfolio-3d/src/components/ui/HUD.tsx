import { Zone } from "../GameScene";

const ZONE_NAMES: Record<Zone, string> = {
  none: "",
  about: "ABOUT ME",
  projects: "PROJECTS",
  skills: "SKILLS",
  contact: "CONTACT",
};

const ZONE_COLORS: Record<Zone, string> = {
  none: "#3b82f6",
  about: "#3b82f6",
  projects: "#8b5cf6",
  skills: "#06b6d4",
  contact: "#10b981",
};

interface HUDProps {
  zone: Zone;
  speed: number;
}

export function HUD({ zone, speed }: HUDProps) {
  const color = ZONE_COLORS[zone];

  return (
    <>
      {/* Top title bar */}
      <div style={{
        position: "absolute",
        top: "1.5rem",
        left: "50%",
        transform: "translateX(-50%)",
        textAlign: "center",
        pointerEvents: "none",
        zIndex: 50,
      }}>
        <h1 style={{
          margin: 0,
          fontSize: "1.5rem",
          fontWeight: 900,
          letterSpacing: "0.15em",
          color: "#f0f9ff",
          textShadow: "0 0 20px rgba(99,179,237,0.6), 0 0 40px rgba(99,179,237,0.3)",
          textTransform: "uppercase",
        }}>
          Naji Ullah
        </h1>
        <p style={{
          margin: "2px 0 0",
          fontSize: "0.7rem",
          letterSpacing: "0.25em",
          color: "#60a5fa",
          textTransform: "uppercase",
        }}>
          Full Stack Engineer &mdash; Drive to Explore
        </p>
      </div>

      {/* Zone indicator */}
      {zone !== "none" && (
        <div style={{
          position: "absolute",
          top: "1.5rem",
          left: "1.5rem",
          zIndex: 50,
          pointerEvents: "none",
        }}>
          <div className="hud-panel" style={{ padding: "10px 16px" }}>
            <div style={{
              fontSize: "0.6rem",
              letterSpacing: "0.2em",
              color: "#64748b",
              marginBottom: "2px",
            }}>ENTERING ZONE</div>
            <div style={{
              fontSize: "1rem",
              fontWeight: 800,
              color,
              letterSpacing: "0.1em",
              textShadow: `0 0 10px ${color}88`,
            }}>
              {ZONE_NAMES[zone]}
            </div>
          </div>
        </div>
      )}

      {/* Speedometer */}
      <div style={{
        position: "absolute",
        bottom: "1.5rem",
        left: "1.5rem",
        zIndex: 50,
        pointerEvents: "none",
      }}>
        <div className="hud-panel" style={{ padding: "10px 16px", minWidth: "90px", textAlign: "center" }}>
          <div style={{
            fontSize: "1.6rem",
            fontWeight: 900,
            color: "#60a5fa",
            lineHeight: 1,
            textShadow: "0 0 10px rgba(96,165,250,0.6)",
          }}>
            {Math.abs(Math.round(speed * 3.6))}
          </div>
          <div style={{ fontSize: "0.6rem", color: "#475569", letterSpacing: "0.1em", marginTop: "2px" }}>
            KM/H
          </div>
        </div>
      </div>

      {/* Minimap */}
      <Minimap zone={zone} />

      {/* Controls hint */}
      <ControlsHint />
    </>
  );
}

function Minimap({ zone }: { zone: Zone }) {
  const zones = [
    { id: "about", x: 25, y: 25, color: "#3b82f6", label: "A" },
    { id: "projects", x: 75, y: 25, color: "#8b5cf6", label: "P" },
    { id: "skills", x: 25, y: 75, color: "#06b6d4", label: "S" },
    { id: "contact", x: 75, y: 75, color: "#10b981", label: "C" },
  ];

  return (
    <div style={{
      position: "absolute",
      bottom: "1.5rem",
      right: "1.5rem",
      zIndex: 50,
      pointerEvents: "none",
    }}>
      <div className="hud-panel" style={{ padding: "10px", width: "120px" }}>
        <div style={{ fontSize: "0.55rem", letterSpacing: "0.15em", color: "#475569", marginBottom: "6px", textAlign: "center" }}>
          MINIMAP
        </div>
        <div style={{
          position: "relative",
          width: "100px",
          height: "100px",
          background: "rgba(0,0,0,0.4)",
          border: "1px solid rgba(99,179,237,0.2)",
          borderRadius: "4px",
        }}>
          {/* Roads */}
          <div style={{
            position: "absolute",
            top: "47%", left: "5%",
            width: "90%", height: "6%",
            background: "rgba(59,130,246,0.2)",
          }} />
          <div style={{
            position: "absolute",
            left: "47%", top: "5%",
            width: "6%", height: "90%",
            background: "rgba(59,130,246,0.2)",
          }} />
          {/* Zone dots */}
          {zones.map((z) => (
            <div key={z.id} style={{
              position: "absolute",
              left: `${z.x - 8}%`,
              top: `${z.y - 8}%`,
              width: "16%",
              height: "16%",
              background: z.id === zone ? z.color : `${z.color}55`,
              borderRadius: "50%",
              border: `1px solid ${z.color}`,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: "0.45rem",
              fontWeight: 700,
              color: "#fff",
              transition: "background 0.3s",
              boxShadow: z.id === zone ? `0 0 8px ${z.color}` : "none",
            }}>
              {z.label}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function ControlsHint() {
  return (
    <div style={{
      position: "absolute",
      bottom: "1.5rem",
      left: "50%",
      transform: "translateX(-50%)",
      zIndex: 50,
      pointerEvents: "none",
      display: "flex",
      gap: "12px",
      alignItems: "center",
    }}>
      <div className="hud-panel" style={{ padding: "6px 12px", display: "flex", gap: "8px", alignItems: "center" }}>
        <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: "2px" }}>
          <span className="key-badge">W</span>
          <div style={{ display: "flex", gap: "2px" }}>
            <span className="key-badge">A</span>
            <span className="key-badge">S</span>
            <span className="key-badge">D</span>
          </div>
        </div>
        <span style={{ fontSize: "0.65rem", color: "#475569" }}>or</span>
        <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: "2px" }}>
          <span className="key-badge">↑</span>
          <div style={{ display: "flex", gap: "2px" }}>
            <span className="key-badge">←</span>
            <span className="key-badge">↓</span>
            <span className="key-badge">→</span>
          </div>
        </div>
        <span style={{ fontSize: "0.65rem", color: "#475569" }}>Drive to explore</span>
      </div>
    </div>
  );
}
