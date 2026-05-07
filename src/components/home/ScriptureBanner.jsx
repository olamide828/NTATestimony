import { motion } from 'framer-motion'

export default function ScriptureBanner() {
  return (
    <section className="py-20 bg-navy-900 relative overflow-hidden">
      {/* Gold left border accent */}
      <div className="absolute left-0 top-0 bottom-0 w-1 bg-gradient-to-b from-transparent via-gold-500 to-transparent" />

      {/* Watermark */}
      <div className="absolute right-0 top-1/2 -translate-y-1/2 font-display text-[160px] text-white/[0.02] leading-none select-none pointer-events-none">
        WORD
      </div>

      <div className="max-w-4xl mx-auto px-5 text-center relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <p className="font-sans text-gold-400 text-xs tracking-[0.3em] uppercase mb-6">This Week's Verse</p>
          <blockquote className="font-display text-white text-2xl md:text-4xl leading-relaxed italic mb-6">
            "For I know the plans I have for you, declares the Lord, plans to prosper you and not to harm you, plans to give you hope and a future."
          </blockquote>
          <span className="gold-line mx-auto" />
          <cite className="font-sans text-gold-400 text-sm tracking-widest uppercase not-italic mt-4 block">
            Jeremiah 29:11
          </cite>
        </motion.div>
      </div>
    </section>
  )
}
