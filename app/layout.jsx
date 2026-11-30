import './globals.css';

export const metadata = {
  title: 'Dulce Arte | Pastelería Fina & Repostería Gourmet',
  description: 'Tienda online de pastelería artesanal, tortas de celebración, postres individuales y opciones saludables con delivery express.',
  keywords: 'pasteleria, tortas, postres, repostería, gourmet, keto, vegano, dulces artesanales',
};

export default function RootLayout({ children }) {
  return (
    <html lang="es">
      <head>
        <link rel="icon" href="data:image/svg+xml,<svg xmlns=%22http://www.w3.org/2000/svg%22 viewBox=%220 0 100 100%22><text y=%22.9em%22 font-size=%2290%22>🧁</text></svg>" />
        {/* Google Analytics Script (Integración Básica) */}
        <script async src="https://www.googletagmanager.com/gtag/js?id=G-DULCEARTE13"></script>
        <script
          dangerouslySetInnerHTML={{
            __html: `
              window.dataLayer = window.dataLayer || [];
              function gtag(){dataLayer.push(arguments);}
              gtag('js', new Date());
              gtag('config', 'G-DULCEARTE13', {
                page_path: window.location.pathname,
              });
            `,
          }}
        />
      </head>
      <body className="min-h-screen bg-[#FFFDF9] text-[#3D2314] antialiased">
        {children}
      </body>
    </html>
  );
}
