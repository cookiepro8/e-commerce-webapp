export interface Product {
  id: string
  name: string
  description: string
  priceInCents: number
  features: string[]
}

export const PRODUCTS: Product[] = [
  {
    id: 'pulse-pro',
    name: 'Pulse Pro',
    description: 'The ultimate wireless earbuds with active noise cancellation, spatial audio, and 48-hour battery life.',
    priceInCents: 29900,
    features: [
      'Active Noise Cancellation',
      'Spatial Audio',
      '48-Hour Battery Life',
      'Wireless Charging Case',
      'IPX5 Water Resistant',
    ],
  },
]

export function getProduct(id: string): Product | undefined {
  return PRODUCTS.find((p) => p.id === id)
}

export function formatPrice(priceInCents: number): string {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
  }).format(priceInCents / 100)
}
