'use client'

import { Card } from '@/components/ui/card'
import { ArrowRight } from 'lucide-react'

const steps = [
  {
    number: '01',
    title: 'Discovery & Planning',
    description: 'Deep dive into your vision, technical requirements, and business goals. Strategic alignment guaranteed.'
  },
  {
    number: '02',
    title: 'Architecture & Design',
    description: 'Enterprise-grade system architecture with scalable patterns designed for growth.'
  },
  {
    number: '03',
    title: 'Development & Build',
    description: 'Agile development with regular sprints, code reviews, and continuous transparency.'
  },
  {
    number: '04',
    title: 'Integration & Testing',
    description: 'Comprehensive testing, security audits, and seamless third-party integrations.'
  },
  {
    number: '05',
    title: 'Deployment & Launch',
    description: 'Production-ready deployment with monitoring and performance optimization.'
  },
  {
    number: '06',
    title: 'Support & Scale',
    description: 'Ongoing maintenance, features, and scaling support as your product grows.'
  }
]

export function Process() {
  return (
    <section id="process" className="relative py-32 px-4 sm:px-6 lg:px-8 bg-background border-b border-border overflow-hidden">
      {/* Decorative elements */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 left-1/2 w-96 h-96 bg-primary/10 rounded-full blur-3xl -translate-x-1/2 -translate-y-1/2" />
      </div>

      <div className="max-w-7xl mx-auto relative z-10">
        <div className="mb-20">
          <div className="inline-block mb-4 px-3 py-1 bg-card border border-primary/20 rounded-full">
            <span className="text-sm text-primary font-medium">OUR METHODOLOGY</span>
          </div>
          <h2 className="text-5xl sm:text-6xl font-bold text-foreground mb-6">
            Proven Process,<br />Predictable Results
          </h2>
          <p className="text-lg text-foreground/70 max-w-2xl">
            From concept to scale, our proven methodology ensures excellence at every phase.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {steps.map((step, index) => (
            <div key={index} className="group relative">
              <div className="absolute inset-0 bg-gradient-to-br from-primary/10 to-transparent rounded-xl opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              <Card
                className="relative bg-card border-border hover:border-primary/50 transition-all duration-300 group-hover:shadow-xl group-hover:shadow-primary/10 p-8 flex gap-6 cursor-pointer"
              >
                <div className="flex-shrink-0">
                  <div className="flex items-center justify-center h-16 w-16 rounded-lg bg-card border-2 border-primary/30 group-hover:bg-primary/10 group-hover:border-primary transition-all">
                    <span className="text-2xl font-bold text-primary">{step.number}</span>
                  </div>
                </div>
                <div className="flex-1">
                  <h3 className="text-lg font-bold text-foreground mb-2">
                    {step.title}
                  </h3>
                  <p className="text-foreground/70 text-sm leading-relaxed mb-4">
                    {step.description}
                  </p>
                  <div className="flex items-center text-primary text-sm font-medium opacity-0 group-hover:opacity-100 transition-opacity">
                    <span>Explore step</span>
                    <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
                  </div>
                </div>
              </Card>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
