import { motion } from "framer-motion"
import type { Variants } from "framer-motion"

interface JournalEntry {
  img: string
  title: string
  read: string
  date: string
}

const entries: JournalEntry[] = [
  {
    img: "/assets/journal/elevation.jpg",
    title: "Why elevation changes everything in your morning cup",
    read: "4 min",
    date: "Jan 2026",
  },
  {
    img: "/assets/journal/harvest.jpg",
    title: "Inside a Yirgacheffe harvest: what we saw at 6am",
    read: "6 min",
    date: "Dec 2025",
  },
  {
    img: "/assets/journal/processing.jpg",
    title: "Natural vs washed processing — a flavor breakdown",
    read: "5 min",
    date: "Nov 2025",
  },
  {
    img: "/assets/journal/pourover.jpg",
    title: "The perfect pour-over: variables that actually matter",
    read: "3 min",
    date: "Oct 2025",
  },
]

const containerVariants: Variants = {
  hidden: {},
  show: {
    transition: {
      staggerChildren: 0.12,
    },
  },
}

const itemVariants: Variants = {
  hidden: { opacity: 0, y: 20 },
  show: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.7,
      ease: [0.22, 1, 0.36, 1],
    },
  },
}

export default function OriginStories() {
  const handleScrollToJournal = (e: React.MouseEvent) => {
    e.preventDefault()
    const journalSection = document.getElementById("journal")
    if (journalSection) {
      journalSection.scrollIntoView({ behavior: "smooth" })
    }
  }

  return (
    <section id="origins" className="py-24 md:py-36 bg-bg select-none">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-80px" }}
        transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
        className="max-w-[1100px] mx-auto px-6 md:px-10 lg:px-16 flex items-end justify-between"
      >
        <div>
          {/* Eyebrow */}
          <div className="flex items-center gap-3 mb-3">
            <div
              className="w-8 h-px"
              style={{
                background:
                  "linear-gradient(90deg, #C8873A 0%, #8B4E1E 100%)",
              }}
            />
            <span className="text-[10px] text-muted/60 uppercase tracking-[0.3em] font-medium">
              From the Field
            </span>
          </div>

          {/* Heading */}
          <h2 className="text-3xl md:text-5xl font-display text-text-primary font-normal">
            Origin{" "}
            <em className="italic text-accent">stories</em>
          </h2>

          {/* Subtext */}
          <p className="text-sm text-muted/50 max-w-md mt-3 leading-relaxed">
            From the farms, the roasters, and the rituals behind every cup.
          </p>
        </div>

        {/* Read the journal link — desktop only */}
        <a
          href="#journal"
          onClick={handleScrollToJournal}
          className="hidden md:inline-flex text-[13px] text-muted/50 hover:text-accent transition-colors duration-300 font-medium cursor-pointer"
        >
          Read the journal →
        </a>
      </motion.div>

      {/* Journal items */}
      <motion.div
        variants={containerVariants}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, margin: "-60px" }}
        className="max-w-[1100px] mx-auto px-6 md:px-10 lg:px-16 mt-14 flex flex-col gap-4"
      >
        {entries.map((entry, index) => (
          <motion.div
            key={index}
            variants={itemVariants}
            className="flex items-center gap-5 md:gap-6 p-5 md:p-6 rounded-[32px] bg-white/[0.02] hover:bg-white/[0.04] border border-white/[0.04] hover:border-white/[0.08] transition-all duration-400 cursor-pointer group"
          >
            {/* Thumbnail */}
            <img
              src={entry.img}
              alt={entry.title}
              className="w-16 h-16 md:w-20 md:h-20 rounded-2xl object-cover flex-shrink-0 border border-white/[0.04] group-hover:scale-[1.03] transition duration-500 pointer-events-none"
            />

            {/* Content area */}
            <div className="flex-1 min-w-0">
              <h3 className="text-sm md:text-[15px] font-semibold text-text-primary/90 leading-snug group-hover:text-text-primary transition">
                {entry.title}
              </h3>
              <div className="flex items-center gap-3 mt-2">
                <span className="text-[10px] text-muted/40 font-medium uppercase tracking-wider">
                  {entry.read} read
                </span>
                <div className="w-1 h-1 rounded-full bg-muted/20" />
                <span className="text-[10px] text-muted/40 font-medium uppercase tracking-wider">
                  {entry.date}
                </span>
              </div>
            </div>

            {/* Arrow */}
            <span className="text-lg text-muted/30 group-hover:text-accent group-hover:translate-x-1 transition-all duration-300 flex-shrink-0">
              →
            </span>
          </motion.div>
        ))}
      </motion.div>
    </section>
  )
}
