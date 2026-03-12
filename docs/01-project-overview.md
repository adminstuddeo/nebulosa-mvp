# Nebulosa — Motor de Flashcards con Grafo de Conocimiento

## Visión
Nebulosa es un MVP funcional que combina un motor de flashcards de entrenamiento con una visualización de Grafo de Conocimiento usando HTML5 Canvas nativo. El usuario responde preguntas tipo examen y al finalizar obtiene una "radiografía" visual de sus fortalezas y debilidades.

## Objetivos
- Ofrecer un entrenamiento con 52+ preguntas reales de examen (Principios y Estructura Económica)
- Diagnosticar el nivel de dominio por tema mediante scores por nodo
- Visualizar el resultado como un grafo interactivo (pan, zoom) en Canvas nativo
- Mantener la experiencia 100% client-side, sin backend ni base de datos

## Stack Técnico
| Capa | Tecnología | Versión |
|------|-----------|---------|
| Frontend | React | 18.x |
| Framework | Next.js (preparado SSR-safe) | 14.x |
| Estilos | CSS-in-JS (inline dinámico) + CSS Modules | - |
| Canvas | HTML5 Canvas nativo | - |
| Deploy | Pendiente | - |

## Estado del Proyecto
| Fase | Descripción | Estado |
|------|-------------|--------|
| 1 | Setup + Estructura (Método AInnovate) | [x] Completo |
| 2 | Integración MVP (Flashcards + Grafo) | [ ] En progreso |
| 3 | Polish + Mejoras UX | [ ] Pendiente |
| 4 | Deploy | [ ] Pendiente |

## Principio Fundamental
> La data estática (preguntas, nodos, links) vive separada de los componentes. El canvas se protege de SSR y limpia sus animaciones correctamente.
