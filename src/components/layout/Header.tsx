'use client'

import Link from 'next/link'

export function Header() {
  return (
    <header className="sticky top-0 z-50 w-full border-b border-border bg-background/80 backdrop-blur-md supports-[backdrop-filter]:bg-background/60">
      <div className="section-container flex h-16 md:h-20 items-center justify-between">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2 group">
          <div className="w-10 h-10 bg-gradient-to-br from-primary to-secondary rounded-lg flex items-center justify-center text-white font-bold text-lg shadow-md">
            J
          </div>
          <span className="font-black text-lg tracking-tighter hidden sm:inline">
            Juristo
            <span className="text-primary">.</span>
          </span>
        </Link>

        {/* Navigation */}
        <nav className="hidden md:flex items-center gap-8">
          <Link href="/use-cases" className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors">
            Use Cases
          </Link>
          <Link href="/pricing" className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors">
            Pricing
          </Link>
        </nav>

        {/* Right Actions */}
        <div className="flex items-center gap-3 md:gap-4">
          <button className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors hidden sm:inline">
            Log In
          </button>
          <a
            href="https://chat.juristo.in/register"
            target="_blank"
            rel="noopener noreferrer"
            className="btn-primary text-xs md:text-sm"
          >
            Try Now
          </a>
        </div>
      </div>
    </header>
  )
}
