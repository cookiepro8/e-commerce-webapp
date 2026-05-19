'use client'

import { useState } from 'react'
import { HeroSection } from '@/components/hero-section'
import { ProductDetail } from '@/components/product-detail'
import { CheckoutSection } from '@/components/checkout-section'
import { PRODUCTS } from '@/lib/products'

type View = 'hero' | 'product' | 'checkout'

export default function Home() {
  const [currentView, setCurrentView] = useState<View>('hero')
  const product = PRODUCTS[0]

  return (
    <main className="flex h-screen flex-col overflow-hidden bg-background">
      {/* Header */}
      <header className="flex h-16 flex-shrink-0 items-center justify-between border-b border-border px-6">
        <div className="flex items-center gap-2">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary">
            <span className="text-sm font-bold text-primary-foreground">P</span>
          </div>
          <span className="text-lg font-semibold text-foreground">Pulse</span>
        </div>
        
        <nav className="hidden items-center gap-6 md:flex">
          <button 
            onClick={() => setCurrentView('hero')}
            className="text-sm text-muted-foreground transition-colors hover:text-foreground"
          >
            Home
          </button>
          <button 
            onClick={() => setCurrentView('product')}
            className="text-sm text-muted-foreground transition-colors hover:text-foreground"
          >
            Products
          </button>
          <button className="text-sm text-muted-foreground transition-colors hover:text-foreground">
            About
          </button>
        </nav>
        
        <button 
          onClick={() => setCurrentView('product')}
          className="rounded-full bg-secondary px-4 py-2 text-sm font-medium text-secondary-foreground transition-colors hover:bg-secondary/80"
        >
          Shop
        </button>
      </header>
      
      {/* Main Content */}
      <div className="flex-1 overflow-hidden">
        {currentView === 'hero' && (
          <HeroSection onGetStarted={() => setCurrentView('product')} />
        )}
        {currentView === 'product' && (
          <ProductDetail
            product={product}
            onBack={() => setCurrentView('hero')}
            onBuyNow={() => setCurrentView('checkout')}
          />
        )}
        {currentView === 'checkout' && (
          <CheckoutSection
            product={product}
            onBack={() => setCurrentView('product')}
          />
        )}
      </div>
    </main>
  )
}
