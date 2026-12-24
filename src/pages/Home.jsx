import Hero from '../sections/Hero'
import FlyThrough from '../sections/FlyThrough'
import Marquee from '../sections/Marquee'

// The Home page is made of sections, from top to bottom
export default function Home() {
  return (
    <>
      <Hero />
      <FlyThrough />
      <Marquee />
    </>
  )
}
