"use client";

import { useEffect, useRef, useState } from "react";
import { NODES, LINKS, MOD, sHex, sRgb } from "@/constants/nebulosa-data";

export default function ResultsMap({ scores, onRetrain, theme, onCycleTheme }) {
  const canvasRef = useRef(null);
  const raf = useRef(null);
  const cam = useRef({ x: 0, y: 0, s: 1 });
  const drag = useRef({});
  const dims = useRef({ w: 800, h: 600 });
  const time = useRef(0);
  const nodeMap = useRef({});
  const themeRef = useRef(theme);
  useEffect(() => { themeRef.current = theme; }, [theme]);

  // SSR Protection: only render canvas after mount
  const [isMounted, setIsMounted] = useState(false);
  useEffect(() => { setIsMounted(true); }, []);

  useEffect(() => { const m = {}; NODES.forEach(n => m[n.id] = n); nodeMap.current = m; }, []);

  // Resize handler
  useEffect(() => {
    if (!isMounted) return;
    const resize = () => {
      const c = canvasRef.current; if (!c) return;
      const p = c.parentElement;
      const w = p.clientWidth, h = p.clientHeight;
      const dpr = Math.min(window.devicePixelRatio, 2);
      c.width = w * dpr; c.height = h * dpr;
      c.style.width = w + "px"; c.style.height = h + "px";
      dims.current = { w, h };
      cam.current.s = Math.min(w, h) / 850;
    };
    resize(); window.addEventListener("resize", resize);
    return () => window.removeEventListener("resize", resize);
  }, [isMounted]);

  // Animation loop with proper cleanup (cancelAnimationFrame)
  useEffect(() => {
    if (!isMounted) return;

    const loop = () => {
      raf.current = requestAnimationFrame(loop);
      time.current += 0.016;
      const t = time.current;
      const c = canvasRef.current; if (!c) return;
      const ctx = c.getContext("2d");
      const { w, h } = dims.current;
      const dpr = c.width / w;
      const cm = cam.current;

      const tm = themeRef.current;
      const isLt = tm === "light";
      const isFd = tm === "fullDark";
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      // Background — Studdeo themed (3 modes)
      ctx.fillStyle = isLt ? "#FFFFFF" : isFd ? "#000000" : "#110E24";
      ctx.fillRect(0, 0, w, h);

      // Grid lines (Studdeo style — 32px spacing)
      ctx.strokeStyle = isLt ? "rgba(44,33,109,0.04)" : isFd ? "rgba(255,255,255,0.025)" : "rgba(255,255,255,0.04)";
      ctx.lineWidth = 1;
      for (let gx = 0; gx <= w; gx += 32) { ctx.beginPath(); ctx.moveTo(gx, 0); ctx.lineTo(gx, h); ctx.stroke(); }
      for (let gy = 0; gy <= h; gy += 32) { ctx.beginPath(); ctx.moveTo(0, gy); ctx.lineTo(w, gy); ctx.stroke(); }

      ctx.save();
      ctx.translate(w / 2 + cm.x, h / 2 + cm.y);
      ctx.scale(cm.s, cm.s);

      // Module zone labels
      const labelAlpha = isLt ? "18" : isFd ? "15" : "20";
      [{ id: "mod1", y: -380, l: "I · TECNOLOGÍA Y PRODUCCIÓN" }, { id: "mod2", y: 10, l: "II · OFERTA Y DEMANDA" }, { id: "mod3", y: 290, l: "III · MERCADO" }].forEach(z => {
        ctx.font = `700 ${11}px 'Montserrat',-apple-system,system-ui,sans-serif`;
        ctx.textAlign = "center"; ctx.fillStyle = MOD[z.id].hex + labelAlpha;
        ctx.fillText(z.l, 0, z.y);
      });

      // Links
      const nm = nodeMap.current;
      LINKS.forEach(l => {
        const src = nm[l.s], tgt = nm[l.t]; if (!src || !tgt) return;
        const ss = scores[l.s], ts = scores[l.t];
        const bothEval = ss !== null && ts !== null;
        const avg = bothEval ? ((ss || 0) + (ts || 0)) / 2 : null;
        const sc = sRgb(avg); const mc = MOD[src.group]?.rgb || [70,80,100];
        const rgb = sc || mc;
        const baseLa = avg !== null ? 0.06 + ((avg || 0) / 100) * 0.3 : 0.03;
        const la = (!isLt && avg !== null && avg < 50) ? Math.max(baseLa, 0.28) : baseLa;
        const mx = (src.x + tgt.x) / 2, my = (src.y + tgt.y) / 2;
        const dx = tgt.x - src.x, dy = tgt.y - src.y;
        const dist = Math.sqrt(dx * dx + dy * dy) || 1;
        const cu = (l.cross ? dist * 0.2 : dist * 0.08);
        const nx = (-dy / dist) * cu, ny = (dx / dist) * cu;

        ctx.beginPath(); ctx.moveTo(src.x, src.y);
        ctx.quadraticCurveTo(mx + nx, my + ny, tgt.x, tgt.y);
        ctx.strokeStyle = `rgba(${rgb[0]},${rgb[1]},${rgb[2]},${la})`;
        ctx.lineWidth = avg !== null && avg > 60 ? 2 : avg !== null ? (!isLt && avg < 50 ? 1.8 : 1.2) : 0.5;
        if (l.cross && avg === null) { ctx.setLineDash([3, 3]); }
        ctx.stroke(); ctx.setLineDash([]);

        if (avg !== null && avg >= 50) {
          const tt = (t * 0.3 + src.x * 0.005) % 1;
          const px = (1 - tt) ** 2 * src.x + 2 * (1 - tt) * tt * (mx + nx) + tt ** 2 * tgt.x;
          const py = (1 - tt) ** 2 * src.y + 2 * (1 - tt) * tt * (my + ny) + tt ** 2 * tgt.y;
          ctx.beginPath(); ctx.arc(px, py, 1.5, 0, Math.PI * 2);
          ctx.fillStyle = `rgba(${rgb[0]},${rgb[1]},${rgb[2]},${la * 2})`; ctx.fill();
        }
      });

      // Nodes
      const labelShadowColor = isLt ? "rgba(255,255,255,0.9)" : isFd ? "rgba(0,0,0,0.9)" : "rgba(17,14,36,0.9)";
      const unevalLabelColor = isLt ? "rgba(44,33,109,0.25)" : isFd ? "rgba(255,255,255,0.20)" : "rgba(148,163,184,0.35)";
      NODES.forEach(n => {
        const score = scores[n.id];
        const evaluated = score !== null;
        const scoreVal = score || 0;
        const mc = MOD[n.group]?.rgb || [100, 116, 139];
        const sc = sRgb(score); const rgb = sc || mc;
        const isHub = n.hub;
        const baseR = isHub ? 11 : 7;
        const scoreBonus = evaluated ? (scoreVal / 100) * 5 : 0;
        const pulse = 1 + Math.sin(t * 2 + n.x * 0.04) * (evaluated ? 0.05 : 0.015);
        const r = (baseR + scoreBonus) * pulse;
        const na = !evaluated ? 0.2 : 0.95;

        // Glow
        if (evaluated) {
          const gr = r * (scoreVal >= 80 ? 5 : 3.5);
          const ga = 0.04 + (scoreVal / 100) * 0.14;
          const glowGa = scoreVal < 40 ? Math.max(ga, 0.08) : ga;
          const grad = ctx.createRadialGradient(n.x, n.y, r * 0.2, n.x, n.y, gr);
          grad.addColorStop(0, `rgba(${rgb[0]},${rgb[1]},${rgb[2]},${glowGa})`);
          grad.addColorStop(1, `rgba(${rgb[0]},${rgb[1]},${rgb[2]},0)`);
          ctx.beginPath(); ctx.arc(n.x, n.y, gr, 0, Math.PI * 2); ctx.fillStyle = grad; ctx.fill();
        }

        // Node body
        const ng = ctx.createRadialGradient(n.x - r * 0.25, n.y - r * 0.25, r * 0.1, n.x, n.y, r);
        ng.addColorStop(0, `rgba(${Math.min(255, rgb[0] + 70)},${Math.min(255, rgb[1] + 70)},${Math.min(255, rgb[2] + 70)},${na})`);
        ng.addColorStop(1, `rgba(${rgb[0]},${rgb[1]},${rgb[2]},${na})`);
        ctx.beginPath(); ctx.arc(n.x, n.y, r, 0, Math.PI * 2); ctx.fillStyle = ng; ctx.fill();

        if (!evaluated) { ctx.strokeStyle = `rgba(${mc[0]},${mc[1]},${mc[2]},0.12)`; ctx.lineWidth = 0.7; ctx.stroke(); }

        // Label
        const fs = isHub ? 11 : 9.5;
        ctx.font = `${isHub ? "600" : "400"} ${fs}px 'Montserrat',-apple-system,system-ui,sans-serif`;
        ctx.textAlign = "center"; ctx.textBaseline = "top";
        ctx.fillStyle = labelShadowColor; ctx.fillText(n.name, n.x + 0.5, n.y + r + 5.5);
        ctx.fillStyle = evaluated ? `rgba(${rgb[0]},${rgb[1]},${rgb[2]},0.9)` : unevalLabelColor;
        ctx.fillText(n.name, n.x, n.y + r + 5);

        // Score badge
        if (evaluated) {
          ctx.font = `700 8px 'Montserrat',-apple-system,system-ui,sans-serif`;
          const txt = `${scoreVal}%`;
          const tw = ctx.measureText(txt).width + 8, th = 14;
          ctx.fillStyle = `rgba(${rgb[0]},${rgb[1]},${rgb[2]},0.15)`;
          ctx.beginPath(); ctx.roundRect(n.x - tw / 2, n.y - r - th - 3, tw, th, 4); ctx.fill();
          ctx.fillStyle = `rgba(${rgb[0]},${rgb[1]},${rgb[2]},0.95)`;
          ctx.textBaseline = "middle"; ctx.fillText(txt, n.x, n.y - r - th / 2 - 3);
        }
      });

      ctx.restore();
    };

    loop();

    // CLEANUP: Cancel animation frame to prevent memory leaks
    return () => {
      if (raf.current) cancelAnimationFrame(raf.current);
    };
  }, [scores, isMounted]);

  // Pan handlers
  const onDown = (e) => { drag.current = { active: true, sx: e.clientX - cam.current.x, sy: e.clientY - cam.current.y }; };
  const onMove = (e) => { if (drag.current.active) { cam.current.x = e.clientX - drag.current.sx; cam.current.y = e.clientY - drag.current.sy; } };
  const onUp = () => { drag.current = {}; };
  const doZoom = (d) => { cam.current.s = Math.max(0.3, Math.min(2.5, cam.current.s * (d > 0 ? 1.25 : 0.8))); };

  // Stats
  const evaluated = NODES.filter(n => scores[n.id] !== null);
  const avg = evaluated.length ? Math.round(evaluated.reduce((a, n) => a + (scores[n.id] || 0), 0) / evaluated.length) : 0;
  const dom = evaluated.filter(n => scores[n.id] >= 80).length;
  const good = evaluated.filter(n => scores[n.id] >= 60 && scores[n.id] < 80).length;
  const reg = evaluated.filter(n => scores[n.id] >= 40 && scores[n.id] < 60).length;
  const weak = evaluated.filter(n => scores[n.id] < 40).length;

  // Studdeo palette — dark / fullDark / light for UI shell
  const isLight = theme === "light";
  const isFull = theme === "fullDark";
  const brandPrimary = "#2C216D";
  const brandAccent = "#FFB703";

  const bgPage = isLight ? "#FFFFFF" : isFull ? "#000000" : "#110E24";
  const textMain = isLight ? "#2C216D" : "#FFFFFF";
  const textDim = isLight ? "#8578AC" : isFull ? "rgba(255,255,255,0.30)" : "rgba(255,255,255,0.38)";
  const borderSubtle = isLight ? "rgba(44,33,109,0.08)" : isFull ? "rgba(255,255,255,0.04)" : "rgba(255,255,255,0.06)";
  const panelBg = isLight ? "rgba(255,255,255,0.85)" : isFull ? "rgba(0,0,0,0.7)" : "rgba(17,14,36,0.7)";
  const cardBg = isLight ? "rgba(44,33,109,0.03)" : isFull ? "rgba(255,255,255,0.015)" : "rgba(255,255,255,0.02)";
  const cardBorder = isLight ? "rgba(44,33,109,0.08)" : isFull ? "rgba(255,255,255,0.04)" : "rgba(255,255,255,0.06)";
  const headerBg = isLight ? "rgba(255,255,255,0.95)" : isFull ? "rgba(0,0,0,0.95)" : "rgba(17,14,36,0.95)";
  const zoomBg = isLight ? "rgba(255,255,255,0.9)" : isFull ? "rgba(0,0,0,0.85)" : "rgba(17,14,36,0.85)";
  const zoomBorder = isLight ? "rgba(44,33,109,0.1)" : isFull ? "rgba(255,255,255,0.06)" : "rgba(255,255,255,0.08)";
  const zoomColor = isLight ? "#4A4270" : isFull ? "rgba(255,255,255,0.45)" : "#8578AC";
  const legendBg = isLight ? "rgba(255,255,255,0.9)" : isFull ? "rgba(0,0,0,0.85)" : "rgba(17,14,36,0.85)";
  const legendBorder = isLight ? "rgba(44,33,109,0.08)" : isFull ? "rgba(255,255,255,0.04)" : "rgba(255,255,255,0.05)";
  const legendText = isLight ? "#4A4270" : isFull ? "rgba(255,255,255,0.45)" : "#8578AC";
  const detailText = isLight ? "#4A4270" : isFull ? "rgba(255,255,255,0.55)" : "#94a3b8";
  const detailDim = isLight ? "#B0A6CC" : isFull ? "rgba(255,255,255,0.18)" : "#334155";
  const detailLabel = isLight ? "#8578AC" : isFull ? "rgba(255,255,255,0.30)" : "#475569";
  const weakText = isLight ? "#dc2626" : "#fca5a5";
  const strongText = isLight ? "#16a34a" : "#86efac";
  const unevalDot = isLight ? "#E0DAF0" : isFull ? "#111111" : "#1e293b";
  const barTrackBg = isLight ? "rgba(44,33,109,0.06)" : isFull ? "rgba(255,255,255,0.03)" : "rgba(255,255,255,0.04)";
  const toggleBorder = isLight ? "1.5px solid rgba(44,33,109,0.15)" : isFull ? "1.5px solid rgba(255,255,255,0.08)" : "1.5px solid rgba(255,255,255,0.12)";
  const toggleBg = isLight ? "rgba(44,33,109,0.06)" : isFull ? "rgba(255,255,255,0.04)" : "rgba(255,255,255,0.06)";
  const toggleColor = isLight ? brandPrimary : "#FFFFFF";
  const toggleLabel = theme === "dark" ? "● Full Dark" : isFull ? "☀ Claro" : "☾ Oscuro";
  const retrainBg = isFull ? "linear-gradient(135deg, #FFFFFF, #CCCCCC)" : `linear-gradient(135deg, ${brandPrimary}, #3D2F8F)`;
  const retrainColor = isFull ? "#000000" : "#FFFFFF";

  return (
    <div style={{ height: "100vh", background: bgPage, color: textMain, fontFamily: "'Montserrat',-apple-system,system-ui,sans-serif", display: "flex", flexDirection: "column", overflow: "hidden", transition: "background-color 0.25s ease, color 0.25s ease" }}>
      {/* Header */}
      <div style={{ padding: "14px 20px", borderBottom: `1px solid ${borderSubtle}`, display: "flex", alignItems: "center", justifyContent: "space-between", flexShrink: 0, background: headerBg, zIndex: 10 }}>
        <div>
          <div style={{ fontSize: 10, fontWeight: 700, letterSpacing: 3, color: brandAccent, textTransform: "uppercase" }}>Studdeo · Nebulosa Beta Test</div>
          <div style={{ fontSize: 15, fontWeight: 700, color: textMain }}>Principios y Estructura Económica</div>
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
          <button onClick={onCycleTheme} style={{
            display: "inline-flex", alignItems: "center", gap: 6,
            height: 36, padding: "0 14px", borderRadius: 8,
            border: toggleBorder, background: toggleBg, color: toggleColor,
            fontSize: 13, fontWeight: 600, cursor: "pointer", transition: "all 0.2s ease",
          }}>
            {toggleLabel}
          </button>
          <button onClick={onRetrain} style={{ background: retrainBg, border: "none", color: retrainColor, borderRadius: 10, padding: "8px 18px", fontSize: 13, fontWeight: 700, cursor: "pointer" }}>
            Volver a entrenar
          </button>
        </div>
      </div>

      <div style={{ flex: 1, display: "flex", overflow: "hidden" }}>
        {/* Map — only render canvas after mount (SSR protection) */}
        <div style={{ flex: 1, position: "relative" }}>
          {isMounted && (
            <canvas ref={canvasRef} onMouseDown={onDown} onMouseMove={onMove} onMouseUp={onUp} onMouseLeave={onUp} style={{ width: "100%", height: "100%", display: "block", cursor: "grab" }} />
          )}

          {/* Zoom controls */}
          <div style={{ position: "absolute", bottom: 20, right: 20, display: "flex", flexDirection: "column", gap: 4 }}>
            {[{ l: "+", d: 1 }, { l: "−", d: -1 }, { l: "⌖", d: 0 }].map(b => (
              <button key={b.l} onClick={() => b.d === 0 ? (() => { cam.current = { x: 0, y: 0, s: Math.min(dims.current.w, dims.current.h) / 850 }; })() : doZoom(b.d)} style={{
                width: 38, height: 38, borderRadius: 10, background: zoomBg, border: `1px solid ${zoomBorder}`, color: zoomColor, fontSize: b.l === "⌖" ? 16 : 20, fontWeight: 600, cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center",
              }}>{b.l}</button>
            ))}
          </div>

          {/* Legend */}
          <div style={{ position: "absolute", top: 16, left: 16, display: "flex", gap: 8 }}>
            {Object.entries(MOD).map(([k, v]) => (
              <div key={k} style={{ display: "flex", alignItems: "center", gap: 6, background: legendBg, borderRadius: 8, padding: "5px 10px", border: `1px solid ${legendBorder}` }}>
                <div style={{ width: 7, height: 7, borderRadius: "50%", background: v.hex }} />
                <span style={{ fontSize: 10, color: legendText, fontWeight: 600 }}>{v.label}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Results panel */}
        <div style={{ width: 320, padding: 20, overflowY: "auto", borderLeft: `1px solid ${borderSubtle}`, background: panelBg, display: "flex", flexDirection: "column", gap: 16, backdropFilter: "blur(8px)" }}>
          {/* Score */}
          <div style={{ textAlign: "center", padding: "20px 0" }}>
            <div style={{ fontSize: 56, fontWeight: 900, color: sHex(avg), lineHeight: 1 }}>{avg}<span style={{ fontSize: 24, opacity: 0.5 }}>%</span></div>
            <div style={{ fontSize: 13, color: textDim, marginTop: 6 }}>Retención promedio</div>
          </div>

          {/* Breakdown */}
          <div style={{ background: cardBg, border: `1px solid ${cardBorder}`, borderRadius: 16, padding: 16 }}>
            <div style={{ height: 8, borderRadius: 4, background: barTrackBg, display: "flex", overflow: "hidden", marginBottom: 14 }}>
              <div style={{ width: `${(dom / NODES.length) * 100}%`, background: "#22c55e", transition: "width 1s" }} />
              <div style={{ width: `${(good / NODES.length) * 100}%`, background: "#84cc16", transition: "width 1s" }} />
              <div style={{ width: `${(reg / NODES.length) * 100}%`, background: "#eab308", transition: "width 1s" }} />
              <div style={{ width: `${(weak / NODES.length) * 100}%`, background: "#ef4444", transition: "width 1s" }} />
            </div>
            {[{ c: "#22c55e", l: "Dominado (≥80%)", n: dom }, { c: "#84cc16", l: "Bien (60-79%)", n: good }, { c: "#eab308", l: "Regular (40-59%)", n: reg }, { c: "#ef4444", l: "Débil (<40%)", n: weak }, { c: unevalDot, l: "Sin evaluar", n: NODES.length - evaluated.length }].map(i => (
              <div key={i.l} style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 6 }}>
                <div style={{ width: 8, height: 8, borderRadius: "50%", background: i.c }} />
                <span style={{ fontSize: 12, color: detailText, flex: 1 }}>{i.l}</span>
                <span style={{ fontSize: 13, fontWeight: 700, color: i.c }}>{i.n}</span>
              </div>
            ))}
          </div>

          {/* Weak nodes */}
          {weak > 0 && (
            <div style={{ background: "rgba(239,68,68,0.05)", border: "1px solid rgba(239,68,68,0.15)", borderRadius: 16, padding: 16 }}>
              <div style={{ fontSize: 11, fontWeight: 700, letterSpacing: 1, color: "#ef4444", textTransform: "uppercase", marginBottom: 10 }}>Temas a reforzar</div>
              {NODES.filter(n => scores[n.id] !== null && scores[n.id] < 40).map(n => (
                <div key={n.id} style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 6 }}>
                  <div style={{ width: 6, height: 6, borderRadius: "50%", background: "#ef4444" }} />
                  <span style={{ fontSize: 13, color: weakText }}>{n.name}</span>
                  <span style={{ fontSize: 12, fontWeight: 700, color: "#ef4444", marginLeft: "auto" }}>{scores[n.id]}%</span>
                </div>
              ))}
            </div>
          )}

          {/* Strong nodes */}
          {dom > 0 && (
            <div style={{ background: "rgba(34,197,94,0.05)", border: "1px solid rgba(34,197,94,0.15)", borderRadius: 16, padding: 16 }}>
              <div style={{ fontSize: 11, fontWeight: 700, letterSpacing: 1, color: "#22c55e", textTransform: "uppercase", marginBottom: 10 }}>Temas dominados</div>
              {NODES.filter(n => scores[n.id] !== null && scores[n.id] >= 80).map(n => (
                <div key={n.id} style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 6 }}>
                  <div style={{ width: 6, height: 6, borderRadius: "50%", background: "#22c55e" }} />
                  <span style={{ fontSize: 13, color: strongText }}>{n.name}</span>
                  <span style={{ fontSize: 12, fontWeight: 700, color: "#22c55e", marginLeft: "auto" }}>{scores[n.id]}%</span>
                </div>
              ))}
            </div>
          )}

          {/* Per-node detail */}
          <div style={{ background: cardBg, border: `1px solid ${cardBorder}`, borderRadius: 16, padding: 14 }}>
            <div style={{ fontSize: 11, fontWeight: 700, letterSpacing: 1, color: detailLabel, textTransform: "uppercase", marginBottom: 10 }}>Detalle por tema</div>
            {NODES.map(n => {
              const s = scores[n.id];
              return (
                <div key={n.id} style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 4 }}>
                  <div style={{ width: 6, height: 6, borderRadius: "50%", background: sHex(s) }} />
                  <span style={{ fontSize: 12, color: s !== null ? detailText : detailDim, flex: 1 }}>{n.name}</span>
                  <span style={{ fontSize: 11, fontWeight: 700, color: sHex(s) }}>{s !== null ? `${s}%` : "—"}</span>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
