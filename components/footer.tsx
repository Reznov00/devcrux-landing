import { Separator } from '@/components/ui/separator'

export function Footer() {
  return (
    <footer className="bg-card border-t border-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        {/* Main Footer */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
          <div>
            <div className="flex items-center gap-3 mb-6">
              <svg viewBox="0 0 100 100" className="w-8 h-8">
                <circle cx="25" cy="25" r="18" fill="#6AACC3" />
                <circle cx="75" cy="25" r="18" fill="#6AACC3" />
                <circle cx="25" cy="75" r="18" fill="#6AACC3" />
                <circle cx="75" cy="75" r="18" fill="#6AACC3" />
              </svg>
              <span className="font-bold text-lg text-foreground tracking-wide">DevCrux</span>
            </div>
            <p className="text-foreground/70 text-sm leading-relaxed max-w-sm">
              Full-cycle SaaS development and custom integrations. Transforming ambitious visions into market-dominating products.
            </p>
          </div>

          <div>
            <h3 className="font-bold text-foreground mb-6 text-sm uppercase tracking-widest">Services</h3>
            <ul className="space-y-3 text-sm">
              <li><a href="#services" className="text-foreground/70 hover:text-primary transition-colors duration-200">Full-Stack Development</a></li>
              <li><a href="#services" className="text-foreground/70 hover:text-primary transition-colors duration-200">Custom Integrations</a></li>
              <li><a href="#services" className="text-foreground/70 hover:text-primary transition-colors duration-200">API Development</a></li>
              <li><a href="#services" className="text-foreground/70 hover:text-primary transition-colors duration-200">Architecture Design</a></li>
            </ul>
          </div>

          <div>
            <h3 className="font-bold text-foreground mb-6 text-sm uppercase tracking-widest">Company</h3>
            <ul className="space-y-3 text-sm">
              <li><a href="#" className="text-foreground/70 hover:text-primary transition-colors duration-200">About Us</a></li>
              <li><a href="#" className="text-foreground/70 hover:text-primary transition-colors duration-200">Blog</a></li>
              <li><a href="#" className="text-foreground/70 hover:text-primary transition-colors duration-200">Careers</a></li>
              <li><a href="#contact" className="text-foreground/70 hover:text-primary transition-colors duration-200">Contact</a></li>
            </ul>
          </div>

          <div>
            <h3 className="font-bold text-foreground mb-6 text-sm uppercase tracking-widest">Connect</h3>
            <ul className="space-y-3 text-sm">
              <li><a href="#" className="text-foreground/70 hover:text-primary transition-colors duration-200">Twitter</a></li>
              <li><a href="#" className="text-foreground/70 hover:text-primary transition-colors duration-200">LinkedIn</a></li>
              <li><a href="#" className="text-foreground/70 hover:text-primary transition-colors duration-200">GitHub</a></li>
              <li><a href="#" className="text-foreground/70 hover:text-primary transition-colors duration-200">Email</a></li>
            </ul>
          </div>
        </div>

        <Separator className="bg-border mb-8" />

        {/* Bottom Footer */}
        <div className="flex flex-col sm:flex-row justify-between items-center text-sm text-foreground/70">
          <p>&copy; 2024 DevCrux Solutions. All rights reserved.</p>
          <div className="flex gap-8 mt-6 sm:mt-0">
            <a href="#" className="hover:text-primary transition-colors duration-200">Privacy Policy</a>
            <a href="#" className="hover:text-primary transition-colors duration-200">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  )
}
