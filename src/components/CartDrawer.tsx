import { motion, AnimatePresence } from "framer-motion"
import { X, Coffee } from "lucide-react"

export interface CartItem {
  cartId: string
  slug: string
  name: string
  roast: string
  price: number
  image: string
}

interface CartDrawerProps {
  open: boolean
  onClose: () => void
  items: CartItem[]
  onRemoveItem: (cartId: string) => void
}

export default function CartDrawer({ open, onClose, items, onRemoveItem }: CartDrawerProps) {
  const subtotal = items.reduce((sum, item) => sum + item.price, 0)

  return (
    <AnimatePresence>
      {open && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3, ease: "easeOut" }}
            onClick={onClose}
            className="fixed inset-0 z-[150] bg-black/50 backdrop-blur-md"
          />

          {/* Drawer */}
          <motion.div
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", stiffness: 250, damping: 25 }}
            className="fixed right-0 top-0 h-full w-[340px] z-[160] bg-surface/95 backdrop-blur-2xl border-l border-white/[0.04] shadow-[-20px_0_60px_rgba(0,0,0,0.5)] flex flex-col text-text-primary select-none"
          >
            {/* Header */}
            <div className="flex justify-between items-center p-7 border-b border-white/[0.04]">
              <span className="text-[11px] uppercase tracking-[0.3em] font-semibold">
                Your Order
              </span>
              <button
                onClick={onClose}
                className="text-muted/60 hover:text-text-primary transition-colors duration-200 cursor-pointer p-1 rounded-full hover:bg-white/[0.04]"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Body */}
            <div className="flex-1 overflow-y-auto p-7 scrollbar-hide">
              {items.length === 0 ? (
                /* Empty State */
                <div className="flex flex-col items-center justify-center h-full gap-5 text-center">
                  <Coffee className="w-10 h-10 text-muted/40" strokeWidth={1} />
                  <div>
                    <p className="text-sm text-muted/60 font-medium">
                      Your cart is empty
                    </p>
                  </div>
                  <a
                    href="#shop"
                    onClick={(e) => {
                      e.preventDefault()
                      onClose()
                      const shopEl = document.getElementById("shop")
                      if (shopEl) {
                        shopEl.scrollIntoView({ behavior: "smooth" })
                      }
                    }}
                    className="text-[11px] text-accent hover:underline underline-offset-4 transition-colors duration-200"
                  >
                    Browse our collection →
                  </a>
                </div>
              ) : (
                /* Items List */
                <div className="flex flex-col gap-3">
                  {items.map((item, index) => (
                    <motion.div
                      key={item.cartId}
                      initial={{ opacity: 0, y: 12 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{
                        duration: 0.3,
                        delay: index * 0.05,
                        ease: [0.16, 1, 0.3, 1],
                      }}
                      className="flex items-center gap-3 p-3 rounded-2xl bg-white/[0.03] border border-white/[0.04] group"
                    >
                      <img
                        src={item.image}
                        alt={item.name}
                        className="w-14 h-14 object-contain rounded-xl bg-bg/50 p-1.5 flex-shrink-0"
                      />
                      <div className="flex-1 min-w-0">
                        <p className="text-[13px] font-semibold truncate leading-tight">
                          {item.name}
                        </p>
                        <p className="text-[10px] text-muted/60 leading-tight mt-0.5">
                          {item.roast}
                        </p>
                        <p className="text-[13px] font-bold text-accent mt-1">
                          ${item.price.toFixed(2)}
                        </p>
                      </div>
                      <button
                        onClick={() => onRemoveItem(item.cartId)}
                        className="text-muted/40 hover:text-red-400 transition-colors duration-200 p-1.5 cursor-pointer rounded-full hover:bg-white/[0.04] opacity-0 group-hover:opacity-100"
                      >
                        <X className="w-3.5 h-3.5" />
                      </button>
                    </motion.div>
                  ))}
                </div>
              )}
            </div>

            {/* Footer */}
            <div className="p-7 border-t border-white/[0.04]">
              <div className="flex justify-between items-center text-sm mb-5">
                <span className="text-muted/60 text-[11px] uppercase tracking-[0.2em]">
                  Subtotal
                </span>
                <span className="font-bold text-text-primary text-base">
                  ${subtotal.toFixed(2)}
                </span>
              </div>
              <button
                disabled={items.length === 0}
                onClick={() => {
                  alert(
                    "Thank you for your order! Checkout simulation triggered."
                  )
                }}
                className={`w-full rounded-full py-3.5 text-[12px] font-bold uppercase tracking-wider text-white flex items-center justify-center gap-2 cursor-pointer transition-all duration-300 ${
                  items.length === 0
                    ? "opacity-40 cursor-not-allowed bg-stroke"
                    : "accent-gradient shadow-[0_4px_20px_rgba(200,135,58,0.3)] hover:shadow-[0_4px_30px_rgba(200,135,58,0.5)]"
                }`}
              >
                Checkout →
              </button>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  )
}
