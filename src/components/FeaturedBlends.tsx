import { useEffect, useRef } from "react"
import { motion } from "framer-motion"
import { gsap } from "gsap"

interface BentoProduct {
  slug: string
  name: string
  price: number
  tags: string[]
  badge?: string
}

const bentoProducts: BentoProduct[] = [
  { slug: "yirgacheffe", name: "Ethiopia Yirgacheffe", price: 18, tags: ["Blueberry", "Jasmine", "Citrus"], badge: "Best Seller" },
  { slug: "colombia", name: "Colombia Huila", price: 20, tags: ["Caramel", "Hazelnut"] },
  { slug: "guatemala", name: "Guatemala Antigua", price: 19, tags: ["Dark Choc", "Smoky"] },
  { slug: "espresso", name: "House Espresso", price: 17, tags: ["Toffee", "Almond"], badge: "New Arrival" },
]

export default function FeaturedBlends() {
  const containerRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const container = containerRef.current
    if (!container) return

    const ctx = gsap.context(() => {
      const cards = container.querySelectorAll(".bento-card")
      cards.forEach((card) => {
        // Parallax on card image
        const img = card.querySelector(".bento-img")
        if (img) {
          gsap.fromTo(
            img,
            { y: -30 },
            {
              y: 30,
              ease: "none",
              scrollTrigger: {
                trigger: card,
                start: "top bottom",
                end: "bottom top",
                scrub: 1,
              },
            }
          )
        }

        // Flavor tags stagger reveal
        const tags = card.querySelectorAll(".flavor-tag")
        if (tags.length > 0) {
          gsap.fromTo(
            tags,
            { opacity: 0, y: 10 },
            {
              opacity: 1,
              y: 0,
              stagger: 0.08,
              duration: 0.6,
              ease: "power2.out",
              scrollTrigger: {
                trigger: card,
                start: "top 85%",
                toggleActions: "play none none none",
              },
            }
          )
        }
      })
    }, container)

    return () => ctx.revert()
  }, [])

  const handleScrollToShop = (e: React.MouseEvent) => {
    e.preventDefault()
    const shopSection = document.getElementById("shop")
    if (shopSection) {
      shopSection.scrollIntoView({ behavior: "smooth" })
    }
  }

  return (
    <section className="bg-bg py-24 md:py-36" ref={containerRef}>
      <div className="max-w-[1400px] mx-auto px-6 md:px-10 lg:px-20">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="flex items-end justify-between mb-14 select-none"
        >
          <div className="flex flex-col gap-2">
            <div className="flex items-center gap-3">
              <div className="w-8 h-px accent-gradient" />
              <span className="text-[10px] text-muted/60 uppercase tracking-[0.3em] font-semibold">
                This Season's Picks
              </span>
            </div>
            <h2 className="text-3xl md:text-5xl font-display text-text-primary mt-3">
              Featured{" "}
              <em className="font-display italic text-accent not-italic">
                blends
              </em>
            </h2>
            <p className="text-sm text-muted/50 max-w-sm mt-3">
              Four roasts worth waking up for. Carefully curated, seasonally
              rotated.
            </p>
          </div>

          <a
            href="#shop"
            onClick={handleScrollToShop}
            className="hidden md:inline-flex items-center rounded-full border border-white/[0.06] px-6 py-3 text-[11px] text-muted/60 hover:text-text-primary hover:border-white/15 transition-all duration-300 cursor-pointer select-none"
          >
            Shop all coffees &rarr;
          </a>
        </motion.div>

        {/* Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-4 md:gap-5 select-none">
          {bentoProducts.map((product, index) => {
            const isLarge = index === 0 || index === 3
            const colSpan = isLarge ? "md:col-span-7" : "md:col-span-5"
            const aspect = isLarge ? "aspect-[4/3]" : "aspect-[3/4]"

            return (
              <div
                key={product.slug}
                data-cursor="product"
                className={`bento-card relative overflow-hidden rounded-[28px] bg-surface border border-white/[0.04] group cursor-pointer w-full ${colSpan} ${aspect}`}
              >
                {/* Background Image with parallax */}
                <img
                  src={`/assets/bento/${product.slug}.jpg`}
                  alt={product.name}
                  className="bento-img absolute inset-0 w-full h-full object-cover group-hover:scale-[1.06] transition-transform duration-[1200ms] ease-out pointer-events-none"
                />

                {/* Halftone texture overlay */}
                <div className="absolute inset-0 opacity-[0.08] halftone-overlay pointer-events-none" />

                {/* Gradient overlay at bottom */}
                <div className="absolute inset-0 bg-gradient-to-t from-bg/90 via-bg/20 to-transparent opacity-60 group-hover:opacity-90 transition-opacity duration-500 pointer-events-none" />

                {/* Badge */}
                {product.badge && (
                  <div className="absolute top-5 right-5 z-10 text-[8px] uppercase tracking-[0.2em] font-bold text-accent bg-bg/80 backdrop-blur-lg border border-white/[0.06] rounded-full px-3.5 py-1.5 pointer-events-none">
                    {product.badge}
                  </div>
                )}

                {/* Flavor tags */}
                <div className="absolute top-5 left-5 z-10 flex flex-col gap-2 pointer-events-none">
                  {product.tags.map((tag) => (
                    <span
                      key={tag}
                      className="flavor-tag text-[8px] bg-bg/70 backdrop-blur-lg text-muted/70 px-2.5 py-1 rounded-full border border-white/[0.04] font-bold uppercase tracking-wider opacity-0"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                {/* Bottom info panel */}
                <div className="absolute bottom-0 inset-x-0 p-6 z-10 transform translate-y-2 group-hover:translate-y-0 transition-all duration-500">
                  <h3 className="text-lg md:text-xl font-display italic text-text-primary font-medium">
                    {product.name}
                  </h3>
                  <p className="text-[13px] text-muted/70 mt-1">
                    From ${product.price}
                  </p>

                  {/* Explore link */}
                  <span className="absolute right-6 bottom-6 text-[11px] text-accent font-semibold opacity-0 group-hover:opacity-100 transition-all duration-300 delay-100">
                    Explore &rarr;
                  </span>
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
