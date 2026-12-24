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
// cutout    true if the image has a transparent background
// details   fabric, GSM and print type
// looks     only for a product with the big "lineup" page: one entry per colour.
//           x and y are the pin positions on the photo, in %
// ==========================================================

export const CATEGORIES = [
  { id: 'oversized', label: 'Oversized tees' },
  { id: 'tees', label: 'Tees' },
  { id: 'hoodies', label: 'Hoodies' },
  { id: 'accessories', label: 'Accessories' },
]

// Shown on every product page
export const DELIVERY_INFO = '[DELIVERY AREAS, TIME AND CHARGES – from Kalindu]'

// Discount for ordering a full look, in %. 0 = no discount shown
export const BUNDLE_DISCOUNT = 0

// The heavyweight hoodie: colour, swatch, photo and the pants it is styled with
const HOODIE_LOOKS = [
  { key: 'black', colour: 'Jet Black', hex: '#1c1d22', pants: 'Grey Wash Denim' },
  { key: 'charcoal', colour: 'Charcoal', hex: '#5e5d62', pants: 'Light Wash Denim' },
  { key: 'cream', colour: 'Bone', hex: '#efe9da', pants: 'Olive Work Pants' },
  { key: 'forest', colour: 'Forest', hex: '#2f4a3a', pants: 'Grey Wash Denim' },
  { key: 'sage', colour: 'Sage', hex: '#4f8a76', pants: 'Brown Work Pants' },
  { key: 'sky', colour: 'Sky Blue', hex: '#a9c4dd', pants: 'Washed Black Denim' },
].map((look) => ({
  ...look,
  image: `/images/looks/look-${look.key}.webp`,
  pieces: [
    { name: 'Rebel Heavyweight Hoodie', sub: look.colour, x: 50, y: 22, main: true },
    { name: look.pants, sub: 'Wide leg', price: null, x: 44, y: 62 },
    { name: 'Court Sneakers', sub: 'Black', price: null, x: 36, y: 96 },
  ],
}))

// Newest first. DUMMY products: replace with Kalindu's real list and photos
export const PRODUCTS = [
  {
    id: 'rebel-heavyweight-hoodie',
    name: 'Rebel Heavyweight Hoodie',
    category: 'hoodies',
    price: null,
    colours: HOODIE_LOOKS.map((look) => look.colour),
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    image: '/images/looks/look-black.webp',
    cutout: true,
    isNew: true,
    soldOut: false,
    details: '',
    looks: HOODIE_LOOKS,
  },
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
    details: '',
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
    details: '',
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
    details: '',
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
    details: '',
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
    details: '',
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
    details: '',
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
    details: '',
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
    details: '',
  },
]

export function getProduct(id) {
  return PRODUCTS.find((product) => product.id === id)
}

export function getCategoryLabel(id) {
  return CATEGORIES.find((category) => category.id === id)?.label ?? ''
}

// Four other products, same category first
export function getRelated(product, count = 4) {
  const others = PRODUCTS.filter((p) => p.id !== product.id)
  const same = others.filter((p) => p.category === product.category)
  const rest = others.filter((p) => p.category !== product.category)
  return [...same, ...rest].slice(0, count)
}

export function formatPrice(price) {
  return price === null ? 'LKR [PRICE]' : `LKR ${price.toLocaleString('en-US')}`
}
