import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import StructuredData from "@/components/StructuredData/StructuredData";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "PP Solutions - Innowacyjne rozwiązania software | Software House Warszawa",
  description: "PP Solutions to doświadczony software house specjalizujący się w tworzeniu zaawansowanych aplikacji webowych i mobilnych. 10+ lat doświadczenia, 150+ zrealizowanych projektów, 80+ zadowolonych klientów.",
  keywords: "software house, aplikacje webowe, aplikacje mobilne, konsulting IT, rozwiązania chmurowe, Warszawa, Polska",
  authors: [{ name: "PP Solutions Prosta Spółka Akcyjna" }],
  creator: "PP Solutions",
  publisher: "PP Solutions",
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  metadataBase: new URL('https://ppsolutions.pl'),
  alternates: {
    canonical: '/',
  },
  openGraph: {
    title: "PP Solutions - Innowacyjne rozwiązania software",
    description: "Doświadczony software house specjalizujący się w tworzeniu zaawansowanych aplikacji webowych i mobilnych. Warszawa, Polska.",
    url: 'https://ppsolutions.pl',
    siteName: 'PP Solutions',
    locale: 'pl_PL',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: "PP Solutions - Innowacyjne rozwiązania software",
    description: "Doświadczony software house specjalizujący się w tworzeniu zaawansowanych aplikacji webowych i mobilnych.",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pl">
      <head>
        <link rel="manifest" href="/manifest.json" />
        <meta name="theme-color" content="#155DFC" />
        <StructuredData />
      </head>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
