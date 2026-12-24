import Hero from '../sections/Hero'
import FlyThrough from '../sections/FlyThrough'
import Marquee from '../sections/Marquee'
import Drop from '../sections/Drop'
import Featured from '../sections/Featured'
import ShopTheLook from '../sections/ShopTheLook'
import MadeStory from '../sections/MadeStory'
import Lookbook from '../sections/Lookbook'

// The Home page is made of sections, from top to bottom
export default function Home() {
  return (
    <>
      <Hero />
      <FlyThrough />
      <Marquee />
      <Drop />
      <Featured />
      <ShopTheLook />
      <MadeStory />
      <Lookbook />
    </>
  )
}
