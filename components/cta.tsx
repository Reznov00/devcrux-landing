import { ArrowRight, Zap } from 'lucide-react'

export function CTA() {
  return (
    <section id="contact" className="relative py-32 px-4 sm:px-6 lg:px-8 bg-background overflow-hidden">
      {/* Animated background */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-primary/10 rounded-full blur-3xl animate-pulse" />
        <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-primary/5 rounded-full blur-3xl" />
      </div>

      <div className="max-w-4xl mx-auto relative z-10">
        <div className="bg-gradient-to-br from-card to-card/50 border border-primary/30 rounded-2xl p-12 sm:p-20 text-center backdrop-blur-sm">
          <div className="inline-flex items-center justify-center mb-6 w-16 h-16 rounded-full bg-primary/20 border border-primary/30">
            <Zap className="w-8 h-8 text-primary" />
          </div>

          <h2 className="text-5xl sm:text-6xl font-bold text-foreground mb-8 leading-tight">
            Transform Your Vision<span className="text-primary">.</span>
          </h2>
          
          <p className="text-xl text-foreground/70 mb-12 max-w-2xl mx-auto leading-relaxed">
            Let&apos;s discuss your SaaS ambitions and craft a strategy to launch, scale, and dominate your market. Your success story starts here.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-8">
            <button className="group relative px-10 py-4 bg-primary text-primary-foreground rounded-lg font-bold text-lg overflow-hidden transition-all duration-300 hover:shadow-2xl hover:scale-105 hover:shadow-primary/50">
              <span className="relative flex items-center justify-center">
                Schedule a Call
                <ArrowRight className="ml-3 w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </span>
            </button>
            <button className="px-10 py-4 bg-card border-2 border-primary/30 text-foreground rounded-lg font-bold text-lg hover:border-primary/50 hover:bg-card/80 transition-all duration-300">
              Email Us
            </button>
          </div>

          <p className="text-sm text-foreground/60 font-medium">
            ⚡ Response time: Usually within 24 hours
          </p>
        </div>
      </div>
    </section>
  )
}
