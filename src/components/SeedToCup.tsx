import { useEffect, useRef, useState } from "react"
import { gsap } from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"

const panels = [
  {
    step: "01",
    tagline: "01 / SOURCING",
    title: "Nurtured at 2,000m Elevation",
    img: "/assets/process/grown.jpg",
    body: "Hand-picked at dawn in the high-altitude misty hills of Ethiopia's Yirgacheffe region. Only the ripest red cherries are selected, ensuring unmatched sweetness and floral complexity.",
    side: "left" as const,
    watermark: "GROW",
    details: [
      { label: "Origin", value: "Ethiopia Yirgacheffe" },
      { label: "Altitude", value: "1,900m – 2,200m" },
      { label: "Harvest", value: "October – January" },
      { label: "Selection", value: "100% Hand-Picked" },
    ],
  },
  {
    step: "02",
    tagline: "02 / FLAVOR REFINEMENT",
    title: "Washed & Natural Terroir",
    img: "/assets/process/processed.jpg",
    body: "Terroir is refined through water and sun. We process beans meticulously per origin to express their delicate stone fruit and jasmine notes, dried on raised beds.",
    side: "right" as const,
    watermark: "PROCESS",
    details: [
      { label: "Processing", value: "Washed & Natural" },
      { label: "Drying Beds", value: "Raised African Beds" },
      { label: "Fermentation", value: "36-Hour Double Wash" },
      { label: "Terroir Profile", value: "Jasmine & Stone Fruit" },
    ],
  },
  {
    step: "03",
    tagline: "03 / THE ROASTER",
    title: "Micro-Batch Roast Profile",
    img: "/assets/process/roasted.jpg",
    body: "Roasted in small batches to unlock each origin's full character. Time-temperature curves are monitored second-by-second to balance caramel body with sparkling acidity.",
    side: "left" as const,
    watermark: "ROAST",
    details: [
      { label: "Roast Batch", value: "Micro-Batch (15kg)" },
      { label: "Drum Speed", value: "52 RPM Double-Walled" },
      { label: "Target Temp", value: "204°C / 399°F" },
      { label: "Dev Ratio", value: "16.8% Light-Medium" },
    ],
  },
  {
    step: "04",
    tagline: "04 / THE RITUAL",
    title: "Freshly Shipped to Your Cup",
    img: "/assets/process/yours.jpg",
    body: "Shipped within 24 hours of roasting. Whole bean or ground — a premium cup crafted to connect high-altitude fields directly to your daily morning coffee ritual.",
    side: "right" as const,
    watermark: "BREW",
    details: [
      { label: "Shipping", value: "Within 24 Hours" },
      { label: "Packaging", value: "Degassing Valve Bag" },
      { label: "Recommended", value: "V60 / Kalita Wave" },
      { label: "Ratio", value: "1:16 Golden Cup" },
    ],
  },
]

const bagImages = [
  "/assets/bags/ethiopia.jpg",
  "/assets/bags/colombia.jpg",
  "/assets/bags/espresso.jpg",
  "/assets/bags/sumatra.jpg",
]

export default function SeedToCup() {
  const sectionRef = useRef<HTMLDivElement>(null)
  const containerRef = useRef<HTMLDivElement>(null)
  const imageRef = useRef<HTMLDivElement>(null)
  const glowRef = useRef<HTMLDivElement>(null)
  
  // Track active bag index for cross-fade transitions
  const [activeBagIdx, setActiveBagIdx] = useState(0)

  // Scroll to slide function when clicking vertical dots
  const handleScrollToSlide = (idx: number) => {
    const section = sectionRef.current
    if (!section) return
    const sectionTop = section.offsetTop
    const slideHeight = window.innerHeight
    const targetScroll = sectionTop + idx * slideHeight

    window.scrollTo({
      top: targetScroll,
      behavior: "smooth",
    })
  }

  useEffect(() => {
    const section = sectionRef.current
    const container = containerRef.current
    const image = imageRef.current
    const glow = glowRef.current

    if (!section || !container || !image) return

    const ctx = gsap.context(() => {
      // Pin entire container screen for the duration of 400vh
      ScrollTrigger.create({
        trigger: section,
        start: "top top",
        end: "bottom bottom",
        pin: container,
        pinSpacing: false,
      })

      // master timeline for slides, centerpiece morphs and dots
      const bagTimeline = gsap.timeline({
        scrollTrigger: {
          trigger: section,
          start: "top top",
          end: "bottom bottom",
          scrub: 0.5,
          invalidateOnRefresh: true,
          onUpdate: (self) => {
            const p = self.progress
            let idx = 0
            if (p >= 0.833) {
              idx = 3 // Sumatra bag
            } else if (p >= 0.5) {
              idx = 2 // Espresso bag
            } else if (p >= 0.166) {
              idx = 1 // Colombia bag
            }
            setActiveBagIdx(idx)
          }
        },
      })

      const slides = container.querySelectorAll(".slide-container")
      const slideImages = container.querySelectorAll(".slide-img-wrapper")
      const slideTexts = container.querySelectorAll(".slide-text-wrapper")
      const dots = container.querySelectorAll(".panel-dot")
      const rings = container.querySelectorAll(".panel-dot-ring")
      const labels = container.querySelectorAll(".panel-dot-label")

      // Initial States
      slides.forEach((slide, idx) => {
        if (idx === 0) {
          gsap.set(slide, { autoAlpha: 1, y: 0 })
          const img = slideImages[0]?.querySelector("img")
          if (img) gsap.set(img, { scale: 1 })
          const textEl = slideTexts[0]
          if (textEl) gsap.set(textEl, { yPercent: 0, opacity: 1 })
        } else {
          gsap.set(slide, { autoAlpha: 0, y: 80 })
          const img = slideImages[idx]?.querySelector("img")
          if (img) gsap.set(img, { scale: 1.25 })
          const textEl = slideTexts[idx]
          if (textEl) gsap.set(textEl, { yPercent: 60, opacity: 0 })
        }
      })

      // Bag initial state
      gsap.set(image, {
        rotate: -5,
        scale: 0.95,
        x: 0,
      })
      if (glow) gsap.set(glow, { opacity: 0.05, scale: 1 })

      // Dot initial state
      if (dots[0]) gsap.set(dots[0], { backgroundColor: "#C8873A", scale: 1.3 })
      if (rings[0]) gsap.set(rings[0], { opacity: 1 })
      if (labels[0]) gsap.set(labels[0], { color: "#C8873A" })

      // ──────────────────────────────────────────
      // Transition 0 -> 1 (virtual time 0.25 to 0.75)
      // ──────────────────────────────────────────
      bagTimeline.to(slides[0], { autoAlpha: 0, y: -80, ease: "power2.inOut", duration: 0.5 }, 0.25)
      bagTimeline.to(slideTexts[0], { yPercent: -40, opacity: 0, ease: "power2.inOut", duration: 0.4 }, 0.25)

      bagTimeline.to(slides[1], { autoAlpha: 1, y: 0, ease: "power2.inOut", duration: 0.5 }, 0.25)
      const img1 = slideImages[1]?.querySelector("img")
      if (img1) bagTimeline.to(img1, { scale: 1, ease: "power2.out", duration: 0.6 }, 0.25)
      bagTimeline.fromTo(
        slideTexts[1],
        { yPercent: 60, opacity: 0 },
        { yPercent: 0, opacity: 1, ease: "power2.out", duration: 0.5 },
        0.3
      )

      // Bag morph 0 -> 1 (snaps centered in column channel)
      bagTimeline.to(image, {
        rotate: 6,
        scale: 1.05,
        x: 0,
        ease: "power2.inOut",
        duration: 0.5,
      }, 0.25)

      // Dot morph 0 -> 1
      bagTimeline.to(dots[0], { backgroundColor: "rgba(255,255,255,0.15)", scale: 1, duration: 0.4 }, 0.25)
      bagTimeline.to(rings[0], { opacity: 0, duration: 0.4 }, 0.25)
      bagTimeline.to(labels[0], { color: "rgba(247,245,243,0.3)", duration: 0.4 }, 0.25)
      bagTimeline.to(dots[1], { backgroundColor: "#C8873A", scale: 1.3, duration: 0.4 }, 0.25)
      bagTimeline.to(rings[1], { opacity: 1, duration: 0.4 }, 0.25)
      bagTimeline.to(labels[1], { color: "#C8873A", duration: 0.4 }, 0.25)

      // ──────────────────────────────────────────
      // Transition 1 -> 2 (virtual time 1.25 to 1.75)
      // ──────────────────────────────────────────
      bagTimeline.to(slides[1], { autoAlpha: 0, y: -80, ease: "power2.inOut", duration: 0.5 }, 1.25)
      bagTimeline.to(slideTexts[1], { yPercent: -40, opacity: 0, ease: "power2.inOut", duration: 0.4 }, 1.25)

      bagTimeline.to(slides[2], { autoAlpha: 1, y: 0, ease: "power2.inOut", duration: 0.5 }, 1.25)
      const img2 = slideImages[2]?.querySelector("img")
      if (img2) bagTimeline.to(img2, { scale: 1, ease: "power2.out", duration: 0.6 }, 1.25)
      bagTimeline.fromTo(
        slideTexts[2],
        { yPercent: 60, opacity: 0 },
        { yPercent: 0, opacity: 1, ease: "power2.out", duration: 0.5 },
        1.3
      )

      // Bag morph 1 -> 2
      bagTimeline.to(image, {
        rotate: -4,
        scale: 1.15,
        x: 0,
        ease: "power2.inOut",
        duration: 0.5,
      }, 1.25)
      if (glow) {
        bagTimeline.to(glow, {
          opacity: 0.15,
          scale: 1.4,
          ease: "power2.inOut",
          duration: 0.5,
        }, 1.25)
      }

      // Dot morph 1 -> 2
      bagTimeline.to(dots[1], { backgroundColor: "rgba(255,255,255,0.15)", scale: 1, duration: 0.4 }, 1.25)
      bagTimeline.to(rings[1], { opacity: 0, duration: 0.4 }, 1.25)
      bagTimeline.to(labels[1], { color: "rgba(247,245,243,0.3)", duration: 0.4 }, 1.25)
      bagTimeline.to(dots[2], { backgroundColor: "#C8873A", scale: 1.3, duration: 0.4 }, 1.25)
      bagTimeline.to(rings[2], { opacity: 1, duration: 0.4 }, 1.25)
      bagTimeline.to(labels[2], { color: "#C8873A", duration: 0.4 }, 1.25)

      // ──────────────────────────────────────────
      // Transition 2 -> 3 (virtual time 2.25 to 2.75)
      // ──────────────────────────────────────────
      bagTimeline.to(slides[2], { autoAlpha: 0, y: -80, ease: "power2.inOut", duration: 0.5 }, 2.25)
      bagTimeline.to(slideTexts[2], { yPercent: -40, opacity: 0, ease: "power2.inOut", duration: 0.4 }, 2.25)

      bagTimeline.to(slides[3], { autoAlpha: 1, y: 0, ease: "power2.inOut", duration: 0.5 }, 2.25)
      const img3 = slideImages[3]?.querySelector("img")
      if (img3) bagTimeline.to(img3, { scale: 1, ease: "power2.out", duration: 0.6 }, 2.25)
      bagTimeline.fromTo(
        slideTexts[3],
        { yPercent: 60, opacity: 0 },
        { yPercent: 0, opacity: 1, ease: "power2.out", duration: 0.5 },
        2.3
      )

      // Bag morph 2 -> 3
      bagTimeline.to(image, {
        rotate: 5,
        scale: 1.0,
        x: 0,
        ease: "power2.inOut",
        duration: 0.5,
      }, 2.25)
      if (glow) {
        bagTimeline.to(glow, {
          opacity: 0.05,
          scale: 1.0,
          ease: "power2.inOut",
          duration: 0.5,
        }, 2.25)
      }

      // Dot morph 2 -> 3
      bagTimeline.to(dots[2], { backgroundColor: "rgba(255,255,255,0.15)", scale: 1, duration: 0.4 }, 2.25)
      bagTimeline.to(rings[2], { opacity: 0, duration: 0.4 }, 2.25)
      bagTimeline.to(labels[2], { color: "rgba(247,245,243,0.3)", duration: 0.4 }, 2.25)
      bagTimeline.to(dots[3], { backgroundColor: "#C8873A", scale: 1.3, duration: 0.4 }, 2.25)
      bagTimeline.to(rings[3], { opacity: 1, duration: 0.4 }, 2.25)
      bagTimeline.to(labels[3], { color: "#C8873A", duration: 0.4 }, 2.25)
    }, container)

    return () => ctx.revert()
  }, [])

  return (
    <section
      ref={sectionRef}
      id="seed-to-cup"
      className="h-[400vh] relative bg-bg select-none"
    >
      {/* Pinned Screen Container */}
      <div
        ref={containerRef}
        className="h-screen w-full absolute top-0 left-0 overflow-hidden flex items-center justify-center"
      >
        {/* Subtle decorative architectural grid lines */}
        <div className="absolute inset-x-12 lg:inset-x-24 top-0 bottom-0 pointer-events-none z-0 flex justify-between">
          <div className="w-px h-full bg-white/[0.02]" />
          <div className="w-px h-full bg-white/[0.02] hidden md:block" />
          <div className="w-px h-full bg-white/[0.02] hidden md:block" />
          <div className="w-px h-full bg-white/[0.02]" />
        </div>

        {/* Ambient Warm Glow behind the centerpiece */}
        <div
          ref={glowRef}
          className="absolute w-[600px] h-[600px] bg-accent/[0.05] rounded-full blur-[120px] pointer-events-none transform-gpu z-10"
        />

        {/* Global Centerpiece: Framed Product Portrait Card */}
        {/* opacity is lower on mobile to prioritize card text legibility */}
        <div className="absolute z-20 pointer-events-none flex items-center justify-center w-full h-full">
          <div
            ref={imageRef}
            className="w-40 h-56 md:w-52 md:h-72 lg:w-60 lg:h-[350px] relative flex items-center justify-center animate-float opacity-15 md:opacity-100 transition-all duration-500 transform-gpu rounded-[32px] overflow-hidden border border-white/[0.06] bg-surface shadow-[0_25px_60px_rgba(0,0,0,0.75)]"
          >
            {/* Soft inner shadow/vignette overlay to blend images */}
            <div className="absolute inset-0 bg-gradient-to-b from-black/20 via-transparent to-black/60 z-20 pointer-events-none" />

            {/* Corner Tech Brackets */}
            <div className="absolute top-4 left-4 w-2 h-2 border-t border-l border-white/20 z-20 pointer-events-none" />
            <div className="absolute top-4 right-4 w-2 h-2 border-t border-r border-white/20 z-20 pointer-events-none" />
            <div className="absolute bottom-4 left-4 w-2 h-2 border-b border-l border-white/20 z-20 pointer-events-none" />
            <div className="absolute bottom-4 right-4 w-2 h-2 border-b border-r border-white/20 z-20 pointer-events-none" />

            {bagImages.map((src, idx) => (
              <img
                key={src}
                src={src}
                alt="Coffee Bag Product"
                className="absolute inset-0 w-full h-full object-cover z-10"
                style={{
                  opacity: activeBagIdx === idx ? 1 : 0,
                  transition: "opacity 600ms cubic-bezier(0.25, 1, 0.5, 1)",
                }}
              />
            ))}

            {/* Digital scan labels at bottom */}
            <div className="absolute bottom-4 left-4 right-4 flex justify-between items-center z-30 pointer-events-none">
              <span className="text-[7.5px] font-mono tracking-[0.2em] text-muted/50 uppercase">
                {activeBagIdx === 0 && "STAGE 01 / ORIGIN"}
                {activeBagIdx === 1 && "STAGE 02 / REFINED"}
                {activeBagIdx === 2 && "STAGE 03 / ROASTED"}
                {activeBagIdx === 3 && "STAGE 04 / ENJOY"}
              </span>
              <span className="text-[7.5px] font-mono tracking-[0.2em] text-accent font-semibold">
                {activeBagIdx === 0 && "ET-YIRG"}
                {activeBagIdx === 1 && "RAW-GREEN"}
                {activeBagIdx === 2 && "DRUM-BATCH"}
                {activeBagIdx === 3 && "READY-BAG"}
              </span>
            </div>
          </div>
        </div>

        {/* Vertical Progress Navigation Dots */}
        <div className="absolute right-6 md:right-12 top-1/2 -translate-y-1/2 flex flex-col gap-6 md:gap-8 z-30 select-none items-center">
          {panels.map((panel, idx) => (
            <button
              key={panel.step}
              onClick={() => handleScrollToSlide(idx)}
              className="flex flex-col items-center gap-2 cursor-pointer focus:outline-none"
            >
              <span className="panel-dot-label text-[9px] md:text-[10px] font-display italic text-text-primary/30 font-semibold tracking-wider transition-colors duration-300">
                {panel.step}
              </span>
              <div className="panel-dot w-[6px] h-[6px] rounded-full bg-white/15 transition-all duration-300 relative">
                <div className="panel-dot-ring absolute inset-[-4px] rounded-full border border-accent opacity-0 transition-opacity duration-300" />
              </div>
            </button>
          ))}
        </div>

        {/* Slides Presentation Layer */}
        {panels.map((panel) => {
          const isLeftImage = panel.side === "left"
          const imgOrder = isLeftImage ? "md:order-1" : "md:order-3"
          const textOrder = isLeftImage ? "md:order-3" : "md:order-1"

          return (
            <div
              key={panel.step}
              className="slide-container w-full h-full absolute inset-0 grid grid-cols-1 md:grid-cols-12 items-center px-6 md:px-16 lg:px-24 gap-6 md:gap-8 transform-gpu"
            >
              {/* Huge typographic watermark behind */}
              <div className="absolute inset-0 flex items-center justify-center pointer-events-none select-none z-0">
                <span className="text-[18vw] font-display italic font-black text-white/[0.015] leading-none tracking-tight select-none">
                  {panel.watermark}
                </span>
              </div>

              {/* Image Column (takes columns 1-5 or 8-12) */}
              <div
                className={`col-span-12 md:col-span-5 flex items-center justify-center relative z-10 ${imgOrder}`}
              >
                <div className="slide-img-wrapper w-full max-w-[380px] aspect-[4/5] relative overflow-hidden rounded-[32px] border border-white/[0.04] bg-surface/50 shadow-[0_20px_50px_rgba(0,0,0,0.4)] group transform-gpu">
                  <img
                    src={panel.img}
                    alt={panel.title}
                    className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-bg/60 via-transparent to-transparent opacity-80" />
                </div>
              </div>

              {/* Reserved Empty Center Channel Spacer (takes columns 6-7, width 16.6%) */}
              {/* This is where the absolute centerpiece product card sits cleanly without overlaps */}
              <div className="hidden md:block md:col-span-2 md:order-2" />

              {/* Typography Column (takes columns 1-5 or 8-12) */}
              <div
                className={`col-span-12 md:col-span-5 flex flex-col justify-center relative z-10 ${textOrder}`}
              >
                <div className="slide-text-wrapper flex flex-col max-w-[460px] md:max-w-none transform-gpu">
                  <span className="text-[10px] md:text-[11px] text-accent font-bold uppercase tracking-[0.35em] mb-3 block">
                    {panel.tagline}
                  </span>
                  
                  <div className="overflow-hidden mb-4">
                    <h3 className="text-3xl md:text-4xl lg:text-5xl font-display italic text-text-primary leading-tight font-medium">
                      {panel.title}
                    </h3>
                  </div>

                  <p className="text-[14px] md:text-[15px] text-muted/70 leading-[1.8] font-normal">
                    {panel.body}
                  </p>

                  {/* Stage-specific technical details grid */}
                  <div className="mt-8 pt-6 border-t border-white/[0.05] grid grid-cols-2 gap-x-6 gap-y-4">
                    {panel.details.map((detail) => (
                      <div key={detail.label} className="flex flex-col">
                        <span className="text-[9px] uppercase tracking-[0.18em] text-muted/40 font-mono font-semibold mb-1">
                          {detail.label}
                        </span>
                        <span className="text-[12px] font-medium text-text-primary/80">
                          {detail.value}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          )
        })}
      </div>
    </section>
  )
}

