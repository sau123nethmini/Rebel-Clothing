// ==========================================================
// REBEL CLOTHING – "Shop the look" on the Home page
//
// image   photo in public/images
// ratio   photo width / height, so the pins stay in the right place
// pieces  x and y are the pin positions on the photo, in %
//         price: number only, e.g. 3500. null = not set yet
// DUMMY looks: replace with Kalindu's own photos and pieces
// ==========================================================
export const LOOKS = [
  {
    name: 'AFTER HOURS', image: '/images/hero.webp', ratio: 720 / 1280,
    pieces: [
      { name: 'Signal Graphic Hoodie', colour: 'Black', price: null, x: 52, y: 46, isNew: true },
      { name: 'Wide-Leg Pants', colour: 'Black', price: null, x: 46, y: 90 },
    ],
  },
  {
    name: 'NIGHT SHIFT', image: '/images/model-hoodie.webp', ratio: 736 / 981,
    pieces: [
      { name: 'Arc Print Hoodie', colour: 'Black / White', price: null, x: 56, y: 36, isNew: true },
      { name: 'Baggy Denim', colour: 'Washed Black', price: null, x: 46, y: 82 },
    ],
  },
  {
    name: 'STILL', image: '/images/stool.webp', ratio: 736 / 1104,
    pieces: [
      { name: 'Blueprint Oversized Tee', colour: 'Black', price: null, x: 50, y: 52, isNew: true },
      { name: 'Cargo Pants', colour: 'Sand', price: null, x: 33, y: 63 },
      { name: 'High-Top Sneakers', colour: 'Black', price: null, x: 42, y: 76 },
    ],
  },
  {
    name: 'CONCRETE', image: '/images/street.webp', ratio: 736 / 920,
    pieces: [
      { name: 'Essential Logo Tee', colour: 'White', price: null, x: 54, y: 58 },
      { name: 'Relaxed Trousers', colour: 'Black', price: null, x: 56, y: 92 },
    ],
  },
  {
    name: 'STANDARD', image: '/images/manifesto.webp', ratio: 736 / 920,
    pieces: [
      { name: 'Slogan Hoodie', colour: 'Black', price: null, x: 52, y: 30, isNew: true },
      { name: 'Baggy Denim', colour: 'Stone Black', price: null, x: 40, y: 66 },
      { name: 'Low-Top Sneakers', colour: 'Black / White', price: null, x: 66, y: 92 },
      { name: 'Washed Cap', colour: 'Black', price: null, x: 61, y: 6 },
    ],
  },
]
