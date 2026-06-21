import { useEffect, useState, useRef } from "react"
import { gsap } from "gsap"
import { AnimatePresence, motion } from "framer-motion"
import Hls from "hls.js"

interface HeroProps {
  isLoading: boolean
}

const words = ["Perfect", "Warming", "Ritual", "Crafted"]

export default function Hero({ isLoading }: HeroProps) {
  const videoRef = useRef<HTMLVideoElement>(null)
  const sectionRef = useRef<HTMLDivElement>(null)
  const [wordIndex, setWordIndex] = useState(0)

  // Cycle descriptor words
  useEffect(() => {
    if (isLoading) return
    const interval = setInterval(() => {
      setWordIndex((prev) => (prev + 1) % words.length)
    }, 2500)
    return () => clearInterval(interval)
  }, [isLoading])

  // Setup background video
  useEffect(() => {
    const video = videoRef.current
    if (!video) return

    if (Hls.isSupported()) {
      // HLS setup placeholder if needed in production
      // const hls = new Hls();
      // hls.loadSource('url');
      // hls.attachMedia(video);
    }

    // Set direct MP4 source
    video.src = "/assets/video/hero.mp4"
  }, [])

  // GSAP Entrance Animations
  useEffect(() => {
    if (isLoading) return

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: "power4.out" } })
      tl.fromTo(
        ".hero-title span",
        { clipPath: "inset(100% 0% 0% 0%)", y: 80, opacity: 0 },
        { clipPath: "inset(0% 0% 0% 0%)", y: 0, opacity: 1, duration: 1.4, stagger: 0.12 }
      )
        .fromTo(
          ".hero-eyebrow",
          { opacity: 0, y: 20 },
          { opacity: 1, y: 0, duration: 0.8 },
          "-=0.8"
        )
        .fromTo(
          ".hero-descriptor",
          { opacity: 0, y: 20, filter: "blur(8px)" },
          { opacity: 1, y: 0, filter: "blur(0px)", duration: 1 },
          "-=0.5"
        )
        .fromTo(
          ".hero-body",
          { opacity: 0, y: 20 },
          { opacity: 1, y: 0, duration: 0.8 },
          "-=0.6"
        )
        .fromTo(
          ".hero-cta",
          { opacity: 0, y: 20 },
          { opacity: 1, y: 0, duration: 0.8 },
          "-=0.5"
        )
        .fromTo(
          ".hero-trust",
          { opacity: 0 },
          { opacity: 1, duration: 1 },
          "-=0.3"
        )
    }, sectionRef)

    return () => ctx.revert()
  }, [isLoading])

  // Parallax scroll effect
  useEffect(() => {
    if (isLoading) return

    const ctx = gsap.context(() => {
      gsap.to(".hero-content", {
        y: -100,
        opacity: 0.3,
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top top",
          end: "bottom top",
          scrub: 1,
        },
      })
    }, sectionRef)

    return () => ctx.revert()
  }, [isLoading])

  const handleScrollToShop = (e: React.MouseEvent) => {
    e.preventDefault()
    const shopSection = document.getElementById("shop")
    if (shopSection) {
      shopSection.scrollIntoView({ behavior: "smooth" })
    }
  }

  const handleScrollToOrigins = (e: React.MouseEvent) => {
    e.preventDefault()
    const originsSection = document.getElementById("origins")
    if (originsSection) {
      originsSection.scrollIntoView({ behavior: "smooth" })
    }
  }

  return (
    <section
      id="home"
      ref={sectionRef}
      className="min-h-[110vh] relative overflow-hidden flex items-center justify-center select-none"
    >
      {/* Background Video */}
      <video
        ref={videoRef}
        autoPlay
        muted
        loop
        playsInline
        className="absolute inset-0 w-full h-full object-cover opacity-50 pointer-events-none"
      />

      {/* Overlay Layer 1: Gradient top-to-bottom */}
      <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-transparent to-bg pointer-events-none" />

      {/* Overlay Layer 2: Strong bottom fade */}
      <div className="absolute bottom-0 left-0 right-0 h-[40%] bg-gradient-to-t from-bg via-bg/80 to-transparent pointer-events-none" />

      {/* Overlay Layer 3: Radial vignette */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse at center, transparent 40%, rgba(15,11,9,0.6) 100%)",
        }}
      />

      {/* Hero Content */}
      <div className="hero-content relative z-10 text-center px-6 max-w-5xl mx-auto flex flex-col items-center">
        {/* Eyebrow */}
        <p className="hero-eyebrow text-[10px] md:text-[11px] uppercase tracking-[0.4em] text-muted/60 font-medium mb-6 opacity-0">
          SINGLE ORIGIN · SMALL BATCH · EST. 2019
        </p>

        {/* Brand Name */}
        <div className="hero-title text-center mb-8">
          <span className="block text-[clamp(4rem,12vw,11rem)] font-display italic leading-[0.85] tracking-[-0.02em] text-text-primary">
            Velour
          </span>
          <span className="block text-[clamp(4rem,12vw,11rem)] font-display italic leading-[0.85] tracking-[-0.02em] text-text-primary">
            Coffee
          </span>
        </div>

        {/* Descriptor line with cycling word */}
        <div className="hero-descriptor text-base md:text-lg text-text-primary/80 mb-8 flex items-center justify-center h-8 opacity-0">
          <span>A&nbsp;</span>
          <AnimatePresence mode="wait">
            <motion.span
              key={wordIndex}
              initial={{ y: 8, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: -8, opacity: 0 }}
              transition={{ duration: 0.4, ease: "easeOut" }}
              className="font-display italic text-text-primary font-medium inline-block"
            >
              {words[wordIndex]}
            </motion.span>
          </AnimatePresence>
          <span>&nbsp;cup, made for you.</span>
        </div>

        {/* Body text */}
        <p className="hero-body text-[14px] md:text-base text-text-primary/70 max-w-[480px] mx-auto leading-[1.8] mb-12 opacity-0">
          Ethically sourced, carefully roasted. Coffee that connects field to cup
          — with intention in every step.
        </p>

        {/* CTA buttons */}
        <div className="hero-cta flex gap-4 justify-center mb-16 opacity-0">
          {/* Shop Beans */}
          <div className="relative group">
            <div className="absolute inset-[-2px] accent-gradient rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            <a
              href="#shop"
              onClick={handleScrollToShop}
              data-cursor="cart"
              className="relative z-10 block rounded-full text-[12px] md:text-[13px] px-8 py-4 bg-text-primary text-bg font-semibold tracking-wide hover:scale-[1.03] active:scale-[0.98] transition-all duration-300"
            >
              Shop Beans &rarr;
            </a>
          </div>

          {/* Our Story */}
          <a
            href="#origins"
            onClick={handleScrollToOrigins}
            className="rounded-full text-[12px] md:text-[13px] px-8 py-4 border border-white/10 bg-white/[0.03] text-text-primary/80 font-medium hover:bg-white/[0.06] hover:border-white/15 transition-all duration-300"
          >
            Our Story
          </a>
        </div>

        {/* Trust signals */}
        <div className="hero-trust flex gap-6 md:gap-10 justify-center items-center opacity-0">
          <span className="text-[9px] uppercase tracking-[0.25em] text-muted/40 font-semibold">
            Free Shipping $50+
          </span>
          <span className="w-1 h-1 rounded-full bg-muted/20" />
          <span className="text-[9px] uppercase tracking-[0.25em] text-muted/40 font-semibold">
            Roasted Weekly
          </span>
          <span className="w-1 h-1 rounded-full bg-muted/20" />
          <span className="text-[9px] uppercase tracking-[0.25em] text-muted/40 font-semibold">
            100% Arabica
          </span>
        </div>
      </div>

      {/* Scroll Down Indicator */}
      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 z-10 pointer-events-none">
        <span className="text-[8px] uppercase tracking-[0.35em] text-muted/30 font-semibold">
          SCROLL
        </span>
        <div className="w-px h-12 bg-white/[0.06] relative overflow-hidden">
          <div className="absolute top-0 inset-x-0 h-1/2 accent-gradient animate-scroll-down w-full" />
        </div>
      </div>
    </section>
  )
}
