'use client'

import { useState } from 'react'
import { ChevronDown } from 'lucide-react'

const faqs = [
  {
    question: 'How does Juristo AI handle document confidentiality?',
    answer:
      'We use bank-grade encryption and comply with all major data protection regulations including GDPR and CCPA. Your documents are encrypted at rest and in transit, and we never use your data for model training.',
  },
  {
    question: 'Can I integrate Juristo with my existing legal practice software?',
    answer:
      'Yes! We offer integrations with popular legal practice management systems through our API. Our Professional and Enterprise plans include API access and custom integration support.',
  },
  {
    question: 'What happens if I exceed my monthly document limit?',
    answer:
      'For Starter plan users, you can purchase additional document packages. Professional and Enterprise plans have unlimited documents, so you never have to worry about limits.',
  },
  {
    question: 'Does Juristo provide legal advice?',
    answer:
      'No, Juristo is a tool to assist with document generation and analysis. It does not provide legal advice. Always consult with a qualified attorney for legal decisions. Juristo helps you work more efficiently.',
  },
  {
    question: 'What is your data retention policy?',
    answer:
      'We retain your documents according to your settings. You can delete documents immediately, and we securely purge all data within 30 days of deletion. Enterprise customers can negotiate custom retention policies.',
  },
  {
    question: 'Is there a free trial available?',
    answer:
      'Yes! All plans come with a 14-day free trial. No credit card required. You get full access to all features during your trial period.',
  },
]

export function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0)

  return (
    <section id="faq" className="py-24 px-4 bg-background relative overflow-hidden">
      <div className="max-w-3xl mx-auto">
        {/* Section Header */}
        <div className="text-center mb-16 space-y-4 animate-in fade-in duration-1000">
          <h2 className="text-4xl md:text-5xl font-bold text-balance">
            Frequently Asked Questions
          </h2>
          <p className="text-xl text-foreground-light">
            Everything you need to know about Juristo AI
          </p>
        </div>

        {/* FAQ Accordion */}
        <div className="space-y-4">
          {faqs.map((faq, index) => (
            <div
              key={index}
              className="border border-border rounded-lg overflow-hidden transition-all duration-300 animate-in fade-in slide-in-from-bottom-4"
              style={{
                animationDelay: `${index * 50}ms`,
              }}
            >
              <button
                onClick={() => setOpenIndex(openIndex === index ? null : index)}
                className="w-full px-6 py-4 flex items-center justify-between hover:bg-muted transition-colors group"
              >
                <h3 className="text-left text-lg font-semibold text-foreground group-hover:text-primary transition-colors">
                  {faq.question}
                </h3>
                <ChevronDown
                  className={`w-5 h-5 text-primary flex-shrink-0 transition-transform duration-300 ${
                    openIndex === index ? 'transform rotate-180' : ''
                  }`}
                />
              </button>

              {openIndex === index && (
                <div className="px-6 py-4 border-t border-border bg-muted/30 animate-in fade-in duration-200">
                  <p className="text-foreground-light leading-relaxed">{faq.answer}</p>
                </div>
              )}
            </div>
          ))}
        </div>

        {/* CTA Section */}
        <div className="mt-16 p-8 rounded-xl bg-primary/10 border border-primary/30 text-center space-y-4 animate-in fade-in slide-in-from-bottom-4 duration-1000">
          <h3 className="text-2xl font-bold">Still have questions?</h3>
          <p className="text-foreground-light">
            Can&apos;t find the answer you&apos;re looking for? Our support team is here to help.
          </p>
          <button className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-primary text-white font-semibold hover:bg-primary-dark transition-colors">
            Contact Support
          </button>
        </div>
      </div>
    </section>
  )
}
