import catalog from './catalog.json'

export const finderPath = '/global'
export const routinePath = finderPath + '/routines/dry-skin/dark-spots'
export const reviewPath = finderPath + '/products/transino-melano-signal-essence-30g'
export const products = catalog.products
export const serum = products.find(product => product.step === 'serum')!
export const serumLabel = catalog.serumLabel
export type Product = (typeof products)[number]

export const steps = [
  { key: 'toner', id: 'card-lotion', name: 'Lotion', note: 'After cleansing' },
  { key: 'serum', id: 'card-serum', name: 'Serum', note: 'After lotion' },
  { key: 'moisturizer', id: 'card-moist', name: 'Moisturiser', note: 'After serum' },
  { key: 'sunscreen', id: 'card-uv', name: 'Morning UV', note: 'Last step in the morning' },
]
export type Step = (typeof steps)[number]

export function canRecommend(product: Product) {
  return (product.distribution === 1 || product.distribution === 2)
    && product.editionMatched && product.inStock && Boolean(product.listing) && product.usPrice > 0
}

export function checkedDate(value: string) {
  return new Intl.DateTimeFormat('en-GB', {
    year: 'numeric', month: 'short', day: 'numeric', timeZone: 'UTC',
  }).format(new Date(value + 'T00:00:00Z'))
}
