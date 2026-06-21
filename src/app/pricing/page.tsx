import { Check } from 'lucide-react'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Pricing | Juristo AI',
  description: 'Simple, transparent pricing for Juristo AI legal automation platform.',
}

export default function Pricing() {
  return (
    <div className="flex-1 flex flex-col">
      <section className="py-20 md:py-32 px-6">
        <div className="max-w-5xl mx-auto text-center space-y-6">
          <h1 className="text-6xl md:text-7xl font-black tracking-tighter leading-tight">
            Simple, Transparent Pricing.
          </h1>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto leading-relaxed">
            Choose the plan that fits your legal practice. Scale up as you grow.
          </p>
        </div>
      </section>

      <section className="py-24 px-6">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="border border-border p-8 md:p-10 space-y-8 flex flex-col">
              <div className="space-y-4">
                <h3 className="text-2xl font-black tracking-tighter">Free</h3>
                <p className="text-muted-foreground">Perfect for getting started</p>
              </div>
              <div className="space-y-1">
                <p className="text-4xl font-black tracking-tighter">$0</p>
                <p className="text-sm text-muted-foreground">Forever free</p>
              </div>
              <div className="space-y-4 flex-1">
                <h4 className="font-bold text-sm">Includes:</h4>
                <ul className="space-y-3">
                  <li className="flex items-center gap-3 text-sm">
                    <Check className="w-4 h-4 flex-shrink-0" />
                    <span>Basic access to Legal AI Assistant</span>
                  </li>
                  <li className="flex items-center gap-3 text-sm">
                    <Check className="w-4 h-4 flex-shrink-0" />
                    <span>100 queries per month</span>
                  </li>
                  <li className="flex items-center gap-3 text-sm">
                    <Check className="w-4 h-4 flex-shrink-0" />
                    <span>Document upload support</span>
                  </li>
                  <li className="flex items-center gap-3 text-sm">
                    <Check className="w-4 h-4 flex-shrink-0" />
                    <span>Community access</span>
                  </li>
                </ul>
              </div>
              <a href="https://chat.juristo.in/register" target="_blank" rel="noopener noreferrer" className="w-full py-3 bg-primary text-primary-foreground font-bold text-center hover:opacity-80 transition-opacity">
                Try Juristo AI
              </a>
            </div>

            <div className="border border-border p-8 md:p-10 space-y-8 flex flex-col bg-foreground/5">
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <h3 className="text-2xl font-black tracking-tighter">Advance</h3>
                  <span className="text-xs font-black bg-foreground text-background px-3 py-1">POPULAR</span>
                </div>
                <p className="text-muted-foreground">For growing legal teams</p>
              </div>
              <div className="space-y-1">
                <p className="text-4xl font-black tracking-tighter">$99</p>
                <p className="text-sm text-muted-foreground">per month</p>
              </div>
              <div className="space-y-4 flex-1">
                <h4 className="font-bold text-sm">Everything in Free, plus:</h4>
                <ul className="space-y-3">
                  <li className="flex items-center gap-3 text-sm">
                    <Check className="w-4 h-4 flex-shrink-0" />
                    <span>Full Document Analysis</span>
                  </li>
                  <li className="flex items-center gap-3 text-sm">
                    <Check className="w-4 h-4 flex-shrink-0" />
                    <span>Contract Drafting tools</span>
                  </li>
                  <li className="flex items-center gap-3 text-sm">
                    <Check className="w-4 h-4 flex-shrink-0" />
                    <span>Unlimited queries</span>
                  </li>
                  <li className="flex items-center gap-3 text-sm">
                    <Check className="w-4 h-4 flex-shrink-0" />
                    <span>Priority support</span>
                  </li>
                  <li className="flex items-center gap-3 text-sm">
                    <Check className="w-4 h-4 flex-shrink-0" />
                    <span>Research reports export</span>
                  </li>
                </ul>
              </div>
              <a href="https://chat.juristo.in/register" target="_blank" rel="noopener noreferrer" className="w-full py-3 bg-primary text-primary-foreground font-bold text-center hover:opacity-80 transition-opacity">
                Try Juristo AI
              </a>
            </div>

            <div className="border border-border p-8 md:p-10 space-y-8 flex flex-col">
              <div className="space-y-4">
                <h3 className="text-2xl font-black tracking-tighter">Enterprise</h3>
                <p className="text-muted-foreground">For large organizations</p>
              </div>
              <div className="space-y-1">
                <p className="text-4xl font-black tracking-tighter">Custom</p>
                <p className="text-sm text-muted-foreground">Contact sales</p>
              </div>
              <div className="space-y-4 flex-1">
                <h4 className="font-bold text-sm">Everything in Advance, plus:</h4>
                <ul className="space-y-3">
                  <li className="flex items-center gap-3 text-sm">
                    <Check className="w-4 h-4 flex-shrink-0" />
                    <span>Custom API integration</span>
                  </li>
                  <li className="flex items-center gap-3 text-sm">
                    <Check className="w-4 h-4 flex-shrink-0" />
                    <span>Dedicated CRM dashboard</span>
                  </li>
                  <li className="flex items-center gap-3 text-sm">
                    <Check className="w-4 h-4 flex-shrink-0" />
                    <span>Unlimited query routing</span>
                  </li>
                  <li className="flex items-center gap-3 text-sm">
                    <Check className="w-4 h-4 flex-shrink-0" />
                    <span>Dedicated account manager</span>
                  </li>
                  <li className="flex items-center gap-3 text-sm">
                    <Check className="w-4 h-4 flex-shrink-0" />
                    <span>SLA guarantees</span>
                  </li>
                </ul>
              </div>
              <a href="https://chat.juristo.in/register" target="_blank" rel="noopener noreferrer" className="w-full py-3 bg-primary text-primary-foreground font-bold text-center hover:opacity-80 transition-opacity">
                Try Juristo AI
              </a>
            </div>
          </div>
        </div>
      </section>

      <section className="py-24 px-6 border-t border-border bg-muted/5">
        <div className="max-w-3xl mx-auto space-y-12">
          <div className="text-center">
            <h2 className="text-4xl font-black tracking-tighter mb-2">Frequently Asked Questions</h2>
            <p className="text-muted-foreground">Have questions about our pricing?</p>
          </div>
          <div className="space-y-6">
            <div className="border-b border-border pb-6 space-y-3">
              <h3 className="font-bold text-lg">Can I upgrade or downgrade my plan anytime?</h3>
              <p className="text-muted-foreground">Yes. Changes apply to your next billing cycle.</p>
            </div>
            <div className="border-b border-border pb-6 space-y-3">
              <h3 className="font-bold text-lg">Do you offer discounts for annual billing?</h3>
              <p className="text-muted-foreground">Contact sales for enterprise and annual billing options.</p>
            </div>
            <div className="border-b border-border pb-6 space-y-3">
              <h3 className="font-bold text-lg">Is there a free trial available?</h3>
              <p className="text-muted-foreground">Yes! Our Free tier includes unlimited Legal AI Assistant access.</p>
            </div>
            <div className="space-y-3">
              <h3 className="font-bold text-lg">What payment methods do you accept?</h3>
              <p className="text-muted-foreground">All major credit cards, bank transfers, and enterprise methods.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="py-32 px-6 bg-foreground text-background border-t border-border">
        <div className="max-w-4xl mx-auto text-center space-y-8">
          <h2 className="text-5xl md:text-6xl font-black tracking-tighter">Choose Your Plan Today</h2>
          <p className="text-lg text-background/80 max-w-xl mx-auto">Start free. No credit card required.</p>
          <a href="https://chat.juristo.in/register" target="_blank" rel="noopener noreferrer" className="inline-block px-8 py-4 bg-background text-foreground font-bold text-lg hover:opacity-80 transition-opacity">
            Try Juristo AI
          </a>
        </div>
      </section>
    </div>
  )
}
