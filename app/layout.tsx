// app/layout.tsx
import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'HashOne WorkSuite',
  description: 'Super admin portal and onboarding',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      {/* System font via CSS, koi external Google Fonts nahi */}
      <body className="antialiased">
        {children}
      </body>
    </html>
  );
}