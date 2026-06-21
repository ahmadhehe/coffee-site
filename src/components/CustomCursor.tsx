import { useEffect, useRef, useState, useCallback } from "react"

type CursorType = "default" | "product" | "cart" | "link"

export default function CustomCursor() {
  const [isPointerFine, setIsPointerFine] = useState(false)

  const mouseRef = useRef({ x: -100, y: -100 })
  const dotPos = useRef({ x: -100, y: -100 })
  const ringPos = useRef({ x: -100, y: -100 })
  const beanPos = useRef({ x: -100, y: -100 })
  const beanAngleRef = useRef(45)
  
  const cursorTypeRef = useRef<CursorType>("default")
  const isDownRef = useRef(false)
  const isVisibleRef = useRef(false)

  const dotElRef = useRef<HTMLDivElement>(null)
  const ringElRef = useRef<HTMLDivElement>(null)
  const beanElRef = useRef<HTMLDivElement>(null)
  const labelElRef = useRef<HTMLSpanElement>(null)

  const checkPointer = useCallback(() => {
    setIsPointerFine(window.matchMedia("(pointer: fine)").matches)
  }, [])

  useEffect(() => {
    checkPointer()
    window.addEventListener("resize", checkPointer)
    return () => window.removeEventListener("resize", checkPointer)
  }, [checkPointer])

  useEffect(() => {
    if (!isPointerFine) return

    const handleMouseMove = (e: MouseEvent) => {
      mouseRef.current.x = e.clientX
      mouseRef.current.y = e.clientY
      if (!isVisibleRef.current) {
        isVisibleRef.current = true
        if (dotElRef.current) dotElRef.current.style.opacity = "1"
        if (ringElRef.current) ringElRef.current.style.opacity = "1"
        if (beanElRef.current && (cursorTypeRef.current === "default" || cursorTypeRef.current === "link")) {
          beanElRef.current.style.opacity = "0.85"
        }
      }
    }

    const handleMouseOver = (e: MouseEvent) => {
      const target = e.target as HTMLElement
      if (!target) return

      const cursorTarget = target.closest("[data-cursor]")
      if (cursorTarget) {
        cursorTypeRef.current = (cursorTarget.getAttribute("data-cursor") as CursorType) || "default"
      } else if (target.closest("button") || target.closest("a")) {
        cursorTypeRef.current = "link"
      } else {
        cursorTypeRef.current = "default"
      }

      applyStyles()
    }

    const handleMouseDown = () => {
      isDownRef.current = true
      applyScaleStyles()
    }

    const handleMouseUp = () => {
      isDownRef.current = false
      applyScaleStyles()
    }

    const handleMouseLeave = () => {
      isVisibleRef.current = false
      if (dotElRef.current) dotElRef.current.style.opacity = "0"
      if (ringElRef.current) ringElRef.current.style.opacity = "0"
      if (beanElRef.current) beanElRef.current.style.opacity = "0"
    }

    const handleMouseEnter = () => {
      isVisibleRef.current = true
      if (dotElRef.current) dotElRef.current.style.opacity = "1"
      if (ringElRef.current) ringElRef.current.style.opacity = "1"
      if (beanElRef.current) {
        beanElRef.current.style.opacity = cursorTypeRef.current === "default" || cursorTypeRef.current === "link" ? "0.85" : "0"
      }
    }

    function applyScaleStyles() {
      const down = isDownRef.current
      if (dotElRef.current) {
        dotElRef.current.style.transform = dotElRef.current.style.transform.replace(/ scale\([^)]+\)/, "")
        if (down) dotElRef.current.style.transform += " scale(0.85)"
      }
      if (ringElRef.current) {
        ringElRef.current.style.transform = ringElRef.current.style.transform.replace(/ scale\([^)]+\)/, "")
        if (down) ringElRef.current.style.transform += " scale(0.85)"
      }
      if (beanElRef.current) {
        beanElRef.current.style.transform = beanElRef.current.style.transform.replace(/ scale\([^)]+\)/, "")
        if (down) beanElRef.current.style.transform += " scale(0.8)"
      }
    }

    function applyStyles() {
      const ring = ringElRef.current
      const label = labelElRef.current
      const dot = dotElRef.current
      const bean = beanElRef.current
      if (!ring) return

      const type = cursorTypeRef.current

      switch (type) {
        case "product":
          ring.style.width = "80px"
          ring.style.height = "80px"
          ring.style.borderColor = "hsl(var(--accent))"
          ring.style.background = "transparent"
          ring.style.opacity = "1"
          if (label) {
            label.style.opacity = "1"
            label.textContent = "VIEW"
          }
          if (dot) dot.style.opacity = "0"
          if (bean) bean.style.opacity = "0"
          break
        case "cart":
          ring.style.width = "24px"
          ring.style.height = "24px"
          ring.style.borderColor = "transparent"
          ring.style.background = "linear-gradient(90deg, #C8873A 0%, #8B4E1E 100%)"
          ring.style.opacity = "1"
          if (label) label.style.opacity = "0"
          if (dot) dot.style.opacity = "0"
          if (bean) bean.style.opacity = "0"
          break
        case "link":
          ring.style.width = "48px"
          ring.style.height = "48px"
          ring.style.borderColor = "rgba(247, 245, 243, 0.15)"
          ring.style.background = "transparent"
          ring.style.opacity = "0.4"
          if (label) label.style.opacity = "0"
          if (dot) dot.style.opacity = "1"
          if (bean) bean.style.opacity = "0.5"
          break
        default:
          ring.style.width = "32px"
          ring.style.height = "32px"
          ring.style.borderColor = "rgba(247, 245, 243, 0.15)"
          ring.style.background = "transparent"
          ring.style.opacity = "1"
          if (label) label.style.opacity = "0"
          if (dot) dot.style.opacity = "1"
          if (bean) bean.style.opacity = "0.85"
          break
      }
    }

    // Animation loop
    let raf: number
    const tick = () => {
      const mouse = mouseRef.current
      const dp = dotPos.current
      const rp = ringPos.current
      const bp = beanPos.current

      // Lerp (bean slightly trails the dot with a slower factor)
      dp.x += (mouse.x - dp.x) * 0.4
      dp.y += (mouse.y - dp.y) * 0.4
      rp.x += (mouse.x - rp.x) * 0.12
      rp.y += (mouse.y - rp.y) * 0.12
      bp.x += (mouse.x - bp.x) * 0.18
      bp.y += (mouse.y - bp.y) * 0.18

      // Calculate directional swivel angle of movement
      const dx = mouse.x - bp.x
      const dy = mouse.y - bp.y
      const speed = Math.sqrt(dx * dx + dy * dy)
      
      let targetAngle = 45 // baseline angle
      if (speed > 1.5) {
        targetAngle = Math.atan2(dy, dx) * (180 / Math.PI) + 45
      }

      // Smooth angle interpolation (handling wrap-arounds)
      let diff = targetAngle - beanAngleRef.current
      while (diff < -180) diff += 360
      while (diff > 180) diff -= 360
      beanAngleRef.current += diff * 0.15

      if (dotElRef.current) {
        const baseTransform = `translate3d(${dp.x - 2.5}px, ${dp.y - 2.5}px, 0)`
        dotElRef.current.style.transform = baseTransform + (isDownRef.current ? " scale(0.85)" : "")
      }
      if (ringElRef.current) {
        const el = ringElRef.current
        const w = parseFloat(el.style.width || "32") || 32
        const offset = w / 2
        const baseTransform = `translate3d(${rp.x - offset}px, ${rp.y - offset}px, 0)`
        el.style.transform = baseTransform + (isDownRef.current ? " scale(0.85)" : "")
      }
      if (beanElRef.current) {
        // Offset slightly to the top-right of the dot so it acts as a companion
        const offsetX = 10
        const offsetY = -10
        const baseTransform = `translate3d(${bp.x - 10 + offsetX}px, ${bp.y - 8 + offsetY}px, 0) rotate(${beanAngleRef.current}deg)`
        beanElRef.current.style.transform = baseTransform + (isDownRef.current ? " scale(0.8)" : "")
      }

      raf = requestAnimationFrame(tick)
    }

    raf = requestAnimationFrame(tick)

    window.addEventListener("mousemove", handleMouseMove)
    window.addEventListener("mouseover", handleMouseOver)
    window.addEventListener("mousedown", handleMouseDown)
    window.addEventListener("mouseup", handleMouseUp)
    document.addEventListener("mouseleave", handleMouseLeave)
    document.addEventListener("mouseenter", handleMouseEnter)

    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener("mousemove", handleMouseMove)
      window.removeEventListener("mouseover", handleMouseOver)
      window.removeEventListener("mousedown", handleMouseDown)
      window.removeEventListener("mouseup", handleMouseUp)
      document.removeEventListener("mouseleave", handleMouseLeave)
      document.removeEventListener("mouseenter", handleMouseEnter)
    }
  }, [isPointerFine])

  if (!isPointerFine) return null

  return (
    <div className="fixed inset-0 pointer-events-none z-[9998] overflow-hidden select-none">
      {/* Outer Ring */}
      <div
        ref={ringElRef}
        style={{
          position: "fixed",
          top: 0,
          left: 0,
          width: 32,
          height: 32,
          borderRadius: "9999px",
          border: "1px solid rgba(247, 245, 243, 0.15)",
          background: "transparent",
          mixBlendMode: "difference",
          willChange: "transform, width, height",
          transition: "width 300ms cubic-bezier(0.16,1,0.3,1), height 300ms cubic-bezier(0.16,1,0.3,1), border-color 300ms cubic-bezier(0.16,1,0.3,1), background 300ms cubic-bezier(0.16,1,0.3,1), opacity 300ms cubic-bezier(0.16,1,0.3,1)",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          opacity: 0,
        }}
      >
        <span
          ref={labelElRef}
          style={{
            fontSize: 7,
            letterSpacing: "0.3em",
            textTransform: "uppercase" as const,
            color: "hsl(var(--accent))",
            opacity: 0,
            transition: "opacity 200ms ease",
            fontFamily: "var(--font-body)",
            mixBlendMode: "normal",
          }}
        />
      </div>

      {/* Inner Dot */}
      <div
        ref={dotElRef}
        style={{
          position: "fixed",
          top: 0,
          left: 0,
          width: 5,
          height: 5,
          borderRadius: "9999px",
          backgroundColor: "hsla(var(--text), 0.5)",
          willChange: "transform",
          transition: "opacity 300ms cubic-bezier(0.16,1,0.3,1)",
          opacity: 0,
        }}
      />

      {/* Companion Coffee Bean */}
      <div
        ref={beanElRef}
        style={{
          position: "fixed",
          top: 0,
          left: 0,
          width: 20,
          height: 16,
          color: "#C8873A", // Hardcoded brand accent color
          willChange: "transform",
          transition: "opacity 300ms cubic-bezier(0.16,1,0.3,1)",
          opacity: 0,
          pointerEvents: "none",
          zIndex: 9999,
        }}
      >
        <svg
          viewBox="0 0 122.88 96.84"
          fill="currentColor"
          className="w-full h-full"
        >
          {/* UXWing Premium Coffee Bean Vector Paths */}
          <path d="M31.96,0c14.08,0,26.03,12.61,30.29,30.11c-1.07,0.94-2.12,1.92-3.15,2.95c-9.36,9.36-15.11,20.63-16.82,31.26 c-1.2,7.41-0.44,14.53,2.38,20.54c-2.72,1.63-5.64,2.76-8.69,3.29c5.92-23.37,3.06-34.99-1.37-45.75 c-4.29-10.42-10.11-21.59-3.54-42.39C31.35,0.01,31.66,0,31.96,0L31.96,0z M115.57,26.95c12.48,12.48,8.59,36.61-8.69,53.89 c-15.95,15.95-37.73,20.49-50.8,11.29c20.71-12.34,26.9-22.58,31.38-33.32c4.33-10.4,8.12-22.42,27.47-32.47 C115.14,26.53,115.36,26.74,115.57,26.95L115.57,26.95z M53.98,90.46c-0.34-0.3-0.67-0.61-0.99-0.93 c-12.48-12.48-8.59-36.61,8.69-53.89c16.28-16.28,38.63-20.67,51.6-10.7C92.53,35.42,86.92,44.22,82.36,55.17 C78.08,65.43,73.45,78.58,53.98,90.46L53.98,90.46z M33.31,88.46c-0.45,0.03-0.9,0.04-1.35,0.04C14.31,88.5,0,68.69,0,44.25 C0,21.23,12.7,2.31,28.93,0.2c-7.27,22.08-5.01,32.27-0.5,43.23C32.66,53.72,38.68,66.29,33.31,88.46L33.31,88.46z" />
        </svg>
      </div>
    </div>
  )
}
