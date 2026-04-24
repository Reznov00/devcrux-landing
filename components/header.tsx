'use client';

import { useState } from 'react';
import { Menu, X } from 'lucide-react';

export function Header() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header className="fixed top-0 w-full z-50 bg-background/95 backdrop-blur-lg border-b border-border">
      <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
        {/* Logo */}
        <a href="/" className="flex items-center gap-3 group">
          <div className="w-10 h-10 relative">
            <svg viewBox="0 0 100 100" className="w-full h-full drop-shadow-lg">
              <circle cx="25" cy="25" r="18" fill="#6AACC3" className="group-hover:opacity-80 transition-opacity" />
              <circle cx="75" cy="25" r="18" fill="#6AACC3" className="group-hover:opacity-80 transition-opacity" />
              <circle cx="25" cy="75" r="18" fill="#6AACC3" className="group-hover:opacity-80 transition-opacity" />
              <circle cx="75" cy="75" r="18" fill="#6AACC3" className="group-hover:opacity-80 transition-opacity" />
            </svg>
          </div>
          <span className="text-xl font-bold text-foreground tracking-wider">DevCrux</span>
        </a>
        
        {/* Desktop Navigation */}
        <div className="hidden md:flex items-center gap-10">
          <a href="#services" className="text-sm text-foreground/70 hover:text-primary transition-colors duration-300 font-medium">Services</a>
          <a href="#process" className="text-sm text-foreground/70 hover:text-primary transition-colors duration-300 font-medium">Process</a>
          <a href="#portfolio" className="text-sm text-foreground/70 hover:text-primary transition-colors duration-300 font-medium">Portfolio</a>
          <a href="#contact" className="text-sm text-foreground/70 hover:text-primary transition-colors duration-300 font-medium">Contact</a>
        </div>

        {/* CTA Button */}
        <div className="hidden md:flex">
          <button className="px-6 py-2.5 bg-primary text-primary-foreground rounded-lg font-medium text-sm hover:bg-primary/90 transition-all duration-300 shadow-lg hover:shadow-xl hover:scale-105">
            Get Started
          </button>
        </div>

        {/* Mobile Menu Button */}
        <button 
          className="md:hidden text-foreground p-2 hover:bg-card rounded-lg transition-colors"
          onClick={() => setIsOpen(!isOpen)}
        >
          {isOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </nav>

      {/* Mobile Navigation */}
      {isOpen && (
        <div className="md:hidden bg-background border-t border-border">
          <div className="px-4 py-4 space-y-3">
            <a href="#services" className="block text-foreground/70 hover:text-primary transition-colors py-2 text-sm">Services</a>
            <a href="#process" className="block text-foreground/70 hover:text-primary transition-colors py-2 text-sm">Process</a>
            <a href="#portfolio" className="block text-foreground/70 hover:text-primary transition-colors py-2 text-sm">Portfolio</a>
            <a href="#contact" className="block text-foreground/70 hover:text-primary transition-colors py-2 text-sm">Contact</a>
            <button className="w-full px-6 py-2.5 bg-primary text-primary-foreground rounded-lg font-medium text-sm hover:bg-primary/90 transition-all mt-2">
              Get Started
            </button>
          </div>
        </div>
      )}
    </header>
  )
}
