"use client"

import { motion } from "framer-motion"
import Image from "next/image"
import { Github, Code2, Globe, GitBranch, Zap, Database } from "lucide-react"

// ─── Types ────────────────────────────────────────────────────────────────────

interface Skill {
  name: string
  proof: string
  level: "Advanced" | "Intermediate"
  icon: { type: "image"; src: string } | { type: "lucide"; component: React.ElementType }
}

interface SkillCategory {
  id: string
  title: string
  subtitle: string
  isCore: boolean
  skills: Skill[]
}

// ─── Data ─────────────────────────────────────────────────────────────────────

const categories: SkillCategory[] = [
  {
    id: "core",
    title: "Core Stack",
    subtitle: "Primary technologies I build production apps with",
    isCore: true,
    skills: [
      {
        name: "Next.js",
        proof: "Built full-stack apps with App Router, SSR & API routes",
        level: "Advanced",
        icon: { type: "image", src: "/icon-nextjs.png" },
      },
      {
        name: "React",
        proof: "Component architecture, hooks, and state management",
        level: "Advanced",
        icon: { type: "image", src: "/icon-react.png" },
      },
      {
        name: "TypeScript",
        proof: "Typed all production projects end-to-end",
        level: "Advanced",
        icon: { type: "image", src: "/TypeScript.png" },
      },
      {
        name: "JavaScript",
        proof: "Deep understanding of ES6+, async patterns, DOM",
        level: "Advanced",
        icon: { type: "image", src: "/icon-javascript.png" },
      },
    ],
  },
  {
    id: "frontend",
    title: "Frontend & Styling",
    subtitle: "Crafting responsive, accessible, pixel-perfect interfaces",
    isCore: false,
    skills: [
      {
        name: "Tailwind CSS",
        proof: "Utility-first styling across all recent projects",
        level: "Advanced",
        icon: { type: "image", src: "/icon-tailwind.png" },
      },
      {
        name: "HTML5",
        proof: "Semantic markup optimized for accessibility & SEO",
        level: "Advanced",
        icon: { type: "image", src: "/HTML5.png" },
      },
      {
        name: "CSS3",
        proof: "Custom animations, layouts, and responsive design",
        level: "Advanced",
        icon: { type: "image", src: "/CSS3.png" },
      },
      {
        name: "Sass / SCSS",
        proof: "Modular stylesheets with variables and mixins",
        level: "Intermediate",
        icon: { type: "image", src: "/icon-sass.png" },
      },
    ],
  },
  {
    id: "tools",
    title: "Tools & Workflow",
    subtitle: "Professional development environment and collaboration stack",
    isCore: false,
    skills: [
      {
        name: "Git",
        proof: "Version control across all projects with clean commit history",
        level: "Advanced",
        icon: { type: "image", src: "/icon-git.png" },
      },
      {
        name: "GitHub",
        proof: "Remote repos, pull requests, and open-source collaboration",
        level: "Advanced",
        icon: { type: "lucide", component: Github },
      },
      {
        name: "Vercel",
        proof: "Deployed every project with CI/CD and custom domains",
        level: "Advanced",
        icon: { type: "lucide", component: Globe },
      },
      {
        name: "VS Code",
        proof: "Primary IDE with extensions for productivity and debugging",
        level: "Advanced",
        icon: { type: "image", src: "/vs-code.png" },
      },
    ],
  },
  {
    id: "expanding",
    title: "Expanding Skills",
    subtitle: "Actively learning and integrating into real projects",
    isCore: false,
    skills: [
      {
        name: "Python",
        proof: "CLI tools, scripting, and AI agent development",
        level: "Intermediate",
        icon: { type: "image", src: "/Python.png" },
      },
      {
        name: "FastAPI",
        proof: "Built REST APIs for AI-powered educational platforms",
        level: "Intermediate",
        icon: { type: "lucide", component: Zap },
      },
      {
        name: "Neon Postgres",
        proof: "Serverless PostgreSQL for full-stack and AI applications",
        level: "Intermediate",
        icon: { type: "lucide", component: Database },
      },
      {
        name: "Figma",
        proof: "UI mockups, prototypes, and design-to-code workflows",
        level: "Intermediate",
        icon: { type: "image", src: "/Figma.png" },
      },
    ],
  },
]

// ─── Animation Variants ────────────────────────────────────────────────────────

const sectionVariants = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.55, ease: "easeOut" } },
}

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.08 },
  },
}

const cardVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.4, ease: "easeOut" } },
}

// ─── Sub-components ───────────────────────────────────────────────────────────

function LevelBadge({ level, isCore }: { level: Skill["level"]; isCore: boolean }) {
  const baseClasses = "inline-block text-[10px] font-semibold uppercase tracking-widest px-2 py-0.5 rounded-full"
  if (isCore && level === "Advanced") {
    return (
      <span className={`${baseClasses} bg-indigo-500/20 text-indigo-300 border border-indigo-500/30`}>
        Advanced
      </span>
    )
  }
  if (level === "Advanced") {
    return (
      <span className={`${baseClasses} bg-zinc-700 text-zinc-300 border border-zinc-600`}>
        Advanced
      </span>
    )
  }
  return (
    <span className={`${baseClasses} bg-zinc-700/60 text-zinc-400 border border-zinc-700`}>
      Intermediate
    </span>
  )
}

function SkillIcon({ icon, name, isCore }: { icon: Skill["icon"]; name: string; isCore: boolean }) {
  if (icon.type === "image") {
    return (
      <div className={`relative flex-shrink-0 ${isCore ? "w-10 h-10" : "w-8 h-8"}`}>
        <Image
          src={icon.src}
          alt={`${name} logo`}
          fill
          className="object-contain"
          sizes="40px"
        />
      </div>
    )
  }
  const LucideIcon = icon.component
  return (
    <div className={`flex-shrink-0 flex items-center justify-center ${isCore ? "w-10 h-10" : "w-8 h-8"}`}>
      <LucideIcon
        className={`${isCore ? "w-8 h-8" : "w-6 h-6"} text-zinc-300`}
        aria-hidden="true"
      />
    </div>
  )
}

function SkillCard({ skill, isCore }: { skill: Skill; isCore: boolean }) {
  return (
    <motion.article
      variants={cardVariants}
      whileHover={{ scale: 1.03 }}
      transition={{ type: "tween", duration: 0.3 }}
      className={`
        relative group flex flex-col gap-3 rounded-2xl p-5 cursor-default
        border transition-all duration-300
        ${isCore
          ? "bg-zinc-800/80 border-zinc-700 hover:border-indigo-500/70 hover:shadow-[0_0_24px_rgba(99,102,241,0.15)]"
          : "bg-zinc-900/70 border-zinc-800 hover:border-zinc-600 hover:bg-zinc-800/60"
        }
      `}
      aria-label={`${skill.name} — ${skill.level}`}
    >
      {/* Accent glow line for core skills */}
      {isCore && (
        <span
          aria-hidden="true"
          className="absolute top-0 left-6 right-6 h-px bg-gradient-to-r from-transparent via-indigo-500/60 to-transparent rounded-full"
        />
      )}

      {/* Icon + badge row */}
      <div className="flex items-center justify-between">
        <SkillIcon icon={skill.icon} name={skill.name} isCore={isCore} />
        <LevelBadge level={skill.level} isCore={isCore} />
      </div>

      {/* Name */}
      <h3 className={`font-semibold leading-tight ${isCore ? "text-white text-base" : "text-zinc-200 text-sm"}`}>
        {skill.name}
      </h3>

      {/* Proof of use */}
      <p className="text-zinc-500 text-xs leading-relaxed group-hover:text-zinc-400 transition-colors duration-300">
        {skill.proof}
      </p>
    </motion.article>
  )
}

function CategoryBlock({ category }: { category: SkillCategory }) {
  return (
    <motion.div
      variants={sectionVariants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-60px" }}
    >
      {/* Category header */}
      <div className="mb-6">
        <div className="flex items-center gap-3 mb-1">
          {category.isCore && (
            <span aria-hidden="true" className="inline-block w-1.5 h-1.5 rounded-full bg-indigo-500" />
          )}
          <h3 className={`font-bold tracking-tight ${category.isCore ? "text-white text-xl" : "text-zinc-300 text-lg"}`}>
            {category.title}
          </h3>
          {category.isCore && (
            <span className="text-[10px] font-semibold uppercase tracking-widest text-indigo-400 border border-indigo-500/40 px-2 py-0.5 rounded-full">
              Primary
            </span>
          )}
        </div>
        <p className="text-zinc-500 text-sm ml-0">{category.subtitle}</p>
      </div>

      {/* Cards grid */}
      <motion.div
        className="grid gap-4 grid-cols-1 sm:grid-cols-2 lg:grid-cols-4"
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-40px" }}
      >
        {category.skills.map((skill) => (
          <SkillCard key={skill.name} skill={skill} isCore={category.isCore} />
        ))}
      </motion.div>
    </motion.div>
  )
}

// ─── Main Component ────────────────────────────────────────────────────────────

export function Skills() {
  return (
    <section
      id="skills"
      className="py-24 bg-zinc-900/30"
      aria-labelledby="skills-heading"
    >
      <div className="container mx-auto px-4 max-w-6xl">

        {/* Section header */}
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <p className="section-label mb-3">
            Technical Expertise
          </p>
          <h2
            id="skills-heading"
            className="text-4xl md:text-5xl font-bold text-white mb-4 tracking-tight"
          >
            Skills &{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 to-violet-400">
              Technologies
            </span>
          </h2>
          <p className="text-zinc-400 text-base max-w-xl mx-auto leading-relaxed">
            A structured overview of the technologies I use to deliver
            scalable, production-ready web applications.
          </p>
        </motion.div>

        {/* Category blocks */}
        <div className="space-y-14">
          {categories.map((category) => (
            <CategoryBlock key={category.id} category={category} />
          ))}
        </div>

        {/* Divider */}
        <div aria-hidden="true" className="mt-16 mb-10 border-t border-zinc-800" />

        {/* Professional statement */}
        <motion.div
          className="text-center"
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.1 }}
        >
          <div className="inline-flex items-center gap-2 mb-4">
            <Code2 className="w-4 h-4 text-indigo-400" aria-hidden="true" />
            <GitBranch className="w-4 h-4 text-indigo-400" aria-hidden="true" />
          </div>
          <p className="text-zinc-300 text-base md:text-lg font-medium max-w-2xl mx-auto leading-relaxed">
            I specialize in building{" "}
            <span className="text-white font-semibold">scalable, performance-optimized</span>{" "}
            web applications using modern JavaScript technologies — with a focus on
            clean architecture, API integration, and{" "}
            <span className="text-white font-semibold">production-grade deployment</span>.
          </p>
        </motion.div>

      </div>
    </section>
  )
}
