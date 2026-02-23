"use client"

import { useState } from "react"
import { motion } from "framer-motion"
import Image from "next/image"
import Link from "next/link"
import { ExternalLink, Github, ArrowUpRight, Layers } from "lucide-react"

// ─── Types ────────────────────────────────────────────────────────────────────

interface TechTag {
  label: string
}

interface Project {
  number: string
  title: string
  description: string
  impact: string          // one-line recruiter-facing impact statement
  image: string
  imageAlt: string
  liveUrl: string
  githubUrl?: string
  tags: TechTag[]
  featured: boolean
}

// ─── Data ─────────────────────────────────────────────────────────────────────

const projects: Project[] = [
  {
    number: "01",
    title: "Bandge — Full-Stack E-Commerce Platform",
    description:
      "A production-grade apparel e-commerce platform with full CMS content management, user authentication, and integrated payment processing. Architected for scalability with server-side rendering, dynamic product pages, and a responsive storefront deployed on Vercel.",
    impact: "End-to-end e-commerce solution: authentication, payments, CMS, and deployment.",
    image: "/e-com-pic.png",
    imageAlt: "Bandge E-Commerce platform — product listing page",
    liveUrl: "https://e-commerce-store-gilt-tau.vercel.app/",
    tags: [
      { label: "Next.js" },
      { label: "TypeScript" },
      { label: "Tailwind CSS" },
      { label: "Sanity CMS" },
      { label: "Clerk Auth" },
      { label: "Stripe" },
      { label: "Vercel" },
    ],
    featured: false,
  },
  {
    number: "02",
    title: "Comforty — Headless E-Commerce Website",
    description:
      "A production-grade full-stack e-commerce application for a furniture brand, powered by Sanity CMS for dynamic product management. Features rich content rendering, responsive design, and integrated inquiry workflows — deployed on Vercel with clean TypeScript architecture.",
    impact: "Headless CMS integration with dynamic product listings and scalable content structure.",
    image: "/comforty-pic.png",
    imageAlt: "Comforty full-stack e-commerce website screenshot",
    liveUrl: "https://comforty-ecommerce.vercel.app/",
    tags: [
      { label: "Next.js" },
      { label: "React" },
      { label: "TypeScript" },
      { label: "Tailwind CSS" },
      { label: "Sanity CMS" },
      { label: "Vercel" },
    ],
    featured: false,
  },
  {
    number: "03",
    title: "Sleep R Us — CMS-Powered Retail Platform",
    description:
      "A scalable headless e-commerce solution for a mattress retailer built on Next.js and Sanity. Implements structured rich text rendering, a secure email inquiry system, and production-ready environment configuration — deployed with a custom domain on Vercel.",
    impact: "CMS-driven retail architecture with secure email integration and custom domain deployment.",
    image: "/sleep-r-us.png",
    imageAlt: "Sleep R Us headless e-commerce solution screenshot",
    liveUrl: "https://sleep-r-us.vercel.app/",
    tags: [
      { label: "Next.js" },
      { label: "TypeScript" },
      { label: "Tailwind CSS" },
      { label: "Sanity CMS" },
      { label: "EmailJS" },
      { label: "Vercel" },
    ],
    featured: true,
  },
  {
    number: "04",
    title: "AI-Powered Robotics Textbook Platform",
    description:
      "A full-stack educational platform with an embedded RAG chatbot for contextual textbook Q&A. Built with FastAPI, React, Neon Serverless Postgres, and Qdrant vector database — delivering AI-assisted learning strictly grounded in textbook content.",
    impact: "RAG-based AI chatbot with vector search and serverless database, deployed via modern DevOps.",
    image: "/ai-platform-pic.webp",
    imageAlt: "AI-Powered Robotics Textbook Platform screenshot",
    liveUrl: "https://robotics-textbook-two.vercel.app/",
    tags: [
      { label: "React" },
      { label: "FastAPI" },
      { label: "OpenAI" },
      { label: "Qdrant" },
      { label: "PostgreSQL" },
      { label: "Docusaurus" },
    ],
    featured: false,
  },
  {
    number: "05",
    title: "Resume Builder — PDF & Shareable Links",
    description:
      "An interactive resume builder with real-time editing, PDF export, and shareable link generation. Built with TypeScript for strict type safety and deployed as a standalone web application with a clean, distraction-free UI.",
    impact: "Client-side document generation with PDF export and persistent shareable URLs.",
    image: "/resume-pic.png",
    imageAlt: "Resume Builder application — editor interface",
    liveUrl: "https://resume-builder-one-gilt.vercel.app/",
    tags: [
      { label: "HTML5" },
      { label: "CSS3" },
      { label: "TypeScript" },
      { label: "Vercel" },
    ],
    featured: false,
  },
  {
    number: "06",
    title: "HealthFit Blog — Content Platform",
    description:
      "A performance-optimized health and fitness content platform with markdown-based dynamic posts powered by Remark and Rehype. Built with Next.js for static generation and deployed with a scalable content pipeline.",
    impact: "Markdown-powered static blog with optimized rendering pipeline and responsive design.",
    image: "/blog-pic.png",
    imageAlt: "HealthFit Blog — homepage screenshot",
    liveUrl: "https://healthfit-blog.vercel.app/",
    tags: [
      { label: "Next.js" },
      { label: "TypeScript" },
      { label: "Tailwind CSS" },
      { label: "Remark" },
      { label: "Rehype" },
    ],
    featured: false,
  },
  {
    number: "07",
    title: "Password Strength Meter",
    description:
      "A security-focused web application that analyzes passwords in real-time against multiple criteria including length, character diversity, entropy logic, and resistance to common attack patterns. Provides instant visual feedback and actionable hardening suggestions — demonstrating practical input validation, regex-based pattern analysis, and user-centric security design.",
    impact: "Real-time password security analysis with entropy logic and regex-based attack-pattern detection.",
    image: "/password-meter-pic.webp",
    imageAlt: "Password Strength Meter — security analysis interface",
    liveUrl: "https://password-monster.streamlit.app/",
    tags: [
      { label: "Python" },
      { label: "Streamlit" },
      { label: "Regex" },
      { label: "Security" },
    ],
    featured: false,
  },
]

// ─── Derived data ─────────────────────────────────────────────────────────────

const featuredProject = projects.find((p) => p.featured)!
const otherProjects = projects.filter((p) => !p.featured)

// ─── Animation variants ────────────────────────────────────────────────────────

const fadeUp = {
  hidden: { opacity: 0, y: 28 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.55, ease: "easeOut" } },
}

const staggerGrid = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.1 } },
}

const cardFade = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.45, ease: "easeOut" } },
}

// ─── Tag Badge ─────────────────────────────────────────────────────────────────

function TagBadge({ label }: { label: string }) {
  return (
    <span className="inline-block text-[11px] font-medium tracking-wide px-2.5 py-1 rounded-full bg-zinc-800 text-zinc-400 border border-zinc-700/60">
      {label}
    </span>
  )
}

// ─── Image with fallback ───────────────────────────────────────────────────────

function ProjectImage({
  src,
  alt,
  fill = false,
  className = "",
  sizes = "100vw",
}: {
  src: string
  alt: string
  fill?: boolean
  className?: string
  sizes?: string
}) {
  const [errored, setErrored] = useState(false)

  if (errored) {
    return (
      <div className={`flex items-center justify-center bg-zinc-800 ${className}`}>
        <div className="flex flex-col items-center gap-2 text-zinc-600">
          <Layers className="w-10 h-10" aria-hidden="true" />
          <span className="text-xs">Preview unavailable</span>
        </div>
      </div>
    )
  }

  if (fill) {
    return (
      <Image
        src={src}
        alt={alt}
        fill
        sizes={sizes}
        className={`object-cover ${className}`}
        onError={() => setErrored(true)}
      />
    )
  }

  return (
    <Image
      src={src}
      alt={alt}
      width={800}
      height={500}
      sizes={sizes}
      className={`w-full h-auto ${className}`}
      onError={() => setErrored(true)}
    />
  )
}

// ─── Featured Project Card ─────────────────────────────────────────────────────

function FeaturedCard({ project }: { project: Project }) {
  return (
    <motion.article
      variants={fadeUp}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-60px" }}
      className="relative rounded-2xl overflow-hidden border border-zinc-800 bg-zinc-900/60"
      aria-label={`Featured project: ${project.title}`}
    >
      {/* Top accent line */}
      <span
        aria-hidden="true"
        className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-indigo-500/70 to-transparent z-10"
      />

      <div className="grid lg:grid-cols-2 gap-0">
        {/* Image panel */}
        <div className="relative aspect-[16/10] lg:aspect-auto lg:min-h-[420px] overflow-hidden bg-zinc-800">
          <ProjectImage
            src={project.image}
            alt={project.imageAlt}
            fill
            className="transition-transform duration-500 group-hover:scale-105"
            sizes="(max-width: 1024px) 100vw, 50vw"
          />
          {/* Overlay gradient on image */}
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-r from-transparent via-transparent to-zinc-900/80 hidden lg:block"
          />
          {/* Featured badge */}
          <div className="absolute top-4 left-4 z-10">
            <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-widest px-3 py-1.5 rounded-full bg-indigo-500/20 text-indigo-300 border border-indigo-500/40 backdrop-blur-sm">
              <span aria-hidden="true" className="w-1.5 h-1.5 rounded-full bg-indigo-400 animate-pulse" />
              Featured Project
            </span>
          </div>
        </div>

        {/* Content panel */}
        <div className="flex flex-col justify-center p-8 lg:p-10 gap-5">
          <div className="flex items-center gap-3">
            <span className="text-indigo-400 font-mono text-sm font-semibold tracking-widest">
              {project.number}
            </span>
            <span aria-hidden="true" className="h-px flex-1 bg-zinc-800" />
          </div>

          <div>
            <h3 className="text-2xl lg:text-3xl font-bold text-white leading-snug mb-2">
              {project.title}
            </h3>
            <p className="text-indigo-400/80 text-sm font-medium">{project.impact}</p>
          </div>

          <p className="text-zinc-400 text-sm leading-relaxed">
            {project.description}
          </p>

          {/* Tech tags */}
          <div className="flex flex-wrap gap-2" role="list" aria-label="Technologies used">
            {project.tags.map((tag) => (
              <span key={tag.label} role="listitem">
                <TagBadge label={tag.label} />
              </span>
            ))}
          </div>

          {/* CTA buttons */}
          <div className="flex flex-wrap items-center gap-3 pt-1">
            <Link
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`View live demo of ${project.title} (opens in new tab)`}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white text-sm font-semibold transition-all duration-200 hover:scale-[1.03] active:scale-[0.98]"
            >
              <ExternalLink className="w-4 h-4" aria-hidden="true" />
              Live Demo
            </Link>
            {project.githubUrl && (
              <Link
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`View source code of ${project.title} on GitHub (opens in new tab)`}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-zinc-800 hover:bg-zinc-700 text-zinc-300 hover:text-white text-sm font-semibold border border-zinc-700 hover:border-zinc-500 transition-all duration-200 hover:scale-[1.03] active:scale-[0.98]"
              >
                <Github className="w-4 h-4" aria-hidden="true" />
                Source Code
              </Link>
            )}
          </div>
        </div>
      </div>
    </motion.article>
  )
}

// ─── Project Grid Card ─────────────────────────────────────────────────────────

function ProjectCard({ project }: { project: Project }) {
  return (
    <motion.article
      variants={cardFade}
      whileHover={{ scale: 1.02 }}
      transition={{ type: "tween", duration: 0.25 }}
      className="group flex flex-col rounded-2xl overflow-hidden border border-zinc-800 bg-zinc-900/60 hover:border-zinc-600 hover:bg-zinc-900 transition-colors duration-300"
      aria-label={`Project: ${project.title}`}
    >
      {/* Image */}
      <div className="relative aspect-[16/10] overflow-hidden bg-zinc-800">
        <ProjectImage
          src={project.image}
          alt={project.imageAlt}
          fill
          className="transition-transform duration-500 group-hover:scale-[1.04]"
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
        />
        {/* Number badge */}
        <div
          aria-hidden="true"
          className="absolute top-3 left-3 w-7 h-7 rounded-full bg-zinc-950/80 border border-zinc-700 flex items-center justify-center backdrop-blur-sm"
        >
          <span className="text-[10px] font-mono font-bold text-zinc-400">
            {project.number}
          </span>
        </div>
      </div>

      {/* Content */}
      <div className="flex flex-col flex-1 p-5 gap-3">
        <div>
          <h3 className="text-base font-bold text-white leading-snug mb-1 group-hover:text-indigo-300 transition-colors duration-200">
            {project.title}
          </h3>
          <p className="text-indigo-400/70 text-xs font-medium">{project.impact}</p>
        </div>

        <p className="text-zinc-500 text-xs leading-relaxed flex-1">
          {project.description}
        </p>

        {/* Tags */}
        <div className="flex flex-wrap gap-1.5 pt-1" role="list" aria-label="Technologies used">
          {project.tags.slice(0, 4).map((tag) => (
            <span key={tag.label} role="listitem">
              <TagBadge label={tag.label} />
            </span>
          ))}
          {project.tags.length > 4 && (
            <span className="inline-block text-[11px] font-medium px-2.5 py-1 rounded-full bg-zinc-800/60 text-zinc-600">
              +{project.tags.length - 4}
            </span>
          )}
        </div>

        {/* Link row */}
        <div className="flex items-center gap-3 pt-2 border-t border-zinc-800 mt-1">
          <Link
            href={project.liveUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`View live demo of ${project.title} (opens in new tab)`}
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-zinc-400 hover:text-indigo-400 transition-colors duration-200"
          >
            <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
            Live Demo
          </Link>
          {project.githubUrl && (
            <>
              <span aria-hidden="true" className="w-px h-3 bg-zinc-700" />
              <Link
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`View source code of ${project.title} on GitHub (opens in new tab)`}
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-zinc-400 hover:text-indigo-400 transition-colors duration-200"
              >
                <Github className="w-3.5 h-3.5" aria-hidden="true" />
                Source
              </Link>
            </>
          )}
          <span aria-hidden="true" className="flex-1" />
          <ArrowUpRight
            className="w-3.5 h-3.5 text-zinc-700 group-hover:text-indigo-500 transition-colors duration-200"
            aria-hidden="true"
          />
        </div>
      </div>
    </motion.article>
  )
}

// ─── Main Component ────────────────────────────────────────────────────────────

export function Projects() {
  return (
    <section
      id="projects"
      className="py-24 bg-[#09090b]"
      aria-labelledby="projects-heading"
    >
      <div className="container mx-auto px-4 max-w-6xl">

        {/* Section header */}
        <motion.div
          className="text-center mb-14"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <p className="section-label mb-3">Selected Work</p>
          <h2
            id="projects-heading"
            className="text-4xl md:text-5xl font-bold text-white mb-4 tracking-tight"
          >
            Projects &{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 to-violet-400">
              Case Studies
            </span>
          </h2>
          <p className="text-zinc-400 text-base max-w-xl mx-auto leading-relaxed">
            A curated selection of production applications demonstrating
            scalable architecture, API integration, and modern deployment workflows.
          </p>
        </motion.div>

        {/* Featured project */}
        <div className="mb-14">
          <FeaturedCard project={featuredProject} />
        </div>

        {/* Divider with label */}
        <motion.div
          className="flex items-center gap-4 mb-10"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.4 }}
          aria-hidden="true"
        >
          <span className="h-px flex-1 bg-zinc-800" />
          <span className="text-zinc-600 text-xs font-semibold uppercase tracking-widest">
            More Projects
          </span>
          <span className="h-px flex-1 bg-zinc-800" />
        </motion.div>

        {/* Projects grid */}
        <motion.div
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5"
          variants={staggerGrid}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-40px" }}
        >
          {otherProjects.map((project) => (
            <ProjectCard key={project.number} project={project} />
          ))}
        </motion.div>

      </div>
    </section>
  )
}
