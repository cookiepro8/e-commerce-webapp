'use client'

import { ArrowLeft } from 'lucide-react'
import { Button } from '@/components/ui/button'
import Checkout from '@/components/checkout'
import { Product, formatPrice } from '@/lib/products'

interface CheckoutSectionProps {
  product: Product
  onBack: () => void
}

export function CheckoutSection({ product, onBack }: CheckoutSectionProps) {
  return (
    <section className="flex h-full flex-col px-6 py-8">
      <Button
        variant="ghost"
        size="sm"
        onClick={onBack}
        className="mb-6 w-fit gap-2 text-muted-foreground hover:text-foreground"
      >
        <ArrowLeft className="h-4 w-4" />
        Back to Product
      </Button>
      
      <div className="flex flex-1 flex-col gap-8 overflow-hidden lg:flex-row">
        {/* Order Summary */}
        <div className="flex-shrink-0 lg:w-80">
          <div className="rounded-2xl border border-border bg-card p-6">
            <h3 className="text-lg font-semibold text-card-foreground">Order Summary</h3>
            
            <div className="mt-4 flex items-center gap-4">
              <div className="flex h-16 w-16 items-center justify-center rounded-xl bg-accent">
                <span className="text-2xl font-bold text-accent-foreground">P</span>
              </div>
              <div className="flex-1">
                <p className="font-medium text-card-foreground">{product.name}</p>
                <p className="text-sm text-muted-foreground">Qty: 1</p>
              </div>
            </div>
            
            <div className="mt-6 space-y-3 border-t border-border pt-4">
              <div className="flex justify-between text-sm">
                <span className="text-muted-foreground">Subtotal</span>
                <span className="text-card-foreground">{formatPrice(product.priceInCents)}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-muted-foreground">Shipping</span>
                <span className="text-emerald-500">Free</span>
              </div>
              <div className="flex justify-between border-t border-border pt-3">
                <span className="font-medium text-card-foreground">Total</span>
                <span className="text-xl font-bold text-card-foreground">
                  {formatPrice(product.priceInCents)}
                </span>
              </div>
            </div>
          </div>
          
          <div className="mt-4 flex items-center justify-center gap-2 text-xs text-muted-foreground">
            <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <rect x="3" y="11" width="18" height="11" rx="2" ry="2" />
              <path d="M7 11V7a5 5 0 0110 0v4" />
            </svg>
            <span>Secure checkout powered by Stripe</span>
          </div>
        </div>
        
        {/* Stripe Checkout */}
        <div className="min-h-0 flex-1 overflow-auto rounded-2xl border border-border bg-card">
          <Checkout productId={product.id} />
        </div>
      </div>
    </section>
  )
}
