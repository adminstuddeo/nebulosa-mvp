export const metadata = {
  title: "Nebulosa — Motor de Flashcards",
  description: "Entrenamiento con flashcards y visualización de Grafo de Conocimiento",
};

export default function RootLayout({ children }) {
  return (
    <html lang="es">
      <body style={{ margin: 0, padding: 0 }}>{children}</body>
    </html>
  );
}
