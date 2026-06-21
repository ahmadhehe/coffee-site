import { useEffect, useState, useRef, useCallback } from "react"
import { motion, AnimatePresence } from "framer-motion"

interface LoadingScreenProps {
  onComplete: () => void
}

const words = ["Roasted", "Sourced", "Crafted", "Brewed"]

function easeOutExpo(t: number): number {
  return t >= 1 ? 1 : 1 - Math.pow(2, -10 * t)
}

export default function LoadingScreen({ onComplete }: LoadingScreenProps) {
  const [count, setCount] = useState(0)
  const [wordIndex, setWordIndex] = useState(0)
  const [isExiting, setIsExiting] = useState(false)
  const countRef = useRef(0)
  const startTimeRef = useRef<number | null>(null)
  const onCompleteRef = useRef(onComplete)
  const duration = 2800

  onCompleteRef.current = onComplete

  const handleComplete = useCallback(() => {
    setIsExiting(true)
    setTimeout(() => {
      onCompleteRef.current()
    }, 600)
  }, [])

  useEffect(() => {
    const wordInterval = setInterval(() => {
      setWordIndex((prev) => (prev + 1) % words.length)
    }, 800)

    let animationFrameId: number

    const updateProgress = (timestamp: number) => {
      if (!startTimeRef.current) startTimeRef.current = timestamp
      const elapsed = timestamp - startTimeRef.current
      const linearProgress = Math.min(elapsed / duration, 1)
      const easedProgress = easeOutExpo(linearProgress)
      const currentCount = Math.floor(easedProgress * 100)

      if (currentCount !== countRef.current) {
        countRef.current = currentCount
        setCount(currentCount)
      }

      if (linearProgress < 1) {
        animationFrameId = requestAnimationFrame(updateProgress)
      } else {
        setTimeout(() => {
          handleComplete()
        }, 500)
      }
    }

    animationFrameId = requestAnimationFrame(updateProgress)

    return () => {
      clearInterval(wordInterval)
      cancelAnimationFrame(animationFrameId)
    }
  }, [handleComplete])

  return (
    <AnimatePresence>
      {!isExiting && (
        <motion.div
          className="fixed inset-0 z-[9999] bg-bg flex flex-col justify-between select-none overflow-hidden"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, scale: 1.02 }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
        >
          {/* Top Row — Corner Labels */}
          <div className="flex justify-between items-start p-8 md:p-12 lg:p-16">
            {/* Top-left: VELOUR COFFEE */}
            <motion.span
              className="text-[10px] uppercase tracking-[0.4em] text-muted/60 font-body"
              initial={{ y: -20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.8, ease: [0.16, 1, 0.3, 1] }}
            >
              Velour Coffee
            </motion.span>

            {/* Top-right: EST. 2019 */}
            <motion.span
              className="text-[10px] uppercase tracking-[0.4em] text-muted/60 font-body"
              initial={{ y: -20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.6, delay: 1, ease: [0.16, 1, 0.3, 1] }}
            >
              Est. 2019
            </motion.span>
          </div>

          {/* Center — Word Cycle + Accent Line */}
          <div className="flex-1 flex flex-col items-center justify-center gap-6">
            <AnimatePresence mode="wait">
              <motion.div
                key={words[wordIndex]}
                initial={{ y: 30, opacity: 0, filter: "blur(8px)" }}
                animate={{ y: 0, opacity: 1, filter: "blur(0px)" }}
                exit={{ y: -30, opacity: 0, filter: "blur(8px)" }}
                transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                className="text-5xl md:text-7xl lg:text-8xl font-display italic text-text-primary/70 tracking-tight"
              >
                {words[wordIndex]}
              </motion.div>
            </AnimatePresence>

            {/* Thin Accent Line */}
            <motion.div
              className="w-16 h-px accent-gradient mx-auto"
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ duration: 0.8, delay: 0.5, ease: [0.16, 1, 0.3, 1] }}
              style={{ transformOrigin: "center" }}
            />
          </div>

          {/* Bottom Row */}
          <div className="flex justify-between items-end p-8 md:p-12 lg:p-16">
            {/* Bottom-left: Watermark Counter */}
            <div className="text-7xl md:text-9xl font-display text-text-primary/10 tabular-nums leading-none select-none">
              {String(count).padStart(3, "0")}
            </div>

            {/* Bottom-right: Status Text */}
            <motion.span
              className="text-[9px] uppercase tracking-[0.35em] text-muted/40 font-body"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 1.2, ease: "easeOut" }}
            >
              Brewing Your Experience
            </motion.span>
          </div>

          {/* Bottom Progress Bar */}
          <div className="fixed bottom-0 left-0 right-0 h-[2px] bg-transparent">
            <div
              className="accent-gradient h-full will-change-transform"
              style={{
                transform: `scaleX(${count / 100})`,
                transformOrigin: "left",
                boxShadow: "0 0 15px rgba(200, 135, 58, 0.4), 0 0 30px rgba(200, 135, 58, 0.15)",
                transition: "none",
              }}
            />
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
