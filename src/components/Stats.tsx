import { useEffect, useState, useRef, useCallback } from "react"
import { motion, useInView } from "framer-motion"

interface StatData {
  target: number
  suffix: string
  label: string
  sub: string
}

const stats: StatData[] = [
  {
    target: 12,
    suffix: "+",
    label: "Origin Countries",
    sub: "From Ethiopia to Guatemala, Indonesia to Kenya.",
  },
  {
    target: 40,
    suffix: "K+",
    label: "Bags Shipped",
    sub: "And counting. Every one roasted fresh to order.",
  },
  {
    target: 98,
    suffix: "%",
    label: "5-Star Reviews",
    sub: "From people who actually drink it every morning.",
  },
]

// EaseOutExpo curve
function easeOutExpo(t: number): number {
  return t === 1 ? 1 : 1 - Math.pow(2, -10 * t)
}

function StatItem({ target, suffix, label, sub, delay }: StatData & { delay: number }) {
  const [count, setCount] = useState(0)
  const ref = useRef<HTMLDivElement>(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })
  const hasStarted = useRef(false)

  const animate = useCallback(() => {
    if (hasStarted.current) return
    hasStarted.current = true

    let startTime: number | null = null
    const duration = 2500

    const step = (timestamp: number) => {
      if (!startTime) startTime = timestamp
      const elapsed = timestamp - startTime
      const progress = Math.min(elapsed / duration, 1)
      const easedProgress = easeOutExpo(progress)
      const currentCount = Math.round(easedProgress * target)
      setCount(currentCount)

      if (progress < 1) {
        requestAnimationFrame(step)
      } else {
        setCount(target)
      }
    }

    requestAnimationFrame(step)
  }, [target])

  useEffect(() => {
    if (isInView) {
      const timer = setTimeout(animate, delay)
      return () => clearTimeout(timer)
    }
  }, [isInView, animate, delay])

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.8, delay: delay / 1000, ease: [0.22, 1, 0.36, 1] }}
      className="text-center select-none"
    >
      {/* Number */}
      <div className="text-7xl md:text-8xl lg:text-9xl font-display italic text-text-primary tabular-nums font-medium">
        {count}
        {suffix}
      </div>

      {/* Accent underline */}
      <div
        className="w-8 h-px mx-auto mt-3 opacity-50"
        style={{
          background: "linear-gradient(90deg, #C8873A 0%, #8B4E1E 100%)",
        }}
      />

      {/* Label */}
      <div className="text-[10px] text-muted/50 uppercase tracking-[0.3em] mt-4 font-bold">
        {label}
      </div>

      {/* Subtext */}
      <p className="text-[12px] text-muted/40 mt-4 max-w-[180px] mx-auto leading-[1.7]">
        {sub}
      </p>
    </motion.div>
  )
}

export default function Stats() {
  return (
    <section className="py-24 md:py-36 bg-bg relative overflow-hidden">
      {/* Warm radial background glow */}
      <div className="absolute w-[600px] h-[600px] rounded-full bg-accent/[0.03] blur-[150px] top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 pointer-events-none" />

      <div className="max-w-[1000px] mx-auto px-6 relative">
        <div className="grid grid-cols-1 md:grid-cols-[1fr_auto_1fr_auto_1fr] items-center gap-16 md:gap-0">
          {stats.map((stat, index) => {
            const isLast = index === stats.length - 1
            return (
              <span key={stat.label} className="contents">
                <StatItem {...stat} delay={index * 200} />
                {!isLast && (
                  <div className="hidden md:block w-px bg-white/[0.04] self-stretch" />
                )}
              </span>
            )
          })}
        </div>
      </div>
    </section>
  )
}
