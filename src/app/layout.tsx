import type { Metadata } from "next"
import { Inter } from "next/font/google"
import "./globals.css"
import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"

const inter = Inter({ subsets: ["latin"] })

export const metadata: Metadata = {
  metadataBase: new URL("https://muhammad-zaki-portfolio.vercel.app"),
  title: "Muhammad Zaki — Frontend Developer & Full-Stack Engineer",
  description:
    "Portfolio of Muhammad Zaki, a passionate frontend and full-stack web developer specializing in React.js, Next.js, TypeScript, and Tailwind CSS. Based in Pakistan.",
  keywords: [
    "Muhammad Zaki",
    "Frontend Developer",
    "Full-Stack Developer",
    "React Developer",
    "Next.js Developer",
    "TypeScript",
    "Tailwind CSS",
    "Web Developer Pakistan",
    "Portfolio",
  ],
  authors: [{ name: "Muhammad Zaki" }],
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://muhammad-zaki-portfolio.vercel.app",
    title: "Muhammad Zaki — Frontend Developer & Full-Stack Engineer",
    description:
      "Portfolio of Muhammad Zaki, a passionate frontend and full-stack web developer specializing in React.js, Next.js, TypeScript, and Tailwind CSS.",
    siteName: "Muhammad Zaki Portfolio",
    images: [
      {
        url: "/hero-pic.png",
        width: 600,
        height: 600,
        alt: "Muhammad Zaki — Frontend Developer",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Muhammad Zaki — Frontend Developer & Full-Stack Engineer",
    description:
      "Portfolio of Muhammad Zaki, a passionate frontend and full-stack web developer specializing in React.js, Next.js, TypeScript, and Tailwind CSS.",
    images: ["/hero-pic.png"],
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
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className={inter.className}>
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[100] focus:px-4 focus:py-2 focus:bg-black focus:text-white focus:rounded-md"
        >
          Skip to content
        </a>
        <Navbar />
        <main id="main-content">{children}</main>
        <Footer />
      </body>
    </html>
  )
}
