import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { getEvents } from '../../utils/api'
import { format } from 'date-fns'
import { HiArrowRight, HiCalendar, HiLocationMarker, HiClock } from 'react-icons/hi'
import AOS from 'aos'

export default function HomeEvents() {
  const [events, setEvents] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    AOS.init({ duration: 700, once: true })
    getEvents({ featured: true })
      .then((r) => setEvents(r.data.data.slice(0, 3)))
      .catch(() => {})
      .finally(() => setLoading(false))
  }, [])

  return (
    <section className="py-24 bg-navy-900/50 relative">
      <div className="absolute inset-0 bg-cross-pattern opacity-20" />

      <div className="max-w-7xl mx-auto px-5 relative z-10">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-14 gap-4">
          <div data-aos="fade-right">
            <p className="section-subtitle mb-3">What's Coming</p>
            <h2 className="section-title">Upcoming Events</h2>
            <span className="gold-line" />
          </div>
          <Link
            to="/events"
            data-aos="fade-left"
            className="flex items-center gap-2 font-sans text-sm text-gold-400 hover:text-gold-300 transition-colors group tracking-wider uppercase"
          >
            View All Events
            <HiArrowRight className="group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>

        {loading ? (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[1, 2, 3].map((i) => (
              <div key={i} className="card-glass h-64 animate-pulse" />
            ))}
          </div>
        ) : events.length === 0 ? (
          <div className="text-center py-16">
            <p className="font-body text-white/40 text-lg italic">No upcoming events at this time.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {events.map((ev, i) => (
              <Link
                key={ev._id}
                to={`/events/${ev._id}`}
                data-aos="fade-up"
                data-aos-delay={i * 100}
                className="card-glass group hover:border-gold-500/30 transition-all duration-300 overflow-hidden flex flex-col"
              >
                {/* Image or category banner */}
                <div className="h-44 bg-navy-800 relative overflow-hidden flex-shrink-0">
                  {ev.imageUrl ? (
                    <img src={ev.imageUrl} alt={ev.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-navy-800 to-navy-900">
                      <span className="font-display text-gold-500/30 text-3xl">{ev.category?.charAt(0) || 'E'}</span>
                    </div>
                  )}
                  <div className="absolute inset-0 bg-gradient-to-t from-navy-950/80 to-transparent" />
                  <span className="absolute top-3 left-3 bg-gold-500/90 text-navy-950 font-sans text-xs font-semibold px-2.5 py-1 rounded-sm tracking-wide">
                    {ev.category || 'Event'}
                  </span>
                </div>

                <div className="p-5 flex flex-col flex-1">
                  <h3 className="font-display text-white text-base leading-snug mb-3 group-hover:text-gold-300 transition-colors line-clamp-2">
                    {ev.title}
                  </h3>
                  <div className="space-y-1.5 mt-auto">
                    <div className="flex items-center gap-2 text-white/40 text-xs font-sans">
                      <HiCalendar className="text-gold-500 flex-shrink-0" size={13} />
                      {format(new Date(ev.date), 'EEE, MMM d, yyyy')}
                    </div>
                    <div className="flex items-center gap-2 text-white/40 text-xs font-sans">
                      <HiClock className="text-gold-500 flex-shrink-0" size={13} />
                      {ev.time}
                    </div>
                    <div className="flex items-center gap-2 text-white/40 text-xs font-sans">
                      <HiLocationMarker className="text-gold-500 flex-shrink-0" size={13} />
                      <span className="truncate">{ev.location}</span>
                    </div>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        )}
      </div>
    </section>
  )
}
