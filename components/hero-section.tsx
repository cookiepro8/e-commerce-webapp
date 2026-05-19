'use client'

import { ArrowRight } from 'lucide-react'
import { Button } from '@/components/ui/button'

interface HeroSectionProps {
  onGetStarted: () => void
}

export function HeroSection({ onGetStarted }: HeroSectionProps) {
  return (
    <section className="flex h-full flex-col items-center justify-center px-6 text-center">
      <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-accent-foreground/10 bg-accent px-4 py-1.5 text-sm text-accent-foreground">
        <span className="relative flex h-2 w-2">
          <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75"></span>
          <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500"></span>
        </span>
        Now Shipping Worldwide
      </div>
      
      <h1 className="max-w-3xl text-balance text-5xl font-bold tracking-tight text-foreground md:text-6xl lg:text-7xl">
        Sound that moves with you
      </h1>
      
      <p className="mt-6 max-w-xl text-pretty text-lg text-muted-foreground md:text-xl">
        Premium wireless earbuds engineered for those who demand exceptional audio quality and seamless connectivity.
      </p>
      
      <div className="mt-10 flex flex-col items-center gap-4 sm:flex-row">
        <Button
          size="lg"
          onClick={onGetStarted}
          className="group h-12 gap-2 rounded-full px-8 text-base"
        >
          Shop Now
          <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
        </Button>
        <Button
          variant="outline"
          size="lg"
          className="h-12 rounded-full px-8 text-base"
        >
          Learn More
        </Button>
      </div>
      
      <div className="mt-12 flex items-center gap-8 text-sm text-muted-foreground">
        <div className="flex items-center gap-2">
          <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
          </svg>
          <span>2-Year Warranty</span>
        </div>
        <div className="flex items-center gap-2">
          <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <rect x="1" y="3" width="15" height="13" rx="2" ry="2" />
            <path d="M16 8h4a2 2 0 012 2v6a2 2 0 01-2 2h-4" />
            <circle cx="5.5" cy="18.5" r="2.5" />
            <circle cx="18.5" cy="18.5" r="2.5" />
          </svg>
          <span>Free Shipping</span>
        </div>
        <div className="flex items-center gap-2">
          <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M3 9l9-7 9 7v11a2 2 0 01-2 2H5a2 2 0 01-2-2z" />
            <polyline points="9 22 9 12 15 12 15 22" />
          </svg>
          <span>30-Day Returns</span>
        </div>
      </div>
    </section>
  )
}
