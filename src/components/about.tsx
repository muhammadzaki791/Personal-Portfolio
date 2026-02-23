"use client"

import { motion } from "framer-motion"
import Image from "next/image"
import Link from "next/link"
import { MapPin, Code2, Rocket, Users } from "lucide-react"

const highlights = [
  { icon: Code2,   text: "Clean, maintainable TypeScript code" },
  { icon: Rocket,  text: "Production deployments on Vercel"    },
  { icon: Users,   text: "Open to remote team collaboration"   },
  { icon: MapPin,  text: "Based in Pakistan · Available globally" },
]

export function About() {
  return (
    <section id="about" className="py-24 bg-[#09090b] relative overflow-hidden">
      {/* Subtle background accent */}
      <div
        aria-hidden="true"
        className="absolute bottom-0 right-0 w-[500px] h-[400px] bg-indigo-600/5 rounded-full blur-[100px] pointer-events-none"
      />

      <div className="container mx-auto px-4 max-w-6xl relative z-10">
        {/* Section header */}
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <p className="section-label mb-3">Who I Am</p>
          <h2 className="text-4xl md:text-5xl font-bold text-white tracking-tight">
            About{" "}
            <span className="text-gradient">Me</span>
          </h2>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-14 items-center">

          {/* ── Image column ── */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.55 }}
            className="flex justify-center"
          >
            <div className="relative">
              <div
                aria-hidden="true"
                className="absolute -inset-3 rounded-3xl bg-indigo-600/10 blur-xl"
              />
              <div className="relative rounded-2xl overflow-hidden ring-1 ring-zinc-800">
                <Image
                  src="/about-pic.png"
                  alt="Muhammad Zaki — About Me illustration"
                  width={420}
                  height={420}
                  className="w-full h-auto max-w-xs md:max-w-sm"
                />
              </div>
            </div>
          </motion.div>

          {/* ── Content column ── */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.55 }}
          >
            <div className="space-y-4 text-zinc-400 text-sm leading-relaxed mb-8">
              <p>
                I&apos;m a <span className="text-white font-semibold">Full-Stack Web Developer</span> specializing
                in building scalable, performance-focused web applications using
                modern JavaScript technologies.
              </p>
              <p>
                My journey began during high school, where I developed a strong
                foundation in web development and gradually evolved into building
                production-ready applications using Next.js, React, TypeScript,
                and Tailwind CSS. Over time, I&apos;ve focused on writing clean,
                maintainable code and creating seamless user experiences.
              </p>
              <p>
                I have shipped multiple full-stack projects including a dynamic
                Resume Builder with PDF generation, complete E-commerce platforms
                with CMS and payment integrations, and content-driven websites.
                These reflect my ability to handle frontend architecture,
                API integration, and deployment workflows end-to-end.
              </p>
              <p>
                Currently, I&apos;m expanding into backend systems and exploring
                Python and FastAPI for AI-driven applications. I&apos;m actively
                seeking remote opportunities where I can contribute to high-quality
                software and grow as a developer.
              </p>
            </div>

            {/* Highlights grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-8">
              {highlights.map(({ icon: Icon, text }) => (
                <div
                  key={text}
                  className="flex items-center gap-3 px-4 py-3 rounded-xl bg-zinc-900/80 border border-zinc-800 text-zinc-400 text-sm"
                >
                  <Icon className="w-4 h-4 text-indigo-400 flex-shrink-0" aria-hidden="true" />
                  <span>{text}</span>
                </div>
              ))}
            </div>

            {/* Links */}
            <div className="flex flex-wrap gap-3">
              <Link
                href="https://github.com/muhammadzaki791"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-zinc-800 hover:bg-zinc-700 text-zinc-300 hover:text-white text-sm font-semibold border border-zinc-700 hover:border-zinc-500 transition-all duration-200 hover:scale-[1.02]"
                aria-label="View GitHub profile (opens in new tab)"
              >
                GitHub Profile
              </Link>
              <Link
                href="https://www.linkedin.com/in/muhammad-zaki-444244302/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white text-sm font-semibold transition-all duration-200 hover:scale-[1.02]"
                aria-label="View LinkedIn profile (opens in new tab)"
              >
                LinkedIn Profile
              </Link>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  )
}
