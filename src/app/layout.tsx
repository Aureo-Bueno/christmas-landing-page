import { Providers } from '@/providers';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Christmas Landing Page',
  description: 'Descubra a magia do Natal',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="pt-BR">
      <head>
        <meta charSet="UTF-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1.0" />
      </head>
      <body>
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
