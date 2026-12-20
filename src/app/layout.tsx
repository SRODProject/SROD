import type { Metadata } from 'next';
import { PreferencesProvider } from '@/design-system/preferences/provider';
import './globals.css';
export const metadata: Metadata = {
  title: 'SROD',
  description: 'Sistema de Rastreabilidade Operacional de Documentos',
};
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="pt-BR" suppressHydrationWarning>
      <body>
        <a className="srod-skip-link" href="#conteudo">
          Ir para o conteúdo principal
        </a>
        <PreferencesProvider>{children}</PreferencesProvider>
      </body>
    </html>
  );
}
