"use client"

import { motion } from "framer-motion"
import Image from "next/image"
import { Quote } from "lucide-react"

interface Testimonial {
  id:      number
  content: string
  author:  string
  role:    string
  avatar:  string
}

const testimonials: Testimonial[] = [
  {
    id:      1,
    content: "I recently had to jump on 10+ different calls across eight different countries to find the right owner.",
    author:  "Evren Shah",
    role:    "Designer",
    avatar:  "/Evren-Shah.png",
  },
  {
    id:      2,
    content: "I recently had to jump on 10+ different calls across eight different countries to find the right owner.",
    author:  "Flora Sheen",
    role:    "Designer",
    avatar:  "/Flora-Sheen.png",
  },
  {
    id:      3,
    content: "I recently had to jump on 10+ different calls across eight different countries to find the right owner.",
    author:  "Evren Shah",
    role:    "Designer",
    avatar:  "/Evren-Shah.png",
  },
]

const containerVariants = {
  hidden:  { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.15 } },
}

const cardVariants = {
  hidden:  { opacity: 0, y: 28 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: "easeOut" } },
}

export function Testimonials() {
  return (
    <section
      id="testimonials"
      className="py-24 bg-zinc-900/30"
      aria-labelledby="testimonials-heading"
    >
      <div className="container mx-auto px-4 max-w-6xl">

        {/* Header */}
        <motion.div
          className="text-center mb-14"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <p className="section-label mb-3">What People Say</p>
          <h2
            id="testimonials-heading"
            className="text-4xl md:text-5xl font-bold text-white tracking-tight"
          >
            Client{" "}
            <span className="text-gradient">Testimonials</span>
          </h2>
        </motion.div>

        {/* Cards */}
        <motion.div
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-40px" }}
        >
          {testimonials.map((t) => (
            <motion.div
              key={t.id}
              variants={cardVariants}
              whileHover={{ scale: 1.02, y: -4 }}
              transition={{ type: "tween", duration: 0.25 }}
              className="group relative flex flex-col p-6 rounded-2xl border border-zinc-800 bg-zinc-900/60 hover:border-indigo-500/40 hover:bg-zinc-900 transition-all duration-300 cursor-default"
              tabIndex={0}
              role="article"
              aria-label={`Testimonial from ${t.author}`}
            >
              {/* Top accent line */}
              <span
                aria-hidden="true"
                className="absolute top-0 left-8 right-8 h-px bg-gradient-to-r from-transparent via-indigo-500/0 to-transparent group-hover:via-indigo-500/40 transition-all duration-500 rounded-full"
              />

              {/* Quote icon */}
              <Quote
                className="w-6 h-6 text-indigo-500/40 group-hover:text-indigo-500/70 transition-colors duration-300 mb-4"
                aria-hidden="true"
              />

              {/* Content */}
              <p className="text-zinc-400 text-sm leading-relaxed flex-1 mb-6">
                &ldquo;{t.content}&rdquo;
              </p>

              {/* Author */}
              <div className="flex items-center gap-3">
                <div className="relative w-10 h-10 rounded-full overflow-hidden ring-1 ring-zinc-700 group-hover:ring-indigo-500/40 transition-all duration-300 flex-shrink-0">
                  <Image
                    src={t.avatar}
                    alt={`${t.author} avatar`}
                    fill
                    className="object-cover"
                    sizes="40px"
                  />
                </div>
                <div>
                  <div className="text-white text-sm font-semibold">{t.author}</div>
                  <div className="text-zinc-500 text-xs">{t.role}</div>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>

      </div>
    </section>
  )
}
