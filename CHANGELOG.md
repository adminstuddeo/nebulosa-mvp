# Changelog — Nebulosa

> Formato: [Semantic Versioning](https://semver.org/)
> Cada entrada incluye: fecha, tipo, archivos afectados, request original.

---

## [0.1.0] — 2026-03-11 19:50

### Added — Setup Inicial (Método AInnovate)
- Estructura de proyecto creada
- Documentación base: overview, architecture, security, deployment, DB_SCHEMA, API_DOCS, SKILLS
- Feature doc: `docs/features/flashcards-engine.md`
- Reglas para IA: `.windsurfrules`, `CLAUDE.md`, `.cursorrules`, `.clinerules`, `.github/copilot-instructions.md`, `.aider.conf.yml`
- CHANGELOG inicializado
- `.env.example` creado

### Archivos afectados
- `docs/01-project-overview.md` - Visión, objetivos, stack, estado del proyecto
- `docs/02-architecture.md` - Estructura de carpetas, ADRs, convenciones
- `docs/03-security.md` - Reglas de seguridad base
- `docs/04-deployment.md` - Template de deployment (pendiente)
- `docs/DB_SCHEMA.md` - Template (MVP sin DB)
- `docs/API_DOCS.md` - Template (MVP sin API)
- `docs/SKILLS.md` - Registro de MCP servers disponibles
- `docs/features/flashcards-engine.md` - Documentación de la feature principal
- `.windsurfrules` - Reglas para Windsurf/Cascade
- `CLAUDE.md` - Reglas para Claude Code
- `.cursorrules` - Reglas para Cursor
- `.clinerules` - Reglas para Cline
- `.github/copilot-instructions.md` - Reglas para GitHub Copilot
- `.aider.conf.yml` - Reglas para Aider
- `CHANGELOG.md` - Este archivo
- `.env.example` - Template de variables de entorno

### Request original
> Lee el archivo METODO_AINNOVATE.md completo y sigue las instrucciones de la FASE 1. Mi proyecto es: un MVP funcional llamado "Nebulosa" — motor de flashcards con visualización de Grafo de Conocimiento usando HTML5 Canvas nativo.

---

## [0.2.0] — 2026-03-11 19:50

### Added — Integración MVP Nebulosa (FASE 2)
- Motor de flashcards con 52 preguntas de examen (Principios y Estructura Económica)
- Grafo de Conocimiento interactivo con HTML5 Canvas (pan, zoom, animaciones)
- Pantalla Home con CTA de inicio
- State machine: home → training → results
- Data estática separada en `src/constants/nebulosa-data.js` (Regla 1: Separación de Concerns)
- Protección SSR con `"use client"` + `isMounted` state en ResultsMap (Regla 2: SSR Protection)
- Cleanup correcto de `requestAnimationFrame` en `useEffect` (Regla 3: No Memory Leaks)

### Archivos creados
- `src/constants/nebulosa-data.js` - QUESTIONS (52), NODES (35), LINKS (42), MOD, score helpers
- `src/lib/utils.js` - shuffle (Fisher-Yates)
- `src/components/Home/Home.jsx` - Pantalla de inicio
- `src/components/TrainingMode/TrainingMode.jsx` - Motor de flashcards
- `src/components/ResultsMap/ResultsMap.jsx` - Grafo Canvas interactivo + panel de resultados
- `src/app/layout.js` - Layout raíz Next.js
- `src/app/page.js` - State machine principal
- `jsconfig.json` - Path aliases (@/)
- `next.config.js` - Configuración Next.js
- `package.json` - Dependencias (React 18, Next.js 14)
- `.gitignore` - Archivos ignorados

### Request original
> Integrar MVP funcional "Nebulosa" — motor de flashcards + Grafo de Conocimiento Canvas. Separar data de componentes, proteger SSR, cleanup de animación.

---

## [0.3.0] — 2025-01-20

### CHANGED — Integración Visual Studdeo (Solo UI)
- Paleta de colores reemplazada por la de Studdeo (brand: #2C216D primary, #FFB703 secondary)
- Sistema dark/light mode implementado en los 3 componentes (Home, TrainingMode, ResultsMap)
- Fondo grillado Studdeo (32px, linear-gradient) aplicado solo al área del grafo (canvas en ResultsMap)
- Toggle dark/light accesible desde todas las pantallas
- Estado de tema (`isDark`) centralizado en `page.js`, pasado como prop a todos los componentes
- Colores de módulos actualizados: mod1 → cyan (#06B6D4), mod3 → gold (#FFB703)
- Fuente principal actualizada a Montserrat (inline fallback)
- Transición suave (0.25s ease) en cambio de tema

### Archivos modificados
- `src/app/page.js` — Estado `isDark` + `toggleTheme`, props a componentes
- `src/components/Home/Home.jsx` — Paleta Studdeo, toggle dark/light
- `src/components/TrainingMode/TrainingMode.jsx` — Paleta Studdeo, toggle dark/light
- `src/components/ResultsMap/ResultsMap.jsx` — Paleta Studdeo, fondo grillado canvas, toggle dark/light, panel lateral temático
- `src/constants/nebulosa-data.js` — MOD colors actualizados (cyan, violet, gold)
- `CHANGELOG.md` — Esta entrada

### Request original
> Extraer el estilo visual de Studdeo y reformular la paleta de colores de Nebulosa (solo UI). Colores de marca, fondo grillado solo para el grafo, y modo claro/oscuro replicando el del reproductor de Studdeo. Sin más modificaciones.

---

## [0.3.1] — 2026-03-11

### CHANGED — Logo + Branding Home & Header
- Logo Studdeo (fondo blanco) agregado como ícono circular en pantalla Home
- Texto "Studdeo" en Home: color blanco (dark) / brand primary (light), más grande y bold (14px, 800 weight, letter-spacing 5)
- Texto header ResultsMap cambiado de "Studdeo · Radiografía" a "Studdeo · Nebulosa Beta Test"

### Archivos modificados
- `public/studdeo-logo.png` — Logo copiado a public/
- `src/components/Home/Home.jsx` — Logo circular + texto "Studdeo" con más protagonismo
- `src/components/ResultsMap/ResultsMap.jsx` — Header text actualizado
- `CHANGELOG.md` — Esta entrada

### Request original
> Agregar imagen de fondo blanco como ícono circular arriba del nombre en Home, dar más protagonismo al nombre "Studdeo" en blanco, cambiar "Studdeo · Radiografía" por "Studdeo · Nebulosa Beta Test".

---

## [0.3.2] — 2026-03-11

### ADDED — Modo Full Dark (3er tema)
- Sistema de temas ampliado de 2 modos (dark/light) a 3 modos (dark → fullDark → light)
- Full Dark: fondo `#000000` puro, estética negra, opacidades reducidas, grid canvas más sutil
- Toggle cíclico: dark → "● Full Dark" → fullDark → "☀ Claro" → light → "☾ Oscuro" → dark
- `isDark` booleano reemplazado por `theme` string ("dark" | "fullDark" | "light")
- Props actualizados en los 3 componentes: `theme` + `onCycleTheme`
- CTA y botón "Volver a entrenar" invertidos en fullDark (blanco sobre negro)

### Archivos modificados
- `src/app/page.js` — `theme` state + `cycleTheme` (reemplaza `isDark` + `toggleTheme`)
- `src/components/Home/Home.jsx` — 3 modos de tema
- `src/components/TrainingMode/TrainingMode.jsx` — 3 modos de tema
- `src/components/ResultsMap/ResultsMap.jsx` — 3 modos de tema (canvas + UI shell)
- `CHANGELOG.md` — Esta entrada

### Request original
> Agregar un modo extra al oscuro que sea full dark con negro de fondo y estética negra.
