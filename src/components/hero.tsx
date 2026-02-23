"use client"

import { motion } from "framer-motion"
import { Facebook, Github, Linkedin, Instagram, ArrowDown } from "lucide-react"
import Image from "next/image"
import Link from "next/link"

const socialLinks = [
  { href: "https://www.linkedin.com/in/muhammad-zaki-444244302/", label: "LinkedIn profile",  icon: Linkedin  },
  { href: "https://github.com/muhammadzaki791",                   label: "GitHub profile",    icon: Github    },
  { href: "https://www.facebook.com/profile.php?id=61567843524203", label: "Facebook profile", icon: Facebook },
  { href: "https://www.instagram.com/muhammad_zaki791/",           label: "Instagram profile", icon: Instagram },
]

const stats = [
  { value: "7+",   label: "Projects Shipped"   },
  { value: "3+",   label: "Tech Stacks"         },
  { value: "100%", label: "Remote Ready"         },
]

export function Hero() {
  return (
    <section
      className="relative min-h-screen flex items-center pt-16 overflow-hidden bg-[#09090b]"
      aria-label="Hero section"
    >
      {/* Background radial glow */}
      <div
        aria-hidden="true"
        className="absolute top-0 left-1/2 -translate-x-1/2 w-[900px] h-[500px] bg-indigo-600/10 rounded-full blur-[120px] pointer-events-none"
      />

      {/* Subtle grid overlay */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-[linear-gradient(rgba(99,102,241,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(99,102,241,0.03)_1px,transparent_1px)] bg-[size:48px_48px] pointer-events-none"
      />

      <div className="container mx-auto px-4 max-w-6xl relative z-10">
        <div className="grid md:grid-cols-2 gap-12 items-center py-16">

          {/* ── Left column ── */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, ease: "easeOut" }}
          >
            {/* Status pill */}
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2, duration: 0.4 }}
              className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-indigo-500/10 border border-indigo-500/20 text-indigo-400 text-xs font-semibold tracking-wide mb-6"
            >
              <span className="w-1.5 h-1.5 rounded-full bg-indigo-400 animate-pulse" aria-hidden="true" />
              Open to Remote Opportunities
            </motion.div>

            <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold tracking-tight leading-[1.1] mb-4">
              <span className="text-zinc-100">Hello, I&apos;m</span>
              <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 via-violet-400 to-indigo-300">
                Muhammad Zaki.
              </span>
            </h1>

            <h2 className="text-xl md:text-2xl font-semibold text-zinc-400 mb-2">
              Full-Stack{" "}
              <span className="text-white font-bold">Web Developer</span>
            </h2>

            <p className="text-zinc-500 text-sm font-medium mb-6 tracking-wide">
              Based in Pakistan &mdash; Available Worldwide
            </p>

            <p className="text-zinc-400 text-base leading-relaxed mb-8 max-w-md">
              I build scalable, performance-optimized web applications using
              Next.js, React, and TypeScript. Currently expanding into Python,
              FastAPI, and AI-driven systems. Let&apos;s build something
              production-ready together.
            </p>

            {/* CTA row */}
            <div className="flex flex-wrap items-center gap-4 mb-10">
              <Link
                href="#projects"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white text-sm font-semibold transition-all duration-200 hover:scale-[1.03] active:scale-[0.97]"
                aria-label="View my work"
              >
                View My Work
              </Link>
              <Link
                href="#contact"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-zinc-800 hover:bg-zinc-700 text-zinc-300 hover:text-white text-sm font-semibold border border-zinc-700 hover:border-zinc-500 transition-all duration-200 hover:scale-[1.03] active:scale-[0.97]"
                aria-label="Get in touch"
              >
                Get In Touch
              </Link>
            </div>

            {/* Social icons */}
            <div className="flex items-center gap-3" role="list" aria-label="Social media links">
              {socialLinks.map(({ href, label, icon: Icon }) => (
                <motion.a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  role="listitem"
                  whileHover={{ scale: 1.1 }}
                  transition={{ type: "tween", duration: 0.2 }}
                  className="p-2.5 rounded-xl bg-zinc-800/80 border border-zinc-700 text-zinc-400 hover:text-indigo-400 hover:border-indigo-500/50 hover:bg-zinc-800 transition-colors duration-200"
                >
                  <Icon className="h-4 w-4" aria-hidden="true" />
                </motion.a>
              ))}
            </div>
          </motion.div>

          {/* ── Right column ── */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, ease: "easeOut", delay: 0.1 }}
            className="relative flex flex-col items-center"
          >
            {/* Image container with glow ring */}
            <div className="relative">
              <div
                aria-hidden="true"
                className="absolute -inset-4 rounded-full bg-indigo-600/15 blur-2xl"
              />
              <div className="relative rounded-2xl overflow-hidden ring-1 ring-zinc-800">
                <Image
                  src="/hero-pic.png"
                  alt="Muhammad Zaki — Full-Stack Developer illustration"
                  width={520}
                  height={520}
                  className="w-full h-auto max-w-xs sm:max-w-sm md:max-w-full"
                  priority
                />
              </div>
            </div>

            {/* Stats strip */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5, duration: 0.5 }}
              className="mt-6 flex items-center gap-6 bg-zinc-900/80 border border-zinc-800 rounded-2xl px-6 py-4 backdrop-blur-sm w-full max-w-sm"
            >
              {stats.map((stat, i) => (
                <div key={stat.label} className="flex-1 text-center">
                  <div className="text-xl font-bold text-white">{stat.value}</div>
                  <div className="text-zinc-500 text-[11px] font-medium mt-0.5 leading-tight">{stat.label}</div>
                  {i < stats.length - 1 && (
                    <div aria-hidden="true" className="absolute top-3 right-0 w-px h-8 bg-zinc-800" />
                  )}
                </div>
              ))}
            </motion.div>
          </motion.div>

        </div>

        {/* Scroll cue */}
        <motion.div
          className="flex justify-center pb-8"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.2, duration: 0.6 }}
          aria-hidden="true"
        >
          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{ repeat: Infinity, duration: 1.8, ease: "easeInOut" }}
          >
            <ArrowDown className="w-5 h-5 text-zinc-600" />
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}
