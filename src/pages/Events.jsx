import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { getEvents } from '../utils/api'
import { format } from 'date-fns'
import { HiCalendar, HiLocationMarker, HiClock, HiSearch, HiFilter } from 'react-icons/hi'
import PublicLayout from '../components/layout/PublicLayout'
import AOS from 'aos'

const CATEGORIES = ['All', 'Sunday Service', 'Prayer Meeting', 'Bible Study', 'Youth Program', 'Special Event', 'Conference', 'Outreach', 'Other']

export default function Events() {
  const [events, setEvents] = useState([])
  const [loading, setLoading] = useState(true)
  const [category, setCategory] = useState('All')
  const [search, setSearch] = useState('')

  useEffect(() => {
    AOS.init({ duration: 600, once: true })
  }, [])

  useEffect(() => {
    setLoading(true)
    const params = category !== 'All' ? { category } : {}
    getEvents(params)
      .then((r) => setEvents(r.data.data))
      .catch(() => {})
      .finally(() => setLoading(false))
  }, [category])

  const filtered = events.filter((ev) =>
    ev.title.toLowerCase().includes(search.toLowerCase()) ||
    ev.location.toLowerCase().includes(search.toLowerCase())
  )

  return (
    <PublicLayout>
      {/* Page Hero */}
      <div className="page-hero bg-navy-950 pt-24 pb-16 relative overflow-hidden">
        <div className="absolute inset-0 bg-cross-pattern opacity-20" />
        <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-gold-500/30 to-transparent" />
        <div className="max-w-7xl mx-auto px-5 relative z-10">
          <p className="section-subtitle mb-3" data-aos="fade-up">What's Coming</p>
          <h1 className="section-title" data-aos="fade-up" data-aos-delay="100">Upcoming Events</h1>
          <span className="gold-line" data-aos="fade-up" data-aos-delay="150" />
          <p className="font-body text-white/50 max-w-lg mt-3" data-aos="fade-up" data-aos-delay="200">
            Register for events, programmes, and gatherings happening at Testimony Parish.
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-5 py-14">
        {/* Filters */}
        <div className="flex flex-col md:flex-row gap-4 mb-10" data-aos="fade-up">
          {/* Search */}
          <div className="relative flex-1">
            <HiSearch className="absolute left-4 top-1/2 -translate-y-1/2 text-white/30" size={17} />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search events..."
              className="input-field pl-11"
            />
          </div>

          {/* Category filter */}
          <div className="flex gap-2 flex-wrap">
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                onClick={() => setCategory(cat)}
                className={`font-sans text-xs px-4 py-2.5 rounded-sm border transition-all tracking-wide uppercase ${
                  category === cat
                    ? 'bg-gold-500 border-gold-500 text-navy-950 font-semibold'
                    : 'border-white/20 text-white/50 hover:border-white/40 hover:text-white/80'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Events Grid */}
        {loading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[...Array(6)].map((_, i) => (
              <div key={i} className="card-glass h-72 animate-pulse" />
            ))}
          </div>
        ) : filtered.length === 0 ? (
          <div className="text-center py-24">
            <p className="font-display text-white/20 text-4xl mb-3">No Events Found</p>
            <p className="font-body text-white/40 italic">Check back soon for upcoming programmes.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filtered.map((ev, i) => (
              <Link
                key={ev._id}
                to={`/events/${ev._id}`}
                data-aos="fade-up"
                data-aos-delay={i % 3 * 80}
                className="card-glass group hover:border-gold-500/30 transition-all duration-300 overflow-hidden flex flex-col"
              >
                {/* Image */}
                <div className="h-48 bg-navy-800 relative overflow-hidden flex-shrink-0">
                  {ev.imageUrl ? (
                    <img src={ev.imageUrl} alt={ev.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                  ) : (
                    <div className="w-full h-full flex flex-col items-center justify-center gap-2 bg-gradient-to-br from-navy-800 to-navy-900">
                      <HiCalendar className="text-gold-500/40" size={36} />
                    </div>
                  )}
                  <div className="absolute inset-0 bg-gradient-to-t from-navy-950/70 to-transparent" />
                  {ev.isFeatured && (
                    <span className="absolute top-3 right-3 bg-gold-500 text-navy-950 font-sans text-xs font-bold px-2 py-0.5 tracking-wider">FEATURED</span>
                  )}
                  <span className="absolute top-3 left-3 bg-navy-950/70 backdrop-blur-sm border border-white/10 text-white/70 font-sans text-xs px-2.5 py-1">
                    {ev.category}
                  </span>
                </div>

                <div className="p-5 flex-1 flex flex-col">
                  <h3 className="font-display text-white text-base leading-snug mb-4 group-hover:text-gold-300 transition-colors line-clamp-2">
                    {ev.title}
                  </h3>

                  <div className="space-y-2 mt-auto">
                    <div className="flex items-center gap-2 text-white/40 text-xs font-sans">
                      <HiCalendar className="text-gold-500 flex-shrink-0" size={13} />
                      {format(new Date(ev.date), 'EEEE, MMMM d, yyyy')}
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

                  <div className="mt-4 pt-4 border-t border-white/5 flex items-center justify-between">
                    {ev.capacity ? (
                      <span className="font-sans text-xs text-white/30">
                        {ev.registrationCount || 0}/{ev.capacity} registered
                      </span>
                    ) : (
                      <span className="font-sans text-xs text-white/30">Open registration</span>
                    )}
                    <span className="font-sans text-xs text-gold-400 group-hover:gap-2 flex items-center gap-1 transition-all">
                      Register →
                    </span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        )}
      </div>
    </PublicLayout>
  )
}
