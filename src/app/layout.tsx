import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Pr-Agent - AI Code Reviews Like a Senior Engineer',
  description: 'Automatic, intelligent GitHub PR reviews. Detect bugs, security risks, and architectural flaws with actionable fixes.',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="h-full antialiased dark">
      <head>
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800;900&family=Geist+Mono:wght@400;700&display=swap"
          rel="stylesheet"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="min-h-full flex flex-col bg-surface-container-lowest text-on-surface">
        {children}
      </body>
    </html>
  );
}
