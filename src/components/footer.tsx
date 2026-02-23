import Image from "next/image"
import Link from "next/link"

const currentYear = new Date().getFullYear()

const navLinks = [
  { href: "#about",    label: "About"    },
  { href: "#skills",   label: "Skills"   },
  { href: "#projects", label: "Projects" },
  { href: "#contact",  label: "Contact"  },
]

export function Footer() {
  return (
    <footer className="bg-zinc-950 border-t border-zinc-800/60">

      {/* Top accent line */}
      <div
        aria-hidden="true"
        className="h-px w-full bg-gradient-to-r from-transparent via-indigo-500/30 to-transparent"
      />

      <div className="container mx-auto px-4 max-w-6xl py-8">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-6">

          {/* Brand */}
          <Link
            href="/"
            className="flex items-center gap-2.5 group"
            aria-label="Muhammad Zaki — Back to top"
          >
            <div className="relative w-8 h-8 rounded-full overflow-hidden ring-1 ring-zinc-700 group-hover:ring-indigo-500/50 transition-all duration-300">
              <Image
                src="/logo.png"
                fill
                alt="Muhammad Zaki logo"
                className="object-cover"
                sizes="32px"
              />
            </div>
            <span className="font-bold text-sm text-white">
              Muhammad <span className="text-indigo-400">Zaki</span>
            </span>
          </Link>

          {/* Nav links */}
          <nav className="flex items-center gap-6" aria-label="Footer navigation">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="text-zinc-500 hover:text-indigo-400 text-xs font-medium transition-colors duration-200"
              >
                {link.label}
              </Link>
            ))}
          </nav>

          {/* Copyright */}
          <p className="text-zinc-600 text-xs">
            &copy; 2019&ndash;{currentYear} Muhammad Zaki
          </p>

        </div>
      </div>
    </footer>
  )
}
