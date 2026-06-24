'use client'

import { Check } from 'lucide-react'
import { Button } from '@/components/ui/button'

const pricingTiers = [
  {
    name: 'Starter',
    description: 'Perfect for solo practitioners',
    price: '$49',
    period: '/month',
    features: [
      'Up to 100 documents/month',
      'Basic contract review',
      'Legal research access',
      'Email support',
      '5 GB storage',
      'Community access',
    ],
    cta: 'Start Free Trial',
    highlighted: false,
  },
  {
    name: 'Professional',
    description: 'For growing legal teams',
    price: '$149',
    period: '/month',
    features: [
      'Unlimited documents',
      'Advanced contract analysis',
      'Priority legal research',
      'Phone & email support',
      '100 GB storage',
      'Team collaboration tools',
      'Custom templates',
      'API access',
    ],
    cta: 'Start Free Trial',
    highlighted: true,
  },
  {
    name: 'Enterprise',
    description: 'For large organizations',
    price: 'Custom',
    period: 'pricing',
    features: [
      'Everything in Professional',
      'Dedicated account manager',
      'Custom integrations',
      'Advanced security',
      'Unlimited storage',
      'On-premise deployment',
      'SLA guarantee',
      'Priority support',
    ],
    cta: 'Contact Sales',
    highlighted: false,
  },
]

export function Pricing() {
  return (
    <section id="pricing" className="py-24 px-4 bg-background relative overflow-hidden">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="text-center mb-20 space-y-4 animate-in fade-in duration-1000">
          <h2 className="text-4xl md:text-5xl font-bold text-balance">
            Simple, Transparent Pricing
          </h2>
          <p className="text-xl text-foreground-light max-w-2xl mx-auto">
            Choose the perfect plan for your legal practice
          </p>
        </div>

        {/* Pricing Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {pricingTiers.map((tier, index) => (
            <div
              key={index}
              className={`relative rounded-2xl border transition-all duration-300 animate-in fade-in slide-in-from-bottom-4 ${
                tier.highlighted
                  ? 'md:scale-105 border-primary bg-gradient-to-br from-primary/5 to-transparent shadow-2xl'
                  : 'border-border bg-card hover:border-primary/30'
              }`}
              style={{
                animationDelay: `${index * 100}ms`,
              }}
            >
              {/* Popular Badge */}
              {tier.highlighted && (
                <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                  <span className="inline-flex items-center px-4 py-1 rounded-full bg-accent text-foreground text-sm font-bold">
                    Most Popular
                  </span>
                </div>
              )}

              <div className="p-8 h-full flex flex-col">
                {/* Header */}
                <div className="mb-8">
                  <h3 className="text-2xl font-bold mb-2">{tier.name}</h3>
                  <p className="text-foreground-light text-sm mb-6">{tier.description}</p>
                  <div>
                    <span className="text-5xl font-bold text-primary">{tier.price}</span>
                    <span className="text-foreground-light ml-2">
                      {tier.period === 'pricing' ? 'Contact for pricing' : tier.period}
                    </span>
                  </div>
                </div>

                {/* CTA Button */}
                <Button
                  className={`w-full mb-8 py-6 text-base font-semibold rounded-lg transition-all ${
                    tier.highlighted
                      ? 'bg-primary hover:bg-primary-dark text-white'
                      : 'border border-primary/30 bg-background hover:bg-primary/10 text-foreground'
                  }`}
                  variant={tier.highlighted ? 'default' : 'outline'}
                >
                  {tier.cta}
                </Button>

                {/* Features List */}
                <div className="space-y-4 flex-1">
                  {tier.features.map((feature, featureIndex) => (
                    <div key={featureIndex} className="flex items-start gap-3">
                      <Check className="w-5 h-5 text-accent flex-shrink-0 mt-0.5" />
                      <span className="text-foreground text-sm">{feature}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* FAQ Link */}
        <div className="text-center mt-16">
          <p className="text-foreground-light mb-4">
            Have questions about pricing?{' '}
            <button className="text-primary font-semibold hover:underline">
              View FAQ
            </button>
          </p>
        </div>
      </div>
    </section>
  )
}
