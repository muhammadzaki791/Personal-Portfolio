"use client"

import * as React from "react"
import Link from "next/link"
import { motion, AnimatePresence } from "framer-motion"
import { ExternalLink, Menu, X } from "lucide-react"
import Image from "next/image"

const navLinks = [
  { href: "#about",    label: "About Me"   },
  { href: "#skills",   label: "Skills"     },
  { href: "#projects", label: "Projects"   },
  { href: "#contact",  label: "Contact Me" },
]

export function Navbar() {
  const [isScrolled,       setIsScrolled]       = React.useState(false)
  const [isMobileMenuOpen, setIsMobileMenuOpen] = React.useState(false)

  React.useEffect(() => {
    const onScroll = () => setIsScrolled(window.scrollY > 50)
    window.addEventListener("scroll", onScroll)
    return () => window.removeEventListener("scroll", onScroll)
  }, [])

  const closeMobileMenu = () => setIsMobileMenuOpen(false)

  return (
    <motion.header
      className={`fixed top-0 w-full z-50 transition-all duration-300 ${
        isScrolled || isMobileMenuOpen
          ? "bg-zinc-950/95 backdrop-blur-md border-b border-zinc-800/80 shadow-[0_1px_0_rgba(99,102,241,0.08)]"
          : "bg-transparent"
      }`}
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0,   opacity: 1 }}
      transition={{ duration: 0.5, ease: "easeOut" }}
    >
      <div className="container mx-auto px-4 max-w-6xl">
        <nav
          className="flex items-center justify-between h-16"
          aria-label="Main navigation"
        >
          {/* Logo */}
          <Link
            href="/"
            className="flex items-center gap-2 group"
            aria-label="Muhammad Zaki — Home"
          >
            <div className="relative w-9 h-9 rounded-full overflow-hidden ring-1 ring-zinc-700 group-hover:ring-indigo-500/60 transition-all duration-300">
              <Image
                src="/logo.png"
                fill
                alt="Muhammad Zaki logo"
                className="object-cover"
                sizes="36px"
              />
            </div>
            <span className="font-bold text-base text-white tracking-tight">
              Muhammad <span className="text-indigo-400">Zaki</span>
            </span>
          </Link>

          {/* Desktop links */}
          <div className="hidden md:flex items-center gap-8" role="menubar">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                role="menuitem"
                className="text-sm font-medium text-zinc-400 hover:text-indigo-400 transition-colors duration-200 relative group"
              >
                {link.label}
                <span
                  aria-hidden="true"
                  className="absolute -bottom-0.5 left-0 w-0 h-px bg-indigo-500 group-hover:w-full transition-all duration-300 rounded-full"
                />
              </Link>
            ))}
          </div>

          {/* Right side */}
          <div className="flex items-center gap-3">
            {/* Resume button — desktop */}
            <Link
              href="https://static-resume-ashen.vercel.app/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="View resume (opens in new tab)"
              className="hidden sm:inline-flex items-center gap-2 px-4 py-2 text-sm font-semibold rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white transition-all duration-200 hover:scale-[1.03] active:scale-[0.97]"
            >
              Resume
              <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
            </Link>

            {/* Hamburger */}
            <button
              className="md:hidden p-2 rounded-lg text-zinc-400 hover:text-white hover:bg-zinc-800 transition-colors"
              onClick={() => setIsMobileMenuOpen((p) => !p)}
              aria-expanded={isMobileMenuOpen}
              aria-controls="mobile-menu"
              aria-label={isMobileMenuOpen ? "Close menu" : "Open menu"}
            >
              {isMobileMenuOpen
                ? <X     className="h-5 w-5" aria-hidden="true" />
                : <Menu  className="h-5 w-5" aria-hidden="true" />
              }
            </button>
          </div>
        </nav>
      </div>

      {/* Mobile menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            id="mobile-menu"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{   opacity: 0, height: 0 }}
            transition={{ duration: 0.22, ease: "easeInOut" }}
            className="md:hidden overflow-hidden bg-zinc-950/98 backdrop-blur-md border-t border-zinc-800"
          >
            <div className="container mx-auto px-4 py-5 flex flex-col gap-1">
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={closeMobileMenu}
                  className="text-base font-medium text-zinc-400 hover:text-indigo-400 px-3 py-3 rounded-xl hover:bg-zinc-800/60 transition-all duration-200"
                >
                  {link.label}
                </Link>
              ))}
              <div className="pt-3 border-t border-zinc-800 mt-2">
                <Link
                  href="https://static-resume-ashen.vercel.app/"
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={closeMobileMenu}
                  aria-label="View resume (opens in new tab)"
                  className="flex items-center justify-center gap-2 w-full px-4 py-3 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white text-sm font-semibold transition-all duration-200"
                >
                  View Resume
                  <ExternalLink className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  )
}
