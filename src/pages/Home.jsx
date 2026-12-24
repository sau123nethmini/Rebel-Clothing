import Hero from '../sections/Hero'
import FlyThrough from '../sections/FlyThrough'
import Marquee from '../sections/Marquee'
import Drop from '../sections/Drop'
import Featured from '../sections/Featured'
import ShopTheLook from '../sections/ShopTheLook'
import MadeStory from '../sections/MadeStory'
import Lookbook from '../sections/Lookbook'
import Stories from '../sections/Stories'
import Manifesto from '../sections/Manifesto'
import OrderCta from '../sections/OrderCta'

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
      <Stories />
      <Manifesto />
      <OrderCta />
    </>
  )
}
