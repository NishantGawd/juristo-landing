import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Use Cases | Juristo AI',
  description: 'Explore how Juristo AI automates legal research, compliance, and education workflows.',
}

export default function UseCases() {
  return (
    <div className="flex-1 flex flex-col">
      <section className="py-20 md:py-32 px-6">
        <div className="max-w-5xl mx-auto text-center space-y-6">
          <h1 className="text-6xl md:text-7xl font-black tracking-tighter leading-tight">
            Built for the Modern Legal Framework.
          </h1>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto leading-relaxed">
            Juristo AI adapts to your most demanding legal workflows with precision and intelligence.
          </p>
        </div>
      </section>

      <section className="py-24 px-6 border-t border-border">
        <div className="max-w-4xl mx-auto space-y-12">
          <div className="space-y-6">
            <h2 className="text-5xl font-black tracking-tighter">Legal Research Automation</h2>
            <p className="text-lg text-muted-foreground leading-relaxed">
              Scan vast legal libraries and automatically extract relevant precedents. Assess the Limitation Act of 1963, navigate complex case law, and identify binding authorities in milliseconds.
            </p>
            <ul className="space-y-3 text-muted-foreground">
              <li className="flex items-start gap-3"><span className="font-black mt-1">→</span><span>Extract key precedents from thousands of court judgments</span></li>
              <li className="flex items-start gap-3"><span className="font-black mt-1">→</span><span>Analyze statutory frameworks with contextual intelligence</span></li>
              <li className="flex items-start gap-3"><span className="font-black mt-1">→</span><span>Build research reports with authoritative citations</span></li>
            </ul>
          </div>
          <a href="https://chat.juristo.in/register" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 font-bold hover:opacity-60 transition-opacity group">
            Automate this workflow <ArrowRight className="w-5 h-5" />
          </a>
        </div>
      </section>

      <section className="py-24 px-6 border-t border-border bg-muted/5">
        <div className="max-w-4xl mx-auto space-y-12">
          <div className="space-y-6">
            <h2 className="text-5xl font-black tracking-tighter">Compliance Automation</h2>
            <p className="text-lg text-muted-foreground leading-relaxed">
              Automate data privacy policies and ensure strict adherence to regulatory frameworks like the DPDP Act of 2023. Stay compliant across jurisdictions.
            </p>
            <ul className="space-y-3 text-muted-foreground">
              <li className="flex items-start gap-3"><span className="font-black mt-1">→</span><span>Monitor regulatory changes in real-time</span></li>
              <li className="flex items-start gap-3"><span className="font-black mt-1">→</span><span>Generate compliant privacy policies</span></li>
              <li className="flex items-start gap-3"><span className="font-black mt-1">→</span><span>Audit contracts for violations automatically</span></li>
            </ul>
          </div>
          <a href="https://chat.juristo.in/register" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 font-bold hover:opacity-60 transition-opacity group">
            Automate this workflow <ArrowRight className="w-5 h-5" />
          </a>
        </div>
      </section>

      <section className="py-24 px-6 border-t border-border">
        <div className="max-w-4xl mx-auto space-y-12">
          <div className="space-y-6">
            <h2 className="text-5xl font-black tracking-tighter">Legal Education & Training</h2>
            <p className="text-lg text-muted-foreground leading-relaxed">
              Summarize complex case laws and legal principles. Transform dense legal documents into digestible learning materials.
            </p>
            <ul className="space-y-3 text-muted-foreground">
              <li className="flex items-start gap-3"><span className="font-black mt-1">→</span><span>Generate case summaries for classroom study</span></li>
              <li className="flex items-start gap-3"><span className="font-black mt-1">→</span><span>Create learning materials from case law</span></li>
              <li className="flex items-start gap-3"><span className="font-black mt-1">→</span><span>Enable interactive legal research</span></li>
            </ul>
          </div>
          <a href="https://chat.juristo.in/register" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 font-bold hover:opacity-60 transition-opacity group">
            Automate this workflow <ArrowRight className="w-5 h-5" />
          </a>
        </div>
      </section>

      <section className="py-32 px-6 bg-foreground text-background border-t border-border">
        <div className="max-w-4xl mx-auto text-center space-y-8">
          <h2 className="text-5xl md:text-6xl font-black tracking-tighter">Start Automating Today</h2>
          <p className="text-lg text-background/80 max-w-xl mx-auto">See how Juristo AI can streamline your legal workflows.</p>
          <a href="https://chat.juristo.in/register" target="_blank" rel="noopener noreferrer" className="inline-block px-8 py-4 bg-background text-foreground font-bold text-lg hover:opacity-80 transition-opacity">
            Try Juristo AI
          </a>
        </div>
      </section>
    </div>
  )
}
