import { Card } from '@/components/ui/card'
import { Code2, Zap, Layers, PlugIcon, TrendingUp, Shield } from 'lucide-react'

const services = [
  {
    icon: Code2,
    title: 'Full-Stack Development',
    description: 'End-to-end SaaS product development with cutting-edge tech stacks. From architecture to deployment.',
  },
  {
    icon: Layers,
    title: 'Architecture & Design',
    description: 'Enterprise-grade system architecture and technical design patterns built to scale.',
  },
  {
    icon: Zap,
    title: 'API Development',
    description: 'High-performance REST and GraphQL APIs engineered for security and reliability.',
  },
  {
    icon: PlugIcon,
    title: 'Custom Integrations',
    description: 'Seamless third-party integrations and legacy system connectivity done right.',
  },
  {
    icon: TrendingUp,
    title: 'Performance Optimization',
    description: 'Speed and scalability optimization with continuous monitoring and improvement.',
  },
  {
    icon: Shield,
    title: 'Security & Compliance',
    description: 'Enterprise-grade security, data protection, and regulatory compliance standards.',
  }
]

export function Services() {
  return (
    <section id="services" className="relative py-32 px-4 sm:px-6 lg:px-8 bg-background border-b border-border overflow-hidden">
      {/* Decorative elements */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-primary/5 rounded-full blur-3xl" />
        <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-primary/5 rounded-full blur-3xl" />
      </div>

      <div className="max-w-7xl mx-auto relative z-10">
        <div className="mb-20">
          <div className="inline-block mb-4 px-3 py-1 bg-card border border-primary/20 rounded-full">
            <span className="text-sm text-primary font-medium">OUR EXPERTISE</span>
          </div>
          <h2 className="text-5xl sm:text-6xl font-bold text-foreground mb-6">
            Complete Development<br />Services
          </h2>
          <p className="text-lg text-foreground/70 max-w-2xl">
            Every service designed to accelerate your SaaS journey from concept to market dominance.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service, index) => {
            const Icon = service.icon
            return (
              <div 
                key={index}
                className="group relative"
              >
                <div className="absolute inset-0 bg-gradient-to-br from-primary/20 to-primary/5 rounded-xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 blur-xl" />
                <Card 
                  className="relative bg-card border-border hover:border-primary/50 transition-all duration-300 group-hover:shadow-2xl group-hover:shadow-primary/20 p-8 cursor-pointer"
                >
                  <div className="mb-5 inline-block p-3 bg-primary/10 rounded-lg group-hover:bg-primary transition-all duration-300">
                    <Icon className="w-6 h-6 text-primary group-hover:text-primary-foreground transition-colors" />
                  </div>
                  <h3 className="text-xl font-bold text-foreground mb-3">
                    {service.title}
                  </h3>
                  <p className="text-foreground/70 leading-relaxed text-sm">
                    {service.description}
                  </p>
                  <div className="mt-6 flex items-center text-primary text-sm font-medium opacity-0 group-hover:opacity-100 transition-opacity">
                    Learn more →
                  </div>
                </Card>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
