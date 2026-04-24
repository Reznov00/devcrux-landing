"use client";

import { ArrowRight, Zap } from "lucide-react";

export function Hero() {
  return (
    <section className="relative min-h-screen pt-32 pb-20 px-4 sm:px-6 lg:px-8 overflow-hidden">
      {/* Animated accent elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-20 right-10 w-72 h-72 bg-primary/10 rounded-full blur-3xl animate-pulse" />
        <div className="absolute bottom-20 left-10 w-96 h-96 bg-primary/10 rounded-full blur-3xl animate-pulse delay-1000" />
      </div>

      <div className="max-w-7xl mx-auto relative z-10">
        <div className="max-w-4xl">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 mb-8 px-4 py-2 bg-card border border-border rounded-full group">
            <div className="w-2 h-2 bg-primary rounded-full animate-pulse" />
            <span className="text-sm text-foreground/80 font-medium">
              Next-Generation SaaS Solutions
            </span>
          </div>

          {/* Main Headline */}
          <h1 className="text-6xl sm:text-7xl lg:text-8xl font-bold text-foreground mb-8 leading-tight tracking-tight">
            Innovate<span className="text-primary">.</span> Integrate
            <span className="text-primary">.</span> Scale
            <span className="text-primary">.</span>
          </h1>

          {/* Subheadline */}
          <p className="text-lg sm:text-xl text-foreground/70 mb-10 leading-relaxed max-w-2xl">
            Transform your vision into powerful SaaS products with full-cycle
            development. From strategic planning to custom integrations, we
            deliver enterprise-grade solutions.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 mb-16">
            <button className="group relative px-8 py-4 bg-primary text-primary-foreground rounded-lg font-semibold text-lg overflow-hidden transition-all duration-300 hover:shadow-2xl hover:scale-105 hover:shadow-primary/50">
              <span className="relative flex items-center justify-center">
                Work with Us
                <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </span>
            </button>
            <button className="px-8 py-4 bg-card border border-border text-foreground rounded-lg font-semibold text-lg hover:bg-card/80 hover:border-primary/50 transition-all duration-300">
              Explore Portfolio
            </button>
          </div>

          {/* Stats Grid */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6 pt-12 border-t border-border">
            <div className="group">
              <div className="text-3xl md:text-4xl font-bold text-primary mb-2 group-hover:scale-110 transition-transform">
                150+
              </div>
              <p className="text-foreground/60 text-sm">Projects Delivered</p>
            </div>
            <div className="group">
              <div className="text-3xl md:text-4xl font-bold text-primary mb-2 group-hover:scale-110 transition-transform">
                98%
              </div>
              <p className="text-foreground/60 text-sm">Client Satisfaction</p>
            </div>
            <div className="group">
              <div className="text-3xl md:text-4xl font-bold text-primary mb-2 group-hover:scale-110 transition-transform">
                12+
              </div>
              <p className="text-foreground/60 text-sm">Years Experience</p>
            </div>
            <div className="group">
              <div className="text-3xl md:text-4xl font-bold text-primary mb-2 group-hover:scale-110 transition-transform">
                50+
              </div>
              <p className="text-foreground/60 text-sm">Team Members</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
