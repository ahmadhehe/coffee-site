import { useEffect, useRef } from "react"
import { gsap } from "gsap"

export interface Product {
  slug: string
  name: string
  roast: string
  price: number
  tags: string[]
}

interface ProductStripProps {
  onAddToCart: (item: { slug: string; name: string; roast: string; price: number; image: string }) => void
}

const products: Product[] = [
  { slug: "ethiopia", name: "Ethiopia Yirgacheffe", roast: "Light Roast", price: 18, tags: ["Blueberry", "Jasmine", "Citrus"] },
  { slug: "colombia", name: "Colombia Huila", roast: "Medium Roast", price: 20, tags: ["Caramel", "Hazelnut", "Stone Fruit"] },
  { slug: "guatemala", name: "Guatemala Antigua", roast: "Dark Roast", price: 19, tags: ["Dark Choc", "Smoky", "Cedar"] },
  { slug: "kenya", name: "Kenya AA", roast: "Medium-Light", price: 22, tags: ["Blackcurrant", "Grapefruit", "Brown Sugar"] },
  { slug: "espresso", name: "House Espresso", roast: "Medium-Dark", price: 17, tags: ["Toffee", "Almond", "Dark Cherry"] },
  { slug: "sumatra", name: "Sumatra Mandheling", roast: "Dark Roast", price: 20, tags: ["Earthy", "Cedar", "Dark Choc"] },
]

export default function ProductStrip({ onAddToCart }: ProductStripProps) {
  const sectionRef = useRef<HTMLElement>(null)
  const railRef = useRef<HTMLDivElement>(null)
  const progressRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const section = sectionRef.current
    const rail = railRef.current
    const progress = progressRef.current
    if (!section || !rail) return

    const ctx = gsap.context(() => {
      // Calculate scrollable width
      const getScrollAmount = () => {
        return -(rail.scrollWidth - window.innerWidth)
      }

      // Horizontal translation tween pinned to vertical page scroll
      gsap.to(rail, {
        x: () => getScrollAmount(),
        ease: "none",
        scrollTrigger: {
          trigger: section,
          start: "top top",
          end: () => `+=${rail.scrollWidth - window.innerWidth}`,
          pin: true,
          scrub: 1,
          invalidateOnRefresh: true,
        },
      })


      // Progress bar scale animate
      if (progress) {
        gsap.fromTo(
          progress,
          { scaleX: 0 },
          {
            scaleX: 1,
            ease: "none",
            scrollTrigger: {
              trigger: section,
              start: "top top",
              end: () => `+=${rail.scrollWidth - window.innerWidth}`,
              scrub: 1,
              invalidateOnRefresh: true,
            },
          }
        )
      }

      // Product cards entrance stagger
      gsap.fromTo(
        ".product-card",
        { opacity: 0, y: 40 },
        {
          opacity: 1,
          y: 0,
          stagger: 0.1,
          duration: 0.8,
          ease: "power3.out",
          scrollTrigger: {
            trigger: section,
            start: "top 80%",
            once: true,
          },
        }
      )
    }, sectionRef)

    return () => ctx.revert()
  }, [])

  return (
    <section
      id="shop"
      ref={sectionRef}
      className="bg-bg h-screen flex flex-col justify-between py-12 md:py-16 overflow-hidden select-none relative"
    >
      {/* Section header */}
      <div className="max-w-[1400px] mx-auto w-full px-6 md:px-10 lg:px-20 flex-shrink-0 mt-4">
        <div className="flex items-center gap-3 mb-2">
          <div className="w-8 h-px accent-gradient" />
          <span className="text-[10px] text-muted/60 uppercase tracking-[0.3em] font-semibold">
            The Lineup
          </span>
        </div>
        <h2 className="text-2xl md:text-3xl font-display text-text-primary mt-2">
          Select your{" "}
          <em className="font-display italic text-accent not-italic">roast</em>
        </h2>
      </div>

      {/* Horizontal Rail Container */}
      <div className="flex-1 flex items-center w-full overflow-hidden">
        <div
          ref={railRef}
          className="flex flex-row flex-nowrap gap-8 pl-6 md:pl-10 lg:pl-20 pr-[35vw] py-4"
        >
          {products.map((product) => {
            const imagePath = `/assets/bags/${product.slug}.jpg`
            return (
              <div
                key={product.slug}
                data-cursor="product"
                className="product-card w-[340px] md:w-[420px] flex-shrink-0 relative group opacity-0"
              >
                {/* Gradient border ring on hover */}
                <div className="absolute inset-[-1.5px] accent-gradient rounded-[32px] opacity-0 group-hover:opacity-100 transition-opacity duration-500 blur-[0.5px]" />

                {/* Inner card */}
                <div className="relative z-10 bg-surface rounded-[32px] p-6 md:p-8 border border-white/[0.04] group-hover:border-transparent transition-all duration-500 flex flex-col h-full shadow-[0_10px_30px_rgba(0,0,0,0.2)]">
                  {/* Image area */}
                  <div className="w-full aspect-[4/5] rounded-2xl overflow-hidden bg-bg/50 mb-6 relative flex items-center justify-center border border-white/[0.02]">
                    <img
                      src={imagePath}
                      alt={product.name}
                      className="w-[80%] h-[80%] object-contain group-hover:scale-[1.08] transition-transform duration-700 pointer-events-none"
                    />

                    {/* Add to Cart overlay */}
                    <button
                      onClick={(e) => {
                        e.stopPropagation()
                        onAddToCart({
                          slug: product.slug,
                          name: product.name,
                          roast: product.roast,
                          price: product.price,
                          image: imagePath,
                        })
                      }}
                      className="absolute bottom-0 inset-x-0 py-4 accent-gradient text-white text-[11px] font-bold uppercase tracking-[0.25em] text-center opacity-0 translate-y-2 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-400 cursor-pointer z-20"
                    >
                      Add to Cart
                    </button>
                  </div>

                  {/* Name */}
                  <h3 className="text-[18px] md:text-[20px] font-display italic font-semibold text-text-primary tracking-tight leading-snug">
                    {product.name}
                  </h3>

                  {/* Roast */}
                  <p className="text-[12px] text-muted/60 mt-1.5 font-medium tracking-wide">
                    {product.roast}
                  </p>

                  {/* Bottom row */}
                  <div className="flex justify-between items-center mt-6 pt-5 border-t border-white/[0.04]">
                    <span className="text-[17px] md:text-[19px] font-bold text-accent">
                      ${product.price}
                    </span>
                    <div className="flex gap-1.5 flex-wrap">
                      {product.tags.map((tag) => (
                        <span
                          key={tag}
                          className="text-[9px] uppercase tracking-wider bg-white/[0.04] text-muted/50 px-2.5 py-1 rounded-full font-semibold border border-white/[0.02]"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            )
          })}
        </div>
      </div>

      {/* Scroll Progress Tracker Bar */}
      <div className="w-full flex flex-col items-center justify-center gap-2 pb-6 flex-shrink-0">
        <span className="text-[8px] uppercase tracking-[0.3em] text-muted/30 font-semibold">
          EXPLORE THE LINEUP
        </span>
        <div className="h-[2px] w-48 bg-white/[0.08] relative rounded-full overflow-hidden">
          <div
            ref={progressRef}
            className="h-full bg-accent absolute left-0 top-0 w-full transform-gpu origin-left"
            style={{ transform: "scaleX(0)" }}
          />
        </div>
      </div>
    </section>
  )
}
