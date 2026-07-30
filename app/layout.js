import "./globals.css";

export const metadata = {
  title: "Ruta del Cacao Fino — Dashboard financiero",
  description:
    "Evaluación económica y financiera del emprendimiento 'Ruta del Cacao Fino': agroturismo y exportación de cacao fino de aroma.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="es">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="true" />
        <link
          href="https://fonts.googleapis.com/css2?family=Fraunces:opsz,wght@9..144,400;9..144,600;9..144,700&family=IBM+Plex+Sans:wght@400;500;600&family=IBM+Plex+Mono:wght@400;500;600&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="bg-parchment text-ink font-body">{children}</body>
    </html>
  );
}
