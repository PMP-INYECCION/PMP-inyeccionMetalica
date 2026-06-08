import './globals.css';

export const metadata = {
  title: 'PMP-INYECCIÓN | Páginas web a medida',
  description: 'PMP-INYECCIÓN - Diseño y desarrollo de páginas web profesionales para emprendedores, negocios y marcas personales.',
};

export default function RootLayout({ children }) {
  return (
    <html lang="es">
      <body>{children}</body>
    </html>
  );
}
