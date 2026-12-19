import type { Metadata } from 'next';
import './globals.css';
export const metadata: Metadata = {
  title: 'SROD',
  description: 'Sistema de Rastreabilidade Operacional de Documentos',
};
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="pt-BR">
      <body>{children}</body>
    </html>
  );
}
