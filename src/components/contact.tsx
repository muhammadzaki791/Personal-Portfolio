"use client";

import { useRef, useState } from "react";
import { motion } from "framer-motion";
import {
  Facebook,
  Github,
  Linkedin,
  Instagram,
  Mail,
  Phone,
  Send,
} from "lucide-react";
import emailjs from "@emailjs/browser";

const socialLinks = [
  {
    href: "https://www.facebook.com/profile.php?id=61567843524203",
    label: "Facebook profile",
    icon: Facebook,
  },
  {
    href: "https://github.com/muhammadzaki791",
    label: "GitHub profile",
    icon: Github,
  },
  {
    href: "https://www.instagram.com/muhammad_zaki791/",
    label: "Instagram profile",
    icon: Instagram,
  },
  {
    href: "https://www.linkedin.com/in/muhammad-zaki-444244302/",
    label: "LinkedIn profile",
    icon: Linkedin,
  },
];

export function Contact() {
  const formRef = useRef<HTMLFormElement>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<
    "idle" | "success" | "error"
  >("idle");

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsSubmitting(true);
    setSubmitStatus("idle");

    try {
      await emailjs.sendForm(
        process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID!,
        process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID!,
        e.currentTarget,
        process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY!,
      );
      setSubmitStatus("success");
      formRef.current?.reset();
    } catch (error) {
      console.error("EmailJS error:", error);
      setSubmitStatus("error");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section
      id="contact"
      className="py-24 bg-[#09090b] relative overflow-hidden"
      aria-labelledby="contact-heading"
    >
      {/* Background accent */}
      <div
        aria-hidden="true"
        className="absolute top-0 left-1/2 -translate-x-1/2 w-[700px] h-[350px] bg-indigo-600/8 rounded-full blur-[100px] pointer-events-none"
      />

      <div className="container mx-auto px-4 max-w-6xl relative z-10">
        {/* Header */}
        <motion.div
          className="text-center mb-14"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <p className="section-label mb-3">Get In Touch</p>
          <h2
            id="contact-heading"
            className="text-4xl md:text-5xl font-bold text-white tracking-tight mb-4"
          >
            Let&apos;s <span className="text-gradient">Work Together</span>
          </h2>
          <p className="text-zinc-400 text-base max-w-lg mx-auto leading-relaxed">
            I&apos;m currently open to remote frontend and full-stack
            opportunities. Have a project in mind? Let&apos;s talk.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-10 items-start">
          {/* ── Form ── */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.55 }}
          >
            <form
              ref={formRef}
              onSubmit={handleSubmit}
              className="space-y-5 bg-zinc-900/60 border border-zinc-800 rounded-2xl p-6 md:p-8"
              noValidate
            >
              {/* Name */}
              <div className="space-y-1.5">
                <label
                  htmlFor="name"
                  className="block text-sm font-medium text-zinc-300"
                >
                  Your Name{" "}
                  <span aria-hidden="true" className="text-indigo-400">
                    *
                  </span>
                </label>
                <input
                  id="name"
                  type="text"
                  name="name"
                  placeholder="e.g. John Doe"
                  required
                  autoComplete="name"
                  className="w-full px-4 py-3 rounded-xl bg-zinc-800/80 border border-zinc-700 text-zinc-100 placeholder-zinc-600 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500/50 focus:border-indigo-500/50 transition-all duration-200"
                />
              </div>

              {/* Email */}
              <div className="space-y-1.5">
                <label
                  htmlFor="email"
                  className="block text-sm font-medium text-zinc-300"
                >
                  Email Address{" "}
                  <span aria-hidden="true" className="text-indigo-400">
                    *
                  </span>
                </label>
                <input
                  id="email"
                  type="email"
                  name="email"
                  placeholder="e.g. john@example.com"
                  required
                  autoComplete="email"
                  className="w-full px-4 py-3 rounded-xl bg-zinc-800/80 border border-zinc-700 text-zinc-100 placeholder-zinc-600 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500/50 focus:border-indigo-500/50 transition-all duration-200"
                />
              </div>

              {/* Website */}
              <div className="space-y-1.5">
                <label
                  htmlFor="website"
                  className="block text-sm font-medium text-zinc-300"
                >
                  Website{" "}
                  <span className="text-zinc-600 text-xs font-normal">
                    (optional)
                  </span>
                </label>
                <input
                  id="website"
                  type="url"
                  name="website"
                  placeholder="e.g. https://yoursite.com"
                  autoComplete="url"
                  className="w-full px-4 py-3 rounded-xl bg-zinc-800/80 border border-zinc-700 text-zinc-100 placeholder-zinc-600 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500/50 focus:border-indigo-500/50 transition-all duration-200"
                />
              </div>

              {/* Message */}
              <div className="space-y-1.5">
                <label
                  htmlFor="message"
                  className="block text-sm font-medium text-zinc-300"
                >
                  Message{" "}
                  <span aria-hidden="true" className="text-indigo-400">
                    *
                  </span>
                </label>
                <textarea
                  id="message"
                  name="message"
                  placeholder="Tell me about your project or opportunity…"
                  required
                  rows={5}
                  className="w-full px-4 py-3 rounded-xl bg-zinc-800/80 border border-zinc-700 text-zinc-100 placeholder-zinc-600 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500/50 focus:border-indigo-500/50 transition-all duration-200 resize-none"
                />
              </div>

              {/* Submit */}
              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-indigo-600 hover:bg-indigo-500 disabled:opacity-50 disabled:cursor-not-allowed text-white text-sm font-semibold transition-all duration-200 hover:scale-[1.02] active:scale-[0.98]"
              >
                <Send className="w-4 h-4" aria-hidden="true" />
                {isSubmitting ? "Sending…" : "Send Message"}
              </button>

              {/* Status feedback */}
              {submitStatus === "success" && (
                <p
                  role="status"
                  className="text-emerald-400 text-sm font-medium text-center"
                >
                  Message sent! I&apos;ll get back to you soon.
                </p>
              )}
              {submitStatus === "error" && (
                <p
                  role="alert"
                  className="text-red-400 text-sm font-medium text-center"
                >
                  Something went wrong. Please try again or email me directly.
                </p>
              )}
            </form>
          </motion.div>

          {/* ── Contact info ── */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.55 }}
            className="flex flex-col gap-8 md:pt-2"
          >
            <div>
              <h3 className="text-2xl font-bold text-white mb-3">
                Open to remote opportunities
              </h3>
              <p className="text-zinc-400 text-sm leading-relaxed">
                I seek to push the limits of creativity to create high-engaging,
                user-friendly, and memorable interactive experiences. Whether
                you have a full-time role, a freelance project, or just want to
                connect — my inbox is always open.
              </p>
            </div>

            {/* Contact cards */}
            <div className="space-y-3">
              <a
                href="mailto:muhammadzaki.ayaz@gmail.com"
                className="flex items-center gap-4 p-4 rounded-xl bg-zinc-900/60 border border-zinc-800 hover:border-indigo-500/40 group transition-all duration-200"
                aria-label="Send email to muhammadzaki.ayaz@gmail.com"
              >
                <div className="w-10 h-10 rounded-xl bg-indigo-600/15 flex items-center justify-center flex-shrink-0 group-hover:bg-indigo-600/25 transition-colors duration-200">
                  <Mail
                    className="w-4 h-4 text-indigo-400"
                    aria-hidden="true"
                  />
                </div>
                <div>
                  <div className="text-zinc-500 text-xs mb-0.5">Email</div>
                  <div className="text-zinc-200 text-sm font-medium group-hover:text-indigo-300 transition-colors duration-200">
                    muhammadzaki.ayaz@gmail.com
                  </div>
                </div>
              </a>

              <a
                href="tel:+923122587835"
                className="flex items-center gap-4 p-4 rounded-xl bg-zinc-900/60 border border-zinc-800 hover:border-indigo-500/40 group transition-all duration-200"
                aria-label="Call +92 312 2587835"
              >
                <div className="w-10 h-10 rounded-xl bg-indigo-600/15 flex items-center justify-center flex-shrink-0 group-hover:bg-indigo-600/25 transition-colors duration-200">
                  <Phone
                    className="w-4 h-4 text-indigo-400"
                    aria-hidden="true"
                  />
                </div>
                <div>
                  <div className="text-zinc-500 text-xs mb-0.5">Phone</div>
                  <div className="text-zinc-200 text-sm font-medium group-hover:text-indigo-300 transition-colors duration-200">
                    0312-2587835
                  </div>
                </div>
              </a>
            </div>

            {/* Social icons */}
            <div>
              <p className="text-zinc-600 text-xs font-semibold uppercase tracking-widest mb-3">
                Find me on
              </p>
              <div
                className="flex items-center gap-3"
                role="list"
                aria-label="Social media links"
              >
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
                    className="p-2.5 rounded-xl bg-zinc-800/80 border border-zinc-700 text-zinc-400 hover:text-indigo-400 hover:border-indigo-500/50 transition-colors duration-200"
                  >
                    <Icon className="h-4 w-4" aria-hidden="true" />
                  </motion.a>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
