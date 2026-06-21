import { useEffect, useState } from "react"
import { motion } from "framer-motion"

interface NavbarProps {
  cartCount: number
  onCartClick: () => void
}

const navLinks = [
  { label: "Home", target: "#home" },
  { label: "Shop", target: "#shop" },
  { label: "Origins", target: "#origins" },
  { label: "Journal", target: "#journal" },
]

export default function Navbar({ cartCount, onCartClick }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false)
  const [activeSection, setActiveSection] = useState("Home")
  const [logoHovered, setLogoHovered] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 80)

      const shopEl = document.getElementById("shop")
      const originsEl = document.getElementById("origins")
      const journalEl = document.getElementById("journal")
      const scrollPos = window.scrollY + 200

      if (journalEl && scrollPos >= journalEl.offsetTop) {
        setActiveSection("Journal")
      } else if (originsEl && scrollPos >= originsEl.offsetTop) {
        setActiveSection("Origins")
      } else if (shopEl && scrollPos >= shopEl.offsetTop) {
        setActiveSection("Shop")
      } else {
        setActiveSection("Home")
      }
    }

    window.addEventListener("scroll", handleScroll, { passive: true })
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  const handleNavClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    label: string,
    target: string
  ) => {
    e.preventDefault()
    setActiveSection(label)

    if (target === "#home") {
      window.scrollTo({ top: 0, behavior: "smooth" })
    } else {
      const element = document.querySelector(target)
      if (element) {
        element.scrollIntoView({ behavior: "smooth", block: "start" })
      }
    }
  }

  return (
    <div className="fixed top-0 inset-x-0 z-50 flex justify-center pt-5 md:pt-7 px-4 pointer-events-none">
      <motion.nav
        initial={{ y: -30, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{
          delay: 1.2,
          type: "spring",
          stiffness: 120,
          damping: 20,
        }}
        className={`inline-flex items-center rounded-full px-1.5 py-1.5 pointer-events-auto select-none transition-all duration-500 ease-out ${
          scrolled
            ? "bg-surface/80 backdrop-blur-2xl border border-white/[0.06] shadow-[0_8px_40px_rgba(0,0,0,0.5)]"
            : "bg-surface/60 backdrop-blur-2xl border border-white/[0.06] shadow-[0_4px_30px_rgba(0,0,0,0.3)]"
        }`}
      >
        {/* Logo */}
        <a
          href="#home"
          onClick={(e) => handleNavClick(e, "Home", "#home")}
          className="w-8 h-8 rounded-full relative overflow-visible block flex-shrink-0"
          onMouseEnter={() => setLogoHovered(true)}
          onMouseLeave={() => setLogoHovered(false)}
        >
          {/* Animated Gradient Ring */}
          <div
            className={`absolute inset-0 rounded-full p-[1.5px] transition-all duration-500 ease-out ${
              logoHovered ? "rotate-180 scale-[1.08]" : "rotate-0 scale-100"
            }`}
            style={{
              background: "linear-gradient(90deg, #C8873A 0%, #8B4E1E 100%)",
            }}
          />
          {/* Inner Circle */}
          <div className="absolute inset-[1.5px] rounded-full bg-bg flex items-center justify-center">
            <span className="font-display italic text-[10px] text-text-primary font-bold leading-none">
              VC
            </span>
          </div>
        </a>

        {/* Divider */}
        <div className="w-px h-3.5 bg-white/[0.06] mx-1 hidden sm:block" />

        {/* Nav Links */}
        <div className="flex items-center gap-0.5">
          {navLinks.map((link) => {
            const isActive = activeSection === link.label
            return (
              <a
                key={link.label}
                href={link.target}
                onClick={(e) => handleNavClick(e, link.label, link.target)}
                className={`text-[11px] rounded-full px-3 py-1.5 font-medium tracking-wide transition-all duration-200 ${
                  isActive
                    ? "text-text-primary bg-white/[0.06]"
                    : "text-muted/70 hover:text-text-primary/90"
                }`}
              >
                {link.label}
              </a>
            )
          })}
        </div>

        {/* Divider */}
        <div className="w-px h-3.5 bg-white/[0.06] mx-1" />

        {/* Cart Button */}
        <button
          onClick={onCartClick}
          data-cursor="cart"
          className="relative inline-flex items-center gap-1 rounded-full px-3 py-1.5 text-[11px] text-muted/70 hover:text-text-primary transition-all duration-200 cursor-pointer group"
        >
          {/* Accent glow on hover */}
          <span className="absolute inset-0 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" style={{ boxShadow: "0 0 20px rgba(200,135,58,0.15), inset 0 0 12px rgba(200,135,58,0.06)" }} />
          <span className="relative">Cart</span>
          <span
            className={`relative font-semibold transition-colors duration-200 ${
              cartCount > 0 ? "text-accent" : "text-muted/70"
            }`}
          >
            ({cartCount})
          </span>
        </button>
      </motion.nav>
    </div>
  )
}
