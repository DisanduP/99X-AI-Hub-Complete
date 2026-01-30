import React from 'react';
import { Providers } from './providers';
import './globals.css';

export const metadata = {
  title: 'Design 99x Agent Studio',
  description: 'Agent Studio Application',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body>
        <Providers>
          {children}
        </Providers>
      </body>
    </html>
  );
}
