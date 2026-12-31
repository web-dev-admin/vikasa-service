import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Technician Portal',
  description: 'Check your Vikasa technician verification status securely.',
  robots: {
    index: false,
    follow: false,
    googleBot: {
      index: false,
      follow: false,
    },
  },
};

export default function TechnicianLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
