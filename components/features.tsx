'use client'

import { FileText, BarChart3, Clock, Brain, Shield, Zap } from 'lucide-react'

const features = [
  {
    icon: FileText,
    title: 'Smart Document Generation',
    description: 'Automatically generate legal documents with AI. Create contracts, NDAs, and agreements in seconds.',
  },
  {
    icon: BarChart3,
    title: 'Contract Analysis',
    description: 'Instantly analyze contracts and identify potential risks, inconsistencies, and opportunities.',
  },
  {
    icon: Clock,
    title: 'Time Saving',
    description: 'Reduce document review time by up to 80%. Spend less time on paperwork, more on strategy.',
  },
  {
    icon: Brain,
    title: 'Legal Research',
    description: 'Access AI-powered legal research with relevant case law, statutes, and precedents instantly.',
  },
  {
    icon: Shield,
    title: 'Enterprise Security',
    description: 'Bank-grade encryption and compliance with GDPR, CCPA, and other legal standards.',
  },
  {
    icon: Zap,
    title: 'Lightning Fast',
    description: 'Experience real-time processing and instant results powered by advanced AI models.',
  },
]

export function Features() {
  return (
    <section id="features" className="py-24 px-4 bg-background relative overflow-hidden">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="text-center mb-20 space-y-4 animate-in fade-in duration-1000">
          <h2 className="text-4xl md:text-5xl font-bold text-balance">
            Powerful Features Designed for Legal Professionals
          </h2>
          <p className="text-xl text-foreground-light max-w-2xl mx-auto">
            Everything you need to modernize your legal practice
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => {
            const Icon = feature.icon
            return (
              <div
                key={index}
                className="group p-8 rounded-xl border border-border bg-card hover:border-primary/50 hover:bg-card hover:shadow-lg transition-all duration-300 cursor-pointer animate-in fade-in slide-in-from-bottom-4"
                style={{
                  animationDelay: `${index * 100}ms`,
                }}
              >
                {/* Icon */}
                <div className="mb-6 inline-flex p-3 rounded-lg bg-primary/10 group-hover:bg-primary/20 transition-colors">
                  <Icon className="w-6 h-6 text-primary" />
                </div>

                {/* Title */}
                <h3 className="text-xl font-bold mb-3 group-hover:text-primary transition-colors">
                  {feature.title}
                </h3>

                {/* Description */}
                <p className="text-foreground-light leading-relaxed">
                  {feature.description}
                </p>

                {/* Hover accent */}
                <div className="mt-6 flex items-center text-primary text-sm font-medium opacity-0 group-hover:opacity-100 transition-opacity">
                  Learn more →
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
