'use client'

import { ArrowRight, Sparkles } from 'lucide-react'
import { Button } from '@/components/ui/button'

export function Hero() {
  return (
    <section className="min-h-screen flex items-center justify-center pt-20 px-4 relative overflow-hidden">
      {/* Gradient background elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-primary opacity-20 rounded-full blur-3xl animate-pulse" />
        <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-accent opacity-10 rounded-full blur-3xl animate-pulse" />
      </div>

      <div className="relative z-10 max-w-4xl mx-auto text-center space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-1000">
        {/* Badge */}
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/30 w-fit mx-auto">
          <Sparkles className="w-4 h-4 text-accent" />
          <span className="text-sm text-primary font-medium">AI-Powered Legal Assistant</span>
        </div>

        {/* Main Headline */}
        <h1 className="text-5xl md:text-7xl font-bold text-balance leading-tight">
          Transform Your <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary via-primary to-accent">Legal Workflow</span> with AI
        </h1>

        {/* Subheading */}
        <p className="text-xl md:text-2xl text-foreground-light max-w-2xl mx-auto leading-relaxed">
          Juristo AI empowers legal professionals to draft, review, and research faster. Harness the power of artificial intelligence to streamline your practice.
        </p>

        {/* CTA Buttons */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center pt-8">
          <Button
            size="lg"
            className="bg-primary hover:bg-primary-dark text-white px-8 py-6 text-lg font-semibold rounded-full"
          >
            Start Free Trial
            <ArrowRight className="w-5 h-5 ml-2" />
          </Button>
          <Button
            size="lg"
            variant="outline"
            className="px-8 py-6 text-lg font-semibold rounded-full border-primary/30 hover:bg-primary/10"
          >
            Watch Demo
          </Button>
        </div>

        {/* Social Proof */}
        <div className="pt-16 border-t border-border">
          <p className="text-sm text-foreground-light mb-4">Trusted by legal professionals worldwide</p>
          <div className="flex justify-center items-center gap-8 opacity-60">
            <div className="text-center">
              <div className="text-2xl font-bold text-primary">10K+</div>
              <div className="text-xs text-foreground-light">Users</div>
            </div>
            <div className="w-px h-8 bg-border" />
            <div className="text-center">
              <div className="text-2xl font-bold text-primary">95%</div>
              <div className="text-xs text-foreground-light">Satisfaction</div>
            </div>
            <div className="w-px h-8 bg-border" />
            <div className="text-center">
              <div className="text-2xl font-bold text-primary">50M+</div>
              <div className="text-xs text-foreground-light">Documents</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
