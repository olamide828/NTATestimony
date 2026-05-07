import { useState, useEffect } from 'react'
import { getHighlights } from '../utils/api'
import { format } from 'date-fns'
import { HiX, HiPlay, HiPhotograph } from 'react-icons/hi'
import PublicLayout from '../components/layout/PublicLayout'
import { motion, AnimatePresence } from 'framer-motion'
import AOS from 'aos'

export default function Highlights() {
  const [highlights, setHighlights] = useState([])
  const [loading, setLoading] = useState(true)
  const [selected, setSelected] = useState(null)
  const [mediaIndex, setMediaIndex] = useState(0)

  useEffect(() => {
    AOS.init({ duration: 600, once: true })
    getHighlights()
      .then((r) => setHighlights(r.data.data))
      .catch(() => {})
      .finally(() => setLoading(false))
  }, [])

  const openLightbox = (highlight, idx = 0) => {
    setSelected(highlight)
    setMediaIndex(idx)
    document.body.style.overflow = 'hidden'
  }

  const closeLightbox = () => {
    setSelected(null)
    document.body.style.overflow = ''
  }

  return (
    <PublicLayout>
      {/* Hero */}
      <div className="page-hero bg-navy-950 pt-24 pb-16 relative overflow-hidden">
        <div className="absolute inset-0 bg-cross-pattern opacity-20" />
        <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-gold-500/30 to-transparent" />
        <div className="max-w-7xl mx-auto px-5 relative z-10">
          <p className="section-subtitle mb-3">Gallery & Moments</p>
          <h1 className="section-title">Highlights</h1>
          <span className="gold-line" />
          <p className="font-body text-white/50 max-w-lg mt-3">
            A glimpse into the moments of worship, fellowship, and community that make Testimony Parish special.
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-5 py-16">
        {loading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[...Array(6)].map((_, i) => (
              <div key={i} className="card-glass h-72 animate-pulse" />
            ))}
          </div>
        ) : highlights.length === 0 ? (
          <div className="text-center py-24">
            <HiPhotograph className="text-white/10 mx-auto mb-4" size={64} />
            <p className="font-display text-white/20 text-3xl">No highlights yet</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {highlights.map((h, i) => (
              <div
                key={h._id}
                data-aos="fade-up"
                data-aos-delay={i % 3 * 80}
                className="card-glass overflow-hidden group cursor-pointer hover:border-gold-500/30 transition-all duration-300"
                onClick={() => openLightbox(h, 0)}
              >
                {/* Thumbnail */}
                <div className="relative h-52 overflow-hidden bg-navy-800">
                  {h.media?.[0] ? (
                    <>
                      {h.media[0].resourceType === 'video' ? (
                        <>
                          <img
                            src={h.media[0].thumbnailUrl || h.media[0].url}
                            alt={h.title}
                            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                          />
                          <div className="absolute inset-0 flex items-center justify-center">
                            <div className="w-12 h-12 rounded-full bg-gold-500/90 flex items-center justify-center shadow-lg">
                              <HiPlay className="text-navy-950 ml-0.5" size={20} />
                            </div>
                          </div>
                        </>
                      ) : (
                        <img
                          src={h.media[0].url}
                          alt={h.title}
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                        />
                      )}
                    </>
                  ) : (
                    <div className="w-full h-full flex items-center justify-center">
                      <HiPhotograph className="text-white/10" size={48} />
                    </div>
                  )}
                  <div className="absolute inset-0 bg-gradient-to-t from-navy-950/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />

                  {/* Media count badge */}
                  {h.media?.length > 1 && (
                    <span className="absolute top-3 right-3 bg-navy-950/80 border border-white/10 text-white/70 font-sans text-xs px-2 py-0.5">
                      +{h.media.length}
                    </span>
                  )}
                </div>

                <div className="p-5">
                  <h3 className="font-display text-white text-base mb-2 group-hover:text-gold-300 transition-colors">{h.title}</h3>
                  {h.description && (
                    <p className="font-body text-white/40 text-sm leading-relaxed line-clamp-2 mb-3">{h.description}</p>
                  )}
                  <div className="flex items-center justify-between">
                    <span className="font-sans text-white/30 text-xs">
                      {format(new Date(h.createdAt), 'MMM d, yyyy')}
                    </span>
                    {h.relatedEvent && (
                      <span className="font-sans text-xs text-gold-400/70 border border-gold-500/20 px-2 py-0.5">
                        {h.relatedEvent.title}
                      </span>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Lightbox */}
      <AnimatePresence>
        {selected && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] bg-black/90 backdrop-blur-sm flex items-center justify-center p-4"
            onClick={closeLightbox}
          >
            <motion.div
              initial={{ scale: 0.95 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0.95 }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-w-4xl w-full max-h-[90vh] flex flex-col"
            >
              <button
                onClick={closeLightbox}
                className="absolute -top-10 right-0 text-white/50 hover:text-white transition-colors"
              >
                <HiX size={24} />
              </button>

              {/* Media display */}
              <div className="bg-navy-950 rounded-sm overflow-hidden flex-1 flex items-center justify-center min-h-0">
                {selected.media?.[mediaIndex]?.resourceType === 'video' ? (
                  <video
                    src={selected.media[mediaIndex].url}
                    controls
                    autoPlay
                    className="max-h-[70vh] max-w-full"
                  />
                ) : (
                  <img
                    src={selected.media?.[mediaIndex]?.url}
                    alt={selected.title}
                    className="max-h-[70vh] max-w-full object-contain"
                  />
                )}
              </div>

              {/* Caption */}
              <div className="bg-navy-950 p-4 border-t border-white/10">
                <h3 className="font-display text-white text-base">{selected.title}</h3>
                {selected.description && (
                  <p className="font-body text-white/50 text-sm mt-1">{selected.description}</p>
                )}
              </div>

              {/* Thumbnail strip */}
              {selected.media?.length > 1 && (
                <div className="flex gap-2 mt-3 overflow-x-auto pb-1">
                  {selected.media.map((m, idx) => (
                    <button
                      key={idx}
                      onClick={() => setMediaIndex(idx)}
                      className={`flex-shrink-0 w-16 h-16 rounded-sm overflow-hidden border-2 transition-all ${
                        mediaIndex === idx ? 'border-gold-500' : 'border-transparent opacity-50 hover:opacity-80'
                      }`}
                    >
                      <img
                        src={m.thumbnailUrl || m.url}
                        alt=""
                        className="w-full h-full object-cover"
                      />
                    </button>
                  ))}
                </div>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </PublicLayout>
  )
}
