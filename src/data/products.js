// ==========================================================
// REBEL CLOTHING – all products
// Add, edit or remove products here. Every page reads this list.
//
// id        used in the link: /product/oversized-tee-01 (must be unique)
// category  one of the ids in CATEGORIES below
// price     number only, e.g. 3500 → shows "LKR 3,500". null = not set yet
// isNew     true shows the red NEW tag
// soldOut   true shows SOLD OUT
// image     file inside public/images
// ==========================================================

export const CATEGORIES = [
  { id: 'oversized', label: 'Oversized tees' },
  { id: 'tees', label: 'Tees' },
  { id: 'hoodies', label: 'Hoodies' },
  { id: 'accessories', label: 'Accessories' },
]

// Newest first. DUMMY products: replace with Kalindu's real list and photos
export const PRODUCTS = [
  {
    id: 'oversized-tee-01',
    name: 'Oversized Tee 01',
    category: 'oversized',
    price: null,
    colours: ['Black'],
    sizes: ['S', 'M', 'L', 'XL'],
    image: '/images/tee-chair.webp',
    isNew: true,
    soldOut: false,
  },
  {
    id: 'oversized-tee-02',
    name: 'Oversized Tee 02',
    category: 'oversized',
    price: null,
    colours: ['Black'],
    sizes: ['S', 'M', 'L', 'XL'],
    image: '/images/tee-floor.webp',
    isNew: true,
    soldOut: false,
  },
  {
    id: 'graphic-tee-01',
    name: 'Graphic Tee 01',
    category: 'tees',
    price: null,
    colours: ['Washed Grey'],
    sizes: ['S', 'M', 'L', 'XL'],
    image: '/images/tee-washed.webp',
    isNew: false,
    soldOut: false,
  },
  {
    id: 'hoodie-01',
    name: 'Hoodie 01',
    category: 'hoodies',
    price: null,
    colours: ['Washed Blue'],
    sizes: ['S', 'M', 'L', 'XL'],
    image: '/images/hoodie-blue.webp',
    isNew: false,
    soldOut: false,
  },
  {
    id: 'oversized-tee-03',
    name: 'Oversized Tee 03',
    category: 'oversized',
    price: null,
    colours: ['White'],
    sizes: ['S', 'M', 'L', 'XL'],
    image: '/images/street.webp',
    isNew: false,
    soldOut: true,
  },
  {
    id: 'graphic-tee-02',
    name: 'Graphic Tee 02',
    category: 'tees',
    price: null,
    colours: ['Washed Black'],
    sizes: ['S', 'M', 'L', 'XL'],
    image: '/images/crowd.webp',
    isNew: false,
    soldOut: false,
  },
  {
    id: 'hoodie-02',
    name: 'Hoodie 02',
    category: 'hoodies',
    price: null,
    colours: ['Black'],
    sizes: ['S', 'M', 'L', 'XL'],
    image: '/images/train.webp',
    isNew: false,
    soldOut: false,
  },
  {
    id: 'hoodie-03',
    name: 'Hoodie 03',
    category: 'hoodies',
    price: null,
    colours: ['Black'],
    sizes: ['S', 'M', 'L', 'XL'],
    image: '/images/model-hoodie.webp',
    isNew: false,
    soldOut: false,
  },
]

export function getProduct(id) {
  return PRODUCTS.find((product) => product.id === id)
}

export function formatPrice(price) {
  return price === null ? 'LKR [PRICE]' : `LKR ${price.toLocaleString('en-US')}`
}
