"use client";

export default function Home({ onStart, theme, onCycleTheme }) {
  const isLight = theme === "light";
  const isFull = theme === "fullDark";
  const brandPrimary = "#2C216D";

  const bg = isLight ? "#FFFFFF" : isFull ? "#000000" : "#110E24";
  const textPrimary = isLight ? "#2C216D" : "#FFFFFF";
  const textSecondary = isLight ? "#4A4270" : isFull ? "rgba(255,255,255,0.55)" : "rgba(255,255,255,0.62)";
  const textDim = isLight ? "#8578AC" : isFull ? "rgba(255,255,255,0.30)" : "rgba(255,255,255,0.38)";
  const toggleBorder = isLight ? "1.5px solid rgba(44,33,109,0.15)" : isFull ? "1.5px solid rgba(255,255,255,0.08)" : "1.5px solid rgba(255,255,255,0.12)";
  const toggleBg = isLight ? "rgba(44,33,109,0.06)" : isFull ? "rgba(255,255,255,0.04)" : "rgba(255,255,255,0.06)";
  const toggleColor = isLight ? brandPrimary : "#FFFFFF";
  const toggleLabel = theme === "dark" ? "● Full Dark" : isFull ? "☀ Claro" : "☾ Oscuro";
  const logoBorder = isLight ? "2px solid rgba(44,33,109,0.12)" : isFull ? "2px solid rgba(255,255,255,0.06)" : "2px solid rgba(255,255,255,0.12)";
  const brandNameColor = isLight ? brandPrimary : "#FFFFFF";
  const h1Gradient = isLight ? `linear-gradient(135deg, ${brandPrimary} 0%, #3D2F8F 100%)` : isFull ? "linear-gradient(135deg, #FFFFFF 0%, #666666 100%)" : "linear-gradient(135deg, #FFFFFF 0%, #8578AC 100%)";
  const ctaBg = isFull ? "linear-gradient(135deg, #FFFFFF, #CCCCCC)" : `linear-gradient(135deg, ${brandPrimary}, #3D2F8F)`;
  const ctaColor = isFull ? "#000000" : "#FFFFFF";
  const ctaShadow = isFull ? "0 4px 24px rgba(255,255,255,0.1)" : "0 4px 24px rgba(44,33,109,0.3)";

  return (
    <div style={{ minHeight: "100vh", background: bg, color: textPrimary, fontFamily: "'Montserrat',-apple-system,system-ui,sans-serif", display: "flex", alignItems: "center", justifyContent: "center", transition: "background-color 0.25s ease, color 0.25s ease" }}>
      {/* Theme toggle */}
      <button onClick={onCycleTheme} style={{
        position: "fixed", top: 16, right: 16, zIndex: 50,
        display: "inline-flex", alignItems: "center", gap: 6,
        height: 36, padding: "0 14px", borderRadius: 8,
        border: toggleBorder, background: toggleBg, color: toggleColor,
        fontSize: 13, fontWeight: 600, cursor: "pointer",
        transition: "all 0.2s ease",
      }}>
        {toggleLabel}
      </button>

      <div style={{ maxWidth: 480, textAlign: "center", padding: 32 }}>
        {/* Logo */}
        <div style={{ marginBottom: 16, display: "flex", justifyContent: "center" }}>
          <img src="/studdeo-logo.png" alt="Studdeo" style={{ width: 56, height: 56, borderRadius: "50%", objectFit: "cover", border: logoBorder }} />
        </div>
        <div style={{ fontSize: 14, fontWeight: 800, letterSpacing: 5, color: brandNameColor, textTransform: "uppercase", marginBottom: 20 }}>Studdeo</div>
        <h1 style={{ fontSize: 32, fontWeight: 900, margin: "0 0 12px", lineHeight: 1.2, background: h1Gradient, WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>
          Principios y Estructura Económica
        </h1>
        <p style={{ fontSize: 15, color: textSecondary, lineHeight: 1.7, margin: "0 0 32px" }}>
          52 preguntas de examen. Respondelas todas y obtené tu radiografía de conocimiento: un mapa visual que muestra exactamente qué sabés y qué necesitás repasar.
        </p>
        <button onClick={onStart} style={{
          background: ctaBg, color: ctaColor,
          border: "none", borderRadius: 16, padding: "18px 40px", fontSize: 18,
          fontWeight: 700, cursor: "pointer", boxShadow: ctaShadow,
          transition: "all 0.3s",
        }}
          onMouseEnter={e => e.currentTarget.style.transform = "scale(1.03)"}
          onMouseLeave={e => e.currentTarget.style.transform = "scale(1)"}
        >
          Comenzar entrenamiento
        </button>
        <div style={{ marginTop: 20, fontSize: 13, color: textDim }}>
          ≈ 15 minutos · Sin ver resultados hasta el final
        </div>
      </div>
    </div>
  );
}
