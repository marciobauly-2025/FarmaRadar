import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'FarmaRadar | Comparador gratuito de medicamentos',
  description: 'Compare preços de medicamentos em farmácias online, sem cadastro e sem venda direta.',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-BR">
      <body>{children}</body>
    </html>
  );
}
