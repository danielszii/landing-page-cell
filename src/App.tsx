import Hero from './components/Hero'
import Bento from './components/Bento'
import Offer from './components/Offer'
import Showcase from './components/Showcase'
import Footer from './components/Footer'
import FloatingWhats from './components/FloatingWhats'

export default function App() {
  return (
    <div className="relative overflow-x-clip bg-ink text-white">
      <Hero />
      <Bento />
      <Offer />
      <Showcase />
      <Footer />
      <FloatingWhats />
    </div>
  )
}
