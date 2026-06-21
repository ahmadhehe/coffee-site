import { useEffect, useRef, useState } from "react"
import { gsap } from "gsap"
import { Globe, Heart, Tv, MapPin } from "lucide-react"

const marqueeText =
  "FRESHLY ROASTED · FREE SHIPPING $50+ · SINGLE ORIGIN · SMALL BATCH · ROASTED MONDAY & THURSDAY · "

const socialLinks = [
  { icon: Globe, href: "#", label: "Website" },
  { icon: Heart, href: "#", label: "Favorites" },
  { icon: Tv, href: "#", label: "Watch" },
  { icon: MapPin, href: "#", label: "Locations" },
]

export default function Footer() {
  const marqueeRef = useRef<HTMLDivElement>(null)
  const [email, setEmail] = useState("")

  useEffect(() => {
    const marquee = marqueeRef.current
    if (!marquee) return

    const ctx = gsap.context(() => {
      gsap.to(marquee, {
        xPercent: -50,
        duration: 30,
        ease: "none",
        repeat: -1,
      })
    })

    return () => ctx.revert()
  }, [])

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!email) return
    alert(`Thank you! ${email} has been added to the mailing list.`)
    setEmail("")
  }

  return (
    <footer
      id="journal"
      className="bg-bg pt-24 md:pt-36 pb-10 overflow-hidden relative"
    >
      {/* Background Video */}
      <video
        src="/assets/video/pourover.mp4"
        autoPlay
        muted
        loop
        playsInline
        className="absolute inset-0 w-full h-full object-cover scale-y-[-1] opacity-20 pointer-events-none"
      />
      {/* Overlay 1 */}
      <div className="absolute inset-0 bg-black/70 pointer-events-none" />
      {/* Overlay 2 — top gradient fade */}
      <div className="absolute top-0 left-0 right-0 h-48 bg-gradient-to-b from-bg to-transparent pointer-events-none" />

      {/* Marquee ticker */}
      <div className="overflow-hidden border-y border-white/[0.03] py-5 relative z-10 bg-bg/30 backdrop-blur-sm">
        <div ref={marqueeRef} className="flex whitespace-nowrap w-max">
          {Array.from({ length: 8 }).map((_, i) => (
            <span
              key={i}
              className="text-[10px] text-muted/30 uppercase tracking-[0.35em] font-bold"
            >
              {marqueeText}
            </span>
          ))}
        </div>
      </div>

      {/* CTA block */}
      <div className="relative z-10 text-center py-28 px-6 flex flex-col items-center">
        <span className="text-base md:text-lg text-muted/50 font-medium">
          Stay in the
        </span>
        <h2 className="text-6xl md:text-8xl font-display italic text-text-primary mt-1 leading-tight font-normal">
          loop
        </h2>
        <p className="text-[13px] text-muted/40 mt-5 mb-10 max-w-sm mx-auto leading-relaxed">
          New roasts, origin stories, and brew guides. No spam — just the good
          stuff.
        </p>

        {/* Email form */}
        <form
          onSubmit={handleSubmit}
          className="inline-flex gap-3 flex-wrap justify-center"
        >
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="Your email address"
            required
            className="rounded-full bg-white/[0.03] border border-white/[0.06] px-6 py-3.5 text-[13px] text-text-primary placeholder:text-muted/30 w-72 focus:outline-none focus:border-white/15 backdrop-blur-md transition"
          />
          <button
            type="submit"
            className="rounded-full px-8 py-3.5 text-[12px] font-bold bg-text-primary text-bg tracking-wide hover:scale-[1.03] transition-all duration-300 cursor-pointer hover:shadow-[0_0_20px_rgba(200,135,58,0.3)]"
          >
            Join the club →
          </button>
        </form>
      </div>

      {/* Footer bar */}
      <div className="relative z-10 border-t border-white/[0.04] pt-10 mx-6 md:mx-10 lg:mx-16 mt-8 flex flex-col md:flex-row justify-between items-center gap-6">
        {/* Left */}
        <span className="text-[10px] text-muted/30">
          © 2026 Velour Coffee. All rights reserved.
        </span>

        {/* Center — Social icons */}
        <div className="flex gap-3">
          {socialLinks.map(({ icon: Icon, href, label }) => (
            <a
              key={label}
              href={href}
              aria-label={label}
              className="w-9 h-9 rounded-full border border-white/[0.04] flex items-center justify-center text-muted/40 hover:text-text-primary hover:border-white/10 transition-all duration-300"
            >
              <Icon className="w-4 h-4" />
            </a>
          ))}
        </div>

        {/* Right — Status */}
        <div className="flex items-center gap-2.5 select-none">
          <div className="w-1.5 h-1.5 rounded-full bg-amber-500 animate-pulse" />
          <span className="text-[10px] text-muted/30 font-semibold tracking-wide uppercase">
            Roasting Mon &amp; Thu · Ships same day
          </span>
        </div>
      </div>
    </footer>
  )
}
