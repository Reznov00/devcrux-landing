import { Card } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { ArrowRight } from 'lucide-react'

const cases = [
  {
    title: 'FinTech Platform Launch',
    description: 'Built a complete payments SaaS platform with integrations for 5 major payment gateways.',
    results: '2.5M monthly transactions',
    tags: ['Full-Stack', 'Payments', 'Integrations'],
  },
  {
    title: 'E-Commerce Integration Suite',
    description: 'Developed custom integration layer connecting 20+ inventory and shipping systems.',
    results: '40% faster sync time',
    tags: ['Integrations', 'APIs', 'E-Commerce'],
  },
  {
    title: 'Analytics Dashboard Rebuild',
    description: 'Redesigned analytics platform with real-time data processing and custom reporting.',
    results: '10x faster queries',
    tags: ['Performance', 'Data', 'Analytics'],
  },
  {
    title: 'Healthcare Data Platform',
    description: 'HIPAA-compliant data management system with secure patient record handling.',
    results: 'Full compliance achieved',
    tags: ['Security', 'Compliance', 'Healthcare'],
  },
  {
    title: 'Marketplace Migration',
    description: 'Migrated monolithic system to microservices architecture enabling 100x scalability.',
    results: 'Handled 5M concurrent users',
    tags: ['Architecture', 'Scalability', 'Microservices'],
  },
  {
    title: 'SaaS Multi-Tenant Platform',
    description: 'Built enterprise multi-tenant SaaS with tenant isolation and resource management.',
    results: '500+ active tenants',
    tags: ['Architecture', 'Multi-tenant', 'Enterprise'],
  }
]

export function CaseStudies() {
  return (
    <section id="portfolio" className="relative py-32 px-4 sm:px-6 lg:px-8 bg-background border-b border-border overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute bottom-0 right-0 w-96 h-96 bg-primary/5 rounded-full blur-3xl" />
      </div>

      <div className="max-w-7xl mx-auto relative z-10">
        <div className="mb-20">
          <div className="inline-block mb-4 px-3 py-1 bg-card border border-primary/20 rounded-full">
            <span className="text-sm text-primary font-medium">PORTFOLIO</span>
          </div>
          <h2 className="text-5xl sm:text-6xl font-bold text-foreground mb-6">
            Work We&apos;re<br />Proud Of
          </h2>
          <p className="text-lg text-foreground/70 max-w-2xl">
            Real projects. Real results. See how we've transformed ambitious visions into thriving products.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {cases.map((caseStudy, index) => (
            <div key={index} className="group relative">
              <div className="absolute inset-0 bg-gradient-to-br from-primary/20 to-primary/5 rounded-xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 blur-xl" />
              <Card
                className="relative bg-card border-border hover:border-primary/50 transition-all duration-300 group-hover:shadow-2xl group-hover:shadow-primary/20 p-8 flex flex-col h-full"
              >
                <div className="flex-1">
                  <h3 className="text-xl font-bold text-foreground mb-3">
                    {caseStudy.title}
                  </h3>
                  <p className="text-foreground/70 text-sm leading-relaxed">
                    {caseStudy.description}
                  </p>
                </div>

                <div className="space-y-4 pt-6 border-t border-border">
                  <div>
                    <p className="text-xs text-foreground/50 uppercase tracking-widest font-semibold mb-1">Key Result</p>
                    <p className="text-primary font-bold text-lg">
                      {caseStudy.results}
                    </p>
                  </div>

                  <div className="flex flex-wrap gap-2">
                    {caseStudy.tags.map((tag, i) => (
                      <Badge key={i} className="bg-primary/10 text-primary border-0 text-xs font-medium">
                        {tag}
                      </Badge>
                    ))}
                  </div>

                  <div className="flex items-center text-primary text-sm font-medium opacity-0 group-hover:opacity-100 transition-opacity">
                    Read case study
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
