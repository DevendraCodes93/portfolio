import type React from "react"
import type { Metadata } from "next"
import { Inter } from "next/font/google"
import "./globals.css"

const inter = Inter({ subsets: ["latin"] })

export const metadata: Metadata = {
  title: "Devendra Portfolio - Full Stack Developer",
  description:
    "Devendra Hosamani - Passionate Full Stack Developer specializing in MERN stack, React, Node.js, and modern web technologies. Building scalable applications and learning Next.js.",
  keywords: [
    "Devendra Hosamani",
    "Full Stack Developer",
    "MERN Stack",
    "React Developer",
    "Node.js",
    "JavaScript",
    "Web Development",
    "Portfolio",
    "Frontend Developer",
    "Backend Developer",
    "MongoDB",
    "Express.js",
    "Next.js",
    "Tailwind CSS",
  ],
  authors: [{ name: "Devendra Hosamani", url: "https://linkedin.com/in/devendra-hosamani-509754327" }],
  creator: "Devendra Hosamani",
  publisher: "Devendra Hosamani",
  applicationName: "devendra-portfolio",
  openGraph: {
    title: "Devendra Portfolio - Full Stack Developer",
    description:
      "Passionate Full Stack Developer specializing in MERN stack, building scalable web applications and modern user experiences.",
    type: "website",
    locale: "en_US",
    siteName: "Devendra Portfolio",
    images: [
      {
        url: "/images/devendra-profile.jpg",
        width: 1200,
        height: 630,
        alt: "Devendra Hosamani - Full Stack Developer",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Devendra Portfolio - Full Stack Developer",
    description: "Passionate Full Stack Developer specializing in MERN stack and modern web technologies.",
    images: ["/images/devendra-profile.jpg"],
    creator: "@devendra_codes",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  verification: {
    google: "your-google-verification-code",
  },
  category: "technology",
  classification: "Portfolio Website",
  referrer: "origin-when-cross-origin",
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
    generator: 'v0.dev'
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className="scroll-smooth">
      <head>
        <link rel="icon" href="/favicon.ico" sizes="any" />
        <link rel="apple-touch-icon" href="/apple-touch-icon.png" />
        <meta name="theme-color" content="#8b5cf6" />
        <meta name="msapplication-TileColor" content="#8b5cf6" />
      </head>
      <body className={inter.className}>{children}</body>
    </html>
  )
}
