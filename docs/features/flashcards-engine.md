# Feature: Motor de Flashcards + Grafo de Conocimiento

> **Estado:** En desarrollo
> **Archivos clave:** `src/constants/nebulosa-data.js`, `src/components/Home/Home.jsx`, `src/components/TrainingMode/TrainingMode.jsx`, `src/components/ResultsMap/ResultsMap.jsx`, `src/lib/utils.js`, `src/app/page.js`
> **Dependencias:** React 18, HTML5 Canvas API

---

## Descripción
Motor de flashcards que presenta 52+ preguntas de examen (Principios y Estructura Económica) en orden aleatorio con opciones shuffleadas. Al finalizar, genera un Grafo de Conocimiento interactivo que muestra visualmente el nivel de dominio de cada tema.

## Objetivo
Permitir al estudiante autoevaluarse y obtener un diagnóstico visual preciso de qué temas domina y cuáles necesita reforzar.

## Flujo de Uso
1. El usuario ve la pantalla Home con info del examen
2. Click en "Comenzar entrenamiento" → entra a TrainingMode
3. Responde las 52 preguntas una por una (orden y opciones aleatorias)
4. Al terminar → ve ResultsMap con el grafo interactivo
5. Puede hacer click en "Volver a entrenar" para reiniciar

## Componentes / Archivos
| Archivo | Responsabilidad |
|---------|----------------|
| `src/constants/nebulosa-data.js` | Data estática: QUESTIONS, NODES, LINKS, MOD, score helpers |
| `src/lib/utils.js` | Utilidades: shuffle (Fisher-Yates) |
| `src/components/Home/Home.jsx` | Pantalla de inicio con CTA |
| `src/components/TrainingMode/TrainingMode.jsx` | Motor de flashcards con progreso y feedback |
| `src/components/ResultsMap/ResultsMap.jsx` | Grafo Canvas interactivo + panel de resultados |
| `src/app/page.js` | State machine: home → training → results |

## Restricciones
- `ResultsMap` DEBE tener `"use client"` y protección SSR (no renderizar canvas hasta montado)
- El `useEffect` del animation loop DEBE retornar `cancelAnimationFrame` en cleanup
- La data estática NO debe vivir dentro de los componentes
- Las opciones de cada pregunta se shufflean al montar TrainingMode (una sola vez)
- El usuario NO ve resultados parciales durante el entrenamiento

## Pendiente
- [ ] Migrar estilos inline a CSS Modules (Mandamiento II)
- [ ] Agregar TypeScript (Mandamiento IX)
- [ ] Agregar hover tooltip en nodos del grafo
- [ ] Persistir scores en localStorage o DB
