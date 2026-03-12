# Arquitectura — Nebulosa

## Stack Completo
- **React 18** — UI library
- **Next.js 14** — Framework (SSR-safe, App Router)
- **HTML5 Canvas** — Visualización del grafo de conocimiento
- **CSS Modules** — Estilos por componente (futuro)
- **Inline styles dinámicos** — Para el canvas y estilos calculados en runtime

## Estructura de Carpetas

```
nebulosa_mvp/
├── docs/                              # Documentación (Método AInnovate)
│   ├── 01-project-overview.md
│   ├── 02-architecture.md
│   ├── 03-security.md
│   ├── 04-deployment.md
│   ├── DB_SCHEMA.md
│   ├── API_DOCS.md
│   ├── SKILLS.md
│   └── features/
│       └── flashcards-engine.md
├── src/
│   ├── app/                           # Next.js App Router (página principal)
│   │   ├── layout.js
│   │   └── page.js
│   ├── components/                    # Componentes React
│   │   ├── Home/
│   │   │   └── Home.jsx
│   │   ├── TrainingMode/
│   │   │   └── TrainingMode.jsx
│   │   └── ResultsMap/
│   │       └── ResultsMap.jsx
│   ├── constants/                     # Data estática separada
│   │   └── nebulosa-data.js           # QUESTIONS, NODES, LINKS, MOD
│   ├── lib/                           # Utilidades
│   │   └── utils.js                   # shuffle, score helpers
│   ├── hooks/                         # Custom hooks (futuro)
│   └── styles/                        # Estilos globales (futuro)
├── public/                            # Assets estáticos
├── .windsurfrules                     # Reglas para Windsurf
├── CLAUDE.md                          # Reglas para Claude Code
├── .cursorrules                       # Reglas para Cursor
├── .clinerules                        # Reglas para Cline
├── .github/
│   └── copilot-instructions.md        # Reglas para Copilot
├── .aider.conf.yml                    # Reglas para Aider
├── CHANGELOG.md                       # Historial de cambios
├── metodo_ainnovate.md                # Método AInnovate completo
├── .env.example                       # Variables de entorno (template)
├── package.json
└── next.config.js
```

## Decisiones Arquitectónicas

### ADR-001: Separación de Data Estática
**Fecha:** 2026-03-11
**Contexto:** El MVP original tenía toda la data (QUESTIONS, NODES, LINKS, MOD) y los componentes en un solo archivo monolítico.
**Decisión:** Separar data estática en `src/constants/nebulosa-data.js` y utilidades en `src/lib/utils.js`.
**Consecuencias:** Mejor mantenibilidad, la data se puede actualizar sin tocar componentes.

### ADR-002: Protección SSR para Canvas
**Fecha:** 2026-03-11
**Contexto:** `ResultsMap` usa `<canvas>`, `window` y `requestAnimationFrame`, que no existen en server-side.
**Decisión:** Usar `"use client"` en componentes que usen APIs del browser. Renderizado condicional del canvas post-montaje con `useEffect` + estado `isMounted`.
**Consecuencias:** Compatible con Next.js SSR sin errores de hydration.

### ADR-003: Cleanup de Animación
**Fecha:** 2026-03-11
**Contexto:** El loop de canvas usa `requestAnimationFrame` que puede causar memory leaks si no se cancela.
**Decisión:** Todo `useEffect` que inicie `requestAnimationFrame` debe retornar `cancelAnimationFrame` en su cleanup.
**Consecuencias:** Sin memory leaks al cambiar de pantalla.

## Convenciones del Proyecto
| Tipo | Convención | Ejemplo |
|------|------------|---------|
| Componentes | PascalCase, carpeta propia | `TrainingMode/TrainingMode.jsx` |
| Constantes | SCREAMING_SNAKE en export | `QUESTIONS`, `NODES`, `LINKS` |
| Utilidades | camelCase | `shuffle()`, `sHex()` |
| Data files | kebab-case | `nebulosa-data.js` |

## Flujo de Datos
```
Home → [click "Comenzar"] → TrainingMode → [responde 52 preguntas] → ResultsMap
                                                                         ↓
                                                              [click "Volver a entrenar"]
                                                                         ↓
                                                                   TrainingMode
```

## Variables de Entorno
| Variable | Descripción | Tipo | Requerida |
|----------|-------------|------|-----------|
| (ninguna por ahora) | MVP 100% client-side | - | - |
