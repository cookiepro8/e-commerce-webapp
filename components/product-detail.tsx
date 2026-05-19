'use client'

import { ArrowLeft, Check } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Product, formatPrice } from '@/lib/products'

interface ProductDetailProps {
  product: Product
  onBack: () => void
  onBuyNow: () => void
}

export function ProductDetail({ product, onBack, onBuyNow }: ProductDetailProps) {
  return (
    <section className="flex h-full flex-col px-6 py-8">
      <Button
        variant="ghost"
        size="sm"
        onClick={onBack}
        className="mb-6 w-fit gap-2 text-muted-foreground hover:text-foreground"
      >
        <ArrowLeft className="h-4 w-4" />
        Back
      </Button>
      
      <div className="flex flex-1 flex-col items-center justify-center gap-12 lg:flex-row lg:gap-16">
        {/* Product Image */}
        <div className="flex flex-1 items-center justify-center">
          <div className="relative">
            <div className="absolute -inset-4 rounded-full bg-gradient-to-br from-accent to-muted opacity-50 blur-2xl" />
            <div className="relative flex h-64 w-64 items-center justify-center rounded-3xl bg-gradient-to-br from-secondary to-accent md:h-80 md:w-80">
              <div className="text-center">
                <div className="text-6xl font-bold text-foreground md:text-8xl">P</div>
                <div className="mt-2 text-sm font-medium uppercase tracking-widest text-muted-foreground">
                  Pulse Pro
                </div>
              </div>
            </div>
          </div>
        </div>
        
        {/* Product Info */}
        <div className="flex flex-1 flex-col items-center text-center lg:items-start lg:text-left">
          <div className="mb-2 text-sm font-medium uppercase tracking-wider text-muted-foreground">
            Wireless Earbuds
          </div>
          
          <h2 className="text-4xl font-bold tracking-tight text-foreground md:text-5xl">
            {product.name}
          </h2>
          
          <p className="mt-4 max-w-md text-pretty text-muted-foreground">
            {product.description}
          </p>
          
          <div className="mt-6 flex flex-col gap-2">
            {product.features.map((feature) => (
              <div key={feature} className="flex items-center gap-3">
                <div className="flex h-5 w-5 items-center justify-center rounded-full bg-primary">
                  <Check className="h-3 w-3 text-primary-foreground" />
                </div>
                <span className="text-sm text-foreground">{feature}</span>
              </div>
            ))}
          </div>
          
          <div className="mt-8 flex items-baseline gap-2">
            <span className="text-4xl font-bold text-foreground">
              {formatPrice(product.priceInCents)}
            </span>
            <span className="text-sm text-muted-foreground">USD</span>
          </div>
          
          <Button
            size="lg"
            onClick={onBuyNow}
            className="mt-6 h-14 w-full rounded-full px-12 text-base lg:w-auto"
          >
            Buy Now
          </Button>
          
          <p className="mt-4 text-xs text-muted-foreground">
            Free shipping on all orders. 30-day money-back guarantee.
          </p>
        </div>
      </div>
    </section>
  )
}
