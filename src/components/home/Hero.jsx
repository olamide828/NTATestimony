import { useEffect, useRef } from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { HiArrowRight } from 'react-icons/hi'

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-navy-950">
      {/* Background layers */}
      <div className="absolute inset-0 bg-cross-pattern opacity-30" />

      {/* Radial glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] rounded-full bg-gold-500/5 blur-[120px]" />
      <div className="absolute top-1/4 right-1/4 w-[400px] h-[400px] rounded-full bg-navy-700/30 blur-[80px]" />

      {/* Animated cross lines */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
        <motion.div
          initial={{ scaleY: 0, opacity: 0 }}
          animate={{ scaleY: 1, opacity: 1 }}
          transition={{ duration: 1.5, ease: 'easeOut', delay: 0.2 }}
          className="absolute w-px h-64 bg-gradient-to-b from-transparent via-gold-500/20 to-transparent"
        />
        <motion.div
          initial={{ scaleX: 0, opacity: 0 }}
          animate={{ scaleX: 1, opacity: 1 }}
          transition={{ duration: 1.5, ease: 'easeOut', delay: 0.4 }}
          className="absolute h-px w-64 bg-gradient-to-r from-transparent via-gold-500/20 to-transparent"
        />
      </div>

      {/* Corner ornaments */}
      <div className="absolute top-24 left-8 w-16 h-16 border-l border-t border-gold-500/20" />
      <div className="absolute top-24 right-8 w-16 h-16 border-r border-t border-gold-500/20" />
      <div className="absolute bottom-8 left-8 w-16 h-16 border-l border-b border-gold-500/20" />
      <div className="absolute bottom-8 right-8 w-16 h-16 border-r border-b border-gold-500/20" />

      {/* Content */}
      <div className="relative z-10 text-center max-w-5xl mx-auto px-5 pt-24">
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.3 }}
          className="section-subtitle mb-6"
        >
          New Testament Assembly Worldwide
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.5 }}
          className="font-display text-5xl md:text-7xl lg:text-8xl text-white leading-[1.1] mb-6"
        >
          Welcome to
          <span className="block text-gold-400 italic">Testimony Parish</span>
        </motion.h1>

        <motion.div
          initial={{ scaleX: 0 }}
          animate={{ scaleX: 1 }}
          transition={{ duration: 0.8, delay: 0.9 }}
          className="gold-line mx-auto"
        />

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 1.1 }}
          className="font-body text-white/60 text-lg md:text-xl max-w-2xl mx-auto mt-6 mb-10 leading-relaxed"
        >
          A community of faith, hope, and love — where every life becomes a testimony of God's grace and power.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 1.3 }}
          className="flex flex-col sm:flex-row gap-4 justify-center"
        >
          <Link to="/events" className="btn-gold flex items-center justify-center gap-2 group">
            Upcoming Events
            <HiArrowRight className="group-hover:translate-x-1 transition-transform" />
          </Link>
          <Link to="/about" className="btn-outline-gold flex items-center justify-center gap-2">
            Our Story
          </Link>
        </motion.div>

        {/* Scroll cue */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 2, duration: 1 }}
          className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
        >
          <span className="font-sans text-white/30 text-xs tracking-widest uppercase">Scroll</span>
          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{ repeat: Infinity, duration: 1.5 }}
            className="w-px h-10 bg-gradient-to-b from-gold-500/50 to-transparent"
          />
        </motion.div>
      </div>
    </section>
  )
}
