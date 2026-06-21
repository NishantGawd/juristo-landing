'use client'

import Link from 'next/link'
import { ArrowRight, Zap, Shield, FileText, CheckCircle } from 'lucide-react'

export default function Home() {
  return (
    <div className="flex-1 flex flex-col">
      {/* Hero Section */}
      <section className="section-padding flex items-center justify-center min-h-[calc(100vh-5rem)]">
        <div className="section-container text-center space-y-8 max-w-5xl">
          <div className="space-y-4">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-primary/20 bg-primary/5">
              <Zap className="w-4 h-4 text-primary" />
              <span className="text-sm font-medium text-primary">AI-powered legal automation</span>
            </div>
          </div>

          <h1 className="text-hero gradient-text">
            Legal Intelligence,
            <br />
            Automated.
          </h1>

          <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto leading-relaxed">
            Deploy AI-driven case research, contract drafting, and compliance tracking in seconds. Transform your legal operations with precision and speed.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
            <a
              href="https://chat.juristo.in/register"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary gap-2"
            >
              Try Juristo AI
              <ArrowRight className="w-4 h-4" />
            </a>
            <a
              href="#features"
              className="btn-outline"
            >
              Learn More
            </a>
          </div>

          {/* Trust Indicators */}
          <div className="pt-12 flex flex-col sm:flex-row items-center justify-center gap-8 text-sm">
            <div className="flex items-center gap-2">
              <CheckCircle className="w-5 h-5 text-primary" />
              <span>Enterprise-grade security</span>
            </div>
            <div className="hidden sm:block w-px h-6 bg-border" />
            <div className="flex items-center gap-2">
              <CheckCircle className="w-5 h-5 text-primary" />
              <span>DPDP Act compliant</span>
            </div>
            <div className="hidden sm:block w-px h-6 bg-border" />
            <div className="flex items-center gap-2">
              <CheckCircle className="w-5 h-5 text-primary" />
              <span>24/7 Support</span>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="section-padding bg-card border-t border-border">
        <div className="section-container">
          <div className="text-center space-y-4 mb-16">
            <h2 className="text-section-title">Powerful Legal Automation</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Everything you need to streamline your legal workflow
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {/* Feature 1 */}
            <div className="card-hover">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0">
                  <Shield className="w-6 h-6 text-primary" />
                </div>
                <div className="flex-1 space-y-2">
                  <h3 className="font-semibold text-lg">Case Research</h3>
                  <p className="text-muted-foreground text-sm leading-relaxed">
                    AI-powered precedent extraction from case law. Find relevant authorities in seconds.
                  </p>
                </div>
              </div>
            </div>

            {/* Feature 2 */}
            <div className="card-hover">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-lg bg-secondary/10 flex items-center justify-center flex-shrink-0">
                  <FileText className="w-6 h-6 text-secondary" />
                </div>
                <div className="flex-1 space-y-2">
                  <h3 className="font-semibold text-lg">Contract Drafting</h3>
                  <p className="text-muted-foreground text-sm leading-relaxed">
                    Generate legally sound contracts tailored to your requirements with precision.
                  </p>
                </div>
              </div>
            </div>

            {/* Feature 3 */}
            <div className="card-hover">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-lg bg-accent/10 flex items-center justify-center flex-shrink-0">
                  <Zap className="w-6 h-6 text-accent" />
                </div>
                <div className="flex-1 space-y-2">
                  <h3 className="font-semibold text-lg">Compliance Automation</h3>
                  <p className="text-muted-foreground text-sm leading-relaxed">
                    Stay compliant with DPDP Act 2023 and other regulatory frameworks automatically.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="section-padding bg-gradient-to-r from-primary to-secondary">
        <div className="section-container text-center space-y-8">
          <h2 className="text-section-title text-white">
            Ready to transform your legal workflow?
          </h2>
          <p className="text-lg text-white/80 max-w-2xl mx-auto">
            Join legal professionals using Juristo AI to automate their operations.
          </p>
          <a
            href="https://chat.juristo.in/register"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-8 py-4 font-semibold text-lg rounded-lg
                       bg-white text-primary hover:shadow-lg hover:translate-y-[-2px]
                       transition-all duration-200 shadow-md"
          >
            Try Juristo AI
            <ArrowRight className="w-5 h-5" />
          </a>
        </div>
      </section>
    </div>
  )
}
