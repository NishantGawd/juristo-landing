import { ArrowRight, Scale, Shield, BookOpen } from 'lucide-react'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Use Cases | Juristo AI',
  description: 'Explore how Juristo AI automates legal research, compliance, and education workflows.',
}

export default function UseCases() {
  return (
    <div className="flex-1 flex flex-col">
      {/* Header */}
      <section className="section-padding flex items-center justify-center min-h-[calc(100vh-5rem)]">
        <div className="section-container text-center space-y-8 max-w-4xl">
          <h1 className="text-hero">
            Workflows Transformed
          </h1>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto leading-relaxed">
            Juristo AI adapts to your most demanding legal workflows with precision and intelligence. Discover use cases built for modern legal practice.
          </p>
        </div>
      </section>

      {/* Use Case 1 */}
      <section className="section-padding border-t border-border">
        <div className="section-container max-w-4xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12 items-center">
            <div className="order-2 md:order-1">
              <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mb-6">
                <Scale className="w-6 h-6 text-primary" />
              </div>
              <h2 className="text-section-title mb-4">Legal Research Automation</h2>
              <p className="text-lg text-muted-foreground mb-6 leading-relaxed">
                Scan vast legal libraries and automatically extract relevant precedents. Navigate complex case law and identify binding authorities in milliseconds.
              </p>
              <ul className="space-y-3 mb-8">
                <li className="flex items-start gap-3">
                  <span className="text-primary font-bold mt-1">✓</span>
                  <span className="text-muted-foreground">Extract precedents from thousands of court judgments</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-primary font-bold mt-1">✓</span>
                  <span className="text-muted-foreground">Analyze statutory frameworks with contextual intelligence</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-primary font-bold mt-1">✓</span>
                  <span className="text-muted-foreground">Build research reports with authoritative citations</span>
                </li>
              </ul>
              <a
                href="https://chat.juristo.in/register"
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary gap-2"
              >
                Automate This Workflow
                <ArrowRight className="w-4 h-4" />
              </a>
            </div>
            <div className="order-1 md:order-2">
              <div className="card-base bg-gradient-to-br from-primary/10 to-transparent border-primary/20 min-h-[300px] flex items-center justify-center">
                <div className="text-center">
                  <Scale className="w-24 h-24 text-primary/20 mx-auto" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Use Case 2 */}
      <section className="section-padding border-t border-border bg-card">
        <div className="section-container max-w-4xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12 items-center">
            <div>
              <div className="w-12 h-12 bg-secondary/10 rounded-lg flex items-center justify-center mb-6">
                <Shield className="w-6 h-6 text-secondary" />
              </div>
              <h2 className="text-section-title mb-4">Compliance Automation</h2>
              <p className="text-lg text-muted-foreground mb-6 leading-relaxed">
                Automate data privacy policies and ensure strict adherence to regulatory frameworks like the DPDP Act 2023. Stay compliant across jurisdictions.
              </p>
              <ul className="space-y-3 mb-8">
                <li className="flex items-start gap-3">
                  <span className="text-secondary font-bold mt-1">✓</span>
                  <span className="text-muted-foreground">Monitor regulatory changes in real-time</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-secondary font-bold mt-1">✓</span>
                  <span className="text-muted-foreground">Generate compliant privacy policies automatically</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-secondary font-bold mt-1">✓</span>
                  <span className="text-muted-foreground">Audit contracts for compliance violations</span>
                </li>
              </ul>
              <a
                href="https://chat.juristo.in/register"
                target="_blank"
                rel="noopener noreferrer"
                className="btn-secondary gap-2"
              >
                Automate This Workflow
                <ArrowRight className="w-4 h-4" />
              </a>
            </div>
            <div>
              <div className="card-base bg-gradient-to-br from-secondary/10 to-transparent border-secondary/20 min-h-[300px] flex items-center justify-center">
                <div className="text-center">
                  <Shield className="w-24 h-24 text-secondary/20 mx-auto" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Use Case 3 */}
      <section className="section-padding border-t border-border">
        <div className="section-container max-w-4xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12 items-center">
            <div className="order-2 md:order-1">
              <div className="w-12 h-12 bg-accent/10 rounded-lg flex items-center justify-center mb-6">
                <BookOpen className="w-6 h-6 text-accent" />
              </div>
              <h2 className="text-section-title mb-4">Legal Education & Training</h2>
              <p className="text-lg text-muted-foreground mb-6 leading-relaxed">
                Summarize complex case laws and legal principles for academic study. Transform dense legal documents into digestible learning materials.
              </p>
              <ul className="space-y-3 mb-8">
                <li className="flex items-start gap-3">
                  <span className="text-accent font-bold mt-1">✓</span>
                  <span className="text-muted-foreground">Generate case summaries for classroom study</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-accent font-bold mt-1">✓</span>
                  <span className="text-muted-foreground">Create comprehensive learning materials</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-accent font-bold mt-1">✓</span>
                  <span className="text-muted-foreground">Enable interactive legal research for students</span>
                </li>
              </ul>
              <a
                href="https://chat.juristo.in/register"
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary gap-2"
              >
                Automate This Workflow
                <ArrowRight className="w-4 h-4" />
              </a>
            </div>
            <div className="order-1 md:order-2">
              <div className="card-base bg-gradient-to-br from-accent/10 to-transparent border-accent/20 min-h-[300px] flex items-center justify-center">
                <div className="text-center">
                  <BookOpen className="w-24 h-24 text-accent/20 mx-auto" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="section-padding bg-gradient-to-r from-primary to-secondary border-t border-border">
        <div className="section-container text-center space-y-8">
          <h2 className="text-section-title text-white">
            Start Automating Your Workflows Today
          </h2>
          <p className="text-lg text-white/80 max-w-2xl mx-auto">
            See how Juristo AI can streamline your legal practice.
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
