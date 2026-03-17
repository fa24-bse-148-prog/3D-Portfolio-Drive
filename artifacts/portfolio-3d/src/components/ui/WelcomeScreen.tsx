import { useState } from "react";

interface WelcomeScreenProps {
  onStart: () => void;
}

export function WelcomeScreen({ onStart }: WelcomeScreenProps) {
  const [leaving, setLeaving] = useState(false);

  const handleStart = () => {
    setLeaving(true);
    setTimeout(onStart, 600);
  };

  return (
    <div style={{
      position: "absolute",
      inset: 0,
      zIndex: 200,
      display: "flex",
      flexDirection: "column",
      alignItems: "center",
      justifyContent: "center",
      background: "radial-gradient(ellipse at center, #0f1f3d 0%, #020817 70%)",
      transition: "opacity 0.6s ease",
      opacity: leaving ? 0 : 1,
    }}>
      {/* Animated rings */}
      <div style={{
        position: "absolute",
        inset: 0,
        overflow: "hidden",
        pointerEvents: "none",
      }}>
        {[80, 160, 240, 320].map((r, i) => (
          <div key={i} style={{
            position: "absolute",
            top: "50%", left: "50%",
            width: r * 2, height: r * 2,
            marginLeft: -r, marginTop: -r,
            border: `1px solid rgba(59,130,246,${0.15 - i * 0.03})`,
            borderRadius: "50%",
            animation: `spin ${8 + i * 4}s linear infinite`,
          }} />
        ))}
      </div>

      <style>{`
        @keyframes spin { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }
        @keyframes float { 0%,100% { transform: translateY(0px); } 50% { transform: translateY(-12px); } }
        @keyframes fadeInUp { from { opacity: 0; transform: translateY(30px); } to { opacity: 1; transform: translateY(0); } }
        @keyframes glow { 0%,100% { text-shadow: 0 0 20px rgba(99,179,237,0.6), 0 0 40px rgba(99,179,237,0.3); } 50% { text-shadow: 0 0 40px rgba(99,179,237,1), 0 0 80px rgba(99,179,237,0.6); } }
      `}</style>

      {/* Car icon */}
      <div style={{
        fontSize: "4rem",
        marginBottom: "1.5rem",
        animation: "float 3s ease-in-out infinite",
      }}>
        🏎️
      </div>

      {/* Main title */}
      <h1 style={{
        fontSize: "clamp(2.5rem, 6vw, 4rem)",
        fontWeight: 900,
        color: "#f0f9ff",
        margin: "0 0 0.5rem",
        letterSpacing: "0.08em",
        textTransform: "uppercase",
        animation: "glow 3s ease-in-out infinite",
      }}>
        Alex Rivera
      </h1>

      <p style={{
        fontSize: "0.9rem",
        letterSpacing: "0.3em",
        color: "#60a5fa",
        margin: "0 0 2rem",
        textTransform: "uppercase",
        animation: "fadeInUp 0.8s ease 0.3s both",
      }}>
        Creative Full-Stack Developer
      </p>

      {/* Description */}
      <p style={{
        maxWidth: "500px",
        textAlign: "center",
        color: "#64748b",
        fontSize: "0.9rem",
        lineHeight: 1.7,
        margin: "0 0 2.5rem",
        padding: "0 1rem",
        animation: "fadeInUp 0.8s ease 0.5s both",
      }}>
        Welcome to my interactive 3D portfolio. 
        Drive your car through the city to discover my work, skills, and story.
      </p>

      {/* Zone indicators */}
      <div style={{
        display: "flex",
        gap: "1rem",
        marginBottom: "2.5rem",
        flexWrap: "wrap",
        justifyContent: "center",
        padding: "0 1rem",
        animation: "fadeInUp 0.8s ease 0.7s both",
      }}>
        {[
          { label: "About Me", color: "#3b82f6", dir: "NW" },
          { label: "Projects", color: "#8b5cf6", dir: "NE" },
          { label: "Skills", color: "#06b6d4", dir: "SW" },
          { label: "Contact", color: "#10b981", dir: "SE" },
        ].map((zone) => (
          <div key={zone.label} style={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: "4px",
          }}>
            <div style={{
              width: "40px", height: "40px",
              borderRadius: "50%",
              background: `${zone.color}22`,
              border: `2px solid ${zone.color}`,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: "0.65rem",
              fontWeight: 800,
              color: zone.color,
              letterSpacing: "0.05em",
            }}>
              {zone.dir}
            </div>
            <span style={{ fontSize: "0.68rem", color: "#94a3b8" }}>{zone.label}</span>
          </div>
        ))}
      </div>

      {/* Start button */}
      <button
        onClick={handleStart}
        style={{
          padding: "14px 48px",
          fontSize: "1rem",
          fontWeight: 700,
          letterSpacing: "0.15em",
          textTransform: "uppercase",
          color: "#fff",
          background: "linear-gradient(135deg, #1d4ed8, #7c3aed)",
          border: "none",
          borderRadius: "50px",
          cursor: "pointer",
          boxShadow: "0 0 30px rgba(99,179,237,0.4), 0 10px 40px rgba(0,0,0,0.4)",
          transition: "transform 0.2s, box-shadow 0.2s",
          animation: "fadeInUp 0.8s ease 0.9s both",
        }}
        onMouseEnter={(e) => {
          (e.target as HTMLButtonElement).style.transform = "scale(1.05)";
          (e.target as HTMLButtonElement).style.boxShadow = "0 0 50px rgba(99,179,237,0.6), 0 15px 50px rgba(0,0,0,0.5)";
        }}
        onMouseLeave={(e) => {
          (e.target as HTMLButtonElement).style.transform = "scale(1)";
          (e.target as HTMLButtonElement).style.boxShadow = "0 0 30px rgba(99,179,237,0.4), 0 10px 40px rgba(0,0,0,0.4)";
        }}
      >
        Start Driving 🏁
      </button>
    </div>
  );
}
