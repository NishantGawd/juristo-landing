import { Check, ArrowRight } from 'lucide-react'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Pricing | Juristo AI',
  description: 'Simple, transparent pricing for Juristo AI legal automation platform.',
}

export default function Pricing() {
  return (
    <div className="flex-1 flex flex-col">
      {/* Header */}
      <section className="section-padding flex items-center justify-center min-h-[calc(100vh-5rem)]">
        <div className="section-container text-center space-y-8 max-w-4xl">
          <h1 className="text-hero">
            Simple, Transparent
            <span className="gradient-text"> Pricing</span>
          </h1>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto leading-relaxed">
            Choose the plan that fits your legal practice. Scale up as you grow. No hidden fees.
          </p>
        </div>
      </section>

      {/* Pricing Cards */}
      <section className="section-padding border-t border-border">
        <div className="section-container">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-6xl mx-auto">
            {/* Free Tier */}
            <div className="card-base flex flex-col h-full">
              <div className="mb-8">
                <h3 className="text-2xl font-bold mb-2">Free</h3>
                <p className="text-muted-foreground text-sm">Perfect for getting started</p>
              </div>

              <div className="mb-8">
                <div className="text-4xl font-bold mb-1">$0</div>
                <p className="text-sm text-muted-foreground">forever free</p>
              </div>

              <ul className="space-y-3 mb-8 flex-1">
                <li className="flex items-start gap-3">
                  <Check className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                  <span className="text-sm">Legal AI Assistant</span>
                </li>
                <li className="flex items-start gap-3">
                  <Check className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                  <span className="text-sm">100 queries/month</span>
                </li>
                <li className="flex items-start gap-3">
                  <Check className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                  <span className="text-sm">Document upload</span>
                </li>
                <li className="flex items-start gap-3">
                  <Check className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                  <span className="text-sm">Community support</span>
                </li>
              </ul>

              <a
                href="https://chat.juristo.in/register"
                target="_blank"
                rel="noopener noreferrer"
                className="btn-outline w-full justify-center"
              >
                Get Started
              </a>
            </div>

            {/* Advance Tier (Popular) */}
            <div className="card-base flex flex-col h-full border-2 border-primary shadow-lg relative md:scale-105">
              <div className="absolute -top-3 left-1/2 transform -translate-x-1/2">
                <span className="inline-block px-4 py-1 bg-gradient-to-r from-primary to-secondary text-white text-xs font-bold rounded-full">
                  MOST POPULAR
                </span>
              </div>

              <div className="mb-8 pt-6">
                <h3 className="text-2xl font-bold mb-2">Advance</h3>
                <p className="text-muted-foreground text-sm">For growing legal teams</p>
              </div>

              <div className="mb-8">
                <div className="text-4xl font-bold mb-1">$99<span className="text-lg text-muted-foreground">/mo</span></div>
                <p className="text-sm text-muted-foreground">billed monthly</p>
              </div>

              <ul className="space-y-3 mb-8 flex-1">
                <li className="flex items-start gap-3">
                  <Check className="w-5 h-5 text-secondary flex-shrink-0 mt-0.5" />
                  <span className="text-sm">Everything in Free</span>
                </li>
                <li className="flex items-start gap-3">
                  <Check className="w-5 h-5 text-secondary flex-shrink-0 mt-0.5" />
                  <span className="text-sm">Full Document Analysis</span>
                </li>
                <li className="flex items-start gap-3">
                  <Check className="w-5 h-5 text-secondary flex-shrink-0 mt-0.5" />
                  <span className="text-sm">Contract Drafting tools</span>
                </li>
                <li className="flex items-start gap-3">
                  <Check className="w-5 h-5 text-secondary flex-shrink-0 mt-0.5" />
                  <span className="text-sm">Unlimited queries</span>
                </li>
                <li className="flex items-start gap-3">
                  <Check className="w-5 h-5 text-secondary flex-shrink-0 mt-0.5" />
                  <span className="text-sm">Priority support</span>
                </li>
              </ul>

              <a
                href="https://chat.juristo.in/register"
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary w-full justify-center gap-2"
              >
                Try Now
                <ArrowRight className="w-4 h-4" />
              </a>
            </div>

            {/* Enterprise Tier */}
            <div className="card-base flex flex-col h-full">
              <div className="mb-8">
                <h3 className="text-2xl font-bold mb-2">Enterprise</h3>
                <p className="text-muted-foreground text-sm">For large organizations</p>
              </div>

              <div className="mb-8">
                <div className="text-4xl font-bold mb-1">Custom</div>
                <p className="text-sm text-muted-foreground">contact sales</p>
              </div>

              <ul className="space-y-3 mb-8 flex-1">
                <li className="flex items-start gap-3">
                  <Check className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                  <span className="text-sm">Everything in Advance</span>
                </li>
                <li className="flex items-start gap-3">
                  <Check className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                  <span className="text-sm">Custom API integration</span>
                </li>
                <li className="flex items-start gap-3">
                  <Check className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                  <span className="text-sm">Dedicated dashboard</span>
                </li>
                <li className="flex items-start gap-3">
                  <Check className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                  <span className="text-sm">Unlimited routing</span>
                </li>
                <li className="flex items-start gap-3">
                  <Check className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                  <span className="text-sm">SLA guarantees</span>
                </li>
              </ul>

              <a
                href="https://chat.juristo.in/register"
                target="_blank"
                rel="noopener noreferrer"
                className="btn-outline w-full justify-center"
              >
                Contact Sales
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="section-padding bg-card border-t border-border">
        <div className="section-container max-w-3xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-section-title mb-4">Frequently Asked Questions</h2>
            <p className="text-lg text-muted-foreground">Everything you need to know about our pricing</p>
          </div>

          <div className="space-y-6">
            <div className="card-base hover:border-primary/50 transition-colors cursor-default">
              <h3 className="font-semibold text-lg mb-3">Can I upgrade or downgrade my plan anytime?</h3>
              <p className="text-muted-foreground">
                Yes. You can upgrade or downgrade your plan at any time, and changes will be reflected in your next billing cycle.
              </p>
            </div>

            <div className="card-base hover:border-primary/50 transition-colors cursor-default">
              <h3 className="font-semibold text-lg mb-3">Do you offer discounts for annual billing?</h3>
              <p className="text-muted-foreground">
                Yes! Contact our sales team for enterprise and annual billing options. We offer significant discounts for long-term commitments.
              </p>
            </div>

            <div className="card-base hover:border-primary/50 transition-colors cursor-default">
              <h3 className="font-semibold text-lg mb-3">Is there a free trial available?</h3>
              <p className="text-muted-foreground">
                Absolutely. Our Free tier gives you unlimited access to the Legal AI Assistant. Upgrade anytime to unlock additional features.
              </p>
            </div>

            <div className="card-base hover:border-primary/50 transition-colors cursor-default">
              <h3 className="font-semibold text-lg mb-3">What payment methods do you accept?</h3>
              <p className="text-muted-foreground">
                We accept all major credit cards, bank transfers, and enterprise payment methods for organizations and custom contracts.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="section-padding bg-gradient-to-r from-primary to-secondary border-t border-border">
        <div className="section-container text-center space-y-8">
          <h2 className="text-section-title text-white">
            Choose Your Plan Today
          </h2>
          <p className="text-lg text-white/80 max-w-2xl mx-auto">
            Start free. Upgrade whenever you're ready. No credit card required to get started.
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
