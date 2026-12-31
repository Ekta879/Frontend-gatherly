
import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Gatherly | Discover Events',
  description: 'Discover events and connect with your community.',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
