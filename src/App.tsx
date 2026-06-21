import { useState, useEffect } from 'react'
import { AnimatePresence } from 'framer-motion'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import LoadingScreen from './components/LoadingScreen'
import CustomCursor from './components/CustomCursor'
import CartDrawer from './components/CartDrawer'
import type { CartItem } from './components/CartDrawer'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import ProductStrip from './components/ProductStrip'
import FeaturedBlends from './components/FeaturedBlends'
import SeedToCup from './components/SeedToCup'
import OriginStories from './components/OriginStories'
import Stats from './components/Stats'
import Footer from './components/Footer'

function App() {
  const [isLoading, setIsLoading] = useState(true)
  const [cartOpen, setCartOpen] = useState(false)
  const [cartItems, setCartItems] = useState<CartItem[]>([])

  // Refresh ScrollTrigger calculations after loading completes and DOM stabilizes
  useEffect(() => {
    if (!isLoading) {
      const timer = setTimeout(() => {
        ScrollTrigger.refresh()
      }, 600) // matches the loading screen exit transition duration
      return () => clearTimeout(timer)
    }
  }, [isLoading])

  const handleAddToCart = (item: Omit<CartItem, 'cartId'>) => {
    const newItem: CartItem = { ...item, cartId: crypto.randomUUID() }
    setCartItems(prev => [...prev, newItem])
    setCartOpen(true)
  }

  const handleRemoveItem = (cartId: string) => {
    setCartItems(prev => prev.filter(item => item.cartId !== cartId))
  }

  return (
    <>
      <AnimatePresence mode='wait'>
        {isLoading && <LoadingScreen onComplete={() => setIsLoading(false)} />}
      </AnimatePresence>
      <CustomCursor />
      <CartDrawer open={cartOpen} onClose={() => setCartOpen(false)} items={cartItems} onRemoveItem={handleRemoveItem} />
      <Navbar cartCount={cartItems.length} onCartClick={() => setCartOpen(true)} />
      <main>
        <Hero isLoading={isLoading} />
        <ProductStrip onAddToCart={handleAddToCart} />
        <FeaturedBlends />
        <SeedToCup />
        <OriginStories />
        <Stats />
      </main>
      <Footer />
    </>
  )
}

export default App
