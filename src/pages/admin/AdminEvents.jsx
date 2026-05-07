import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { adminGetEvents, adminDeleteEvent } from '../../utils/api'
import { format } from 'date-fns'
import { toast } from 'sonner'
import { HiPlus, HiPencil, HiTrash, HiEye, HiEyeOff, HiCalendar } from 'react-icons/hi'

export default function AdminEvents() {
  const [events, setEvents] = useState([])
  const [loading, setLoading] = useState(true)
  const [filter, setFilter] = useState('all')
  const [deleting, setDeleting] = useState(null)

  const load = () => {
    setLoading(true)
    const params = filter !== 'all' ? { status: filter } : {}
    adminGetEvents(params)
      .then((r) => setEvents(r.data.data))
      .catch(() => toast.error('Failed to load events.'))
      .finally(() => setLoading(false))
  }

  useEffect(() => { load() }, [filter])

  const handleDelete = async (ev) => {
    if (!confirm(`Delete "${ev.title}" and all its registrations?`)) return
    setDeleting(ev._id)
    try {
      await adminDeleteEvent(ev._id)
      toast.success('Event deleted.')
      setEvents((prev) => prev.filter((e) => e._id !== ev._id))
    } catch {
      toast.error('Failed to delete event.')
    } finally {
      setDeleting(null)
    }
  }

  const filters = [
    { value: 'all', label: 'All Events' },
    { value: 'upcoming', label: 'Upcoming' },
    { value: 'past', label: 'Past' },
    { value: 'published', label: 'Published' },
    { value: 'unpublished', label: 'Unpublished' },
  ]

  return (
    <div className="max-w-6xl mx-auto">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="font-display text-white text-2xl">Events</h1>
          <p className="font-sans text-white/40 text-sm mt-0.5">{events.length} event{events.length !== 1 ? 's' : ''}</p>
        </div>
        <Link to="/admin/events/new" className="btn-gold flex items-center gap-2 text-xs">
          <HiPlus size={16} />
          New Event
        </Link>
      </div>

      {/* Filter tabs */}
      <div className="flex gap-2 mb-6 flex-wrap">
        {filters.map((f) => (
          <button
            key={f.value}
            onClick={() => setFilter(f.value)}
            className={`font-sans text-xs px-4 py-2 rounded-sm border transition-all tracking-wide ${
              filter === f.value
                ? 'bg-gold-500 border-gold-500 text-navy-950 font-semibold'
                : 'border-white/20 text-white/50 hover:border-white/40'
            }`}
          >
            {f.label}
          </button>
        ))}
      </div>

      {loading ? (
        <div className="space-y-3">
          {[...Array(5)].map((_, i) => <div key={i} className="card-glass h-16 animate-pulse" />)}
        </div>
      ) : events.length === 0 ? (
        <div className="card-glass py-20 text-center">
          <HiCalendar className="text-white/10 mx-auto mb-3" size={48} />
          <p className="font-display text-white/30 text-xl">No events found</p>
          <Link to="/admin/events/new" className="btn-gold inline-flex items-center gap-2 mt-6 text-xs">
            <HiPlus size={14} />
            Create First Event
          </Link>
        </div>
      ) : (
        <div className="card-glass overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-white/10">
                  <th className="text-left px-5 py-3 font-sans text-xs text-white/30 tracking-widest uppercase">Event</th>
                  <th className="text-left px-5 py-3 font-sans text-xs text-white/30 tracking-widest uppercase hidden md:table-cell">Date</th>
                  <th className="text-left px-5 py-3 font-sans text-xs text-white/30 tracking-widest uppercase hidden lg:table-cell">Category</th>
                  <th className="text-left px-5 py-3 font-sans text-xs text-white/30 tracking-widest uppercase hidden md:table-cell">Registered</th>
                  <th className="text-left px-5 py-3 font-sans text-xs text-white/30 tracking-widest uppercase">Status</th>
                  <th className="px-5 py-3" />
                </tr>
              </thead>
              <tbody className="divide-y divide-white/5">
                {events.map((ev) => (
                  <tr key={ev._id} className="hover:bg-white/3 transition-colors group">
                    <td className="px-5 py-4">
                      <div className="flex items-center gap-3">
                        {ev.imageUrl ? (
                          <img src={ev.imageUrl} alt="" className="w-10 h-10 rounded-sm object-cover flex-shrink-0" />
                        ) : (
                          <div className="w-10 h-10 rounded-sm bg-gold-500/10 flex items-center justify-center flex-shrink-0">
                            <HiCalendar className="text-gold-400" size={16} />
                          </div>
                        )}
                        <div>
                          <p className="font-sans text-white text-sm font-medium">{ev.title}</p>
                          <p className="font-sans text-white/30 text-xs md:hidden">
                            {format(new Date(ev.date), 'MMM d, yyyy')}
                          </p>
                        </div>
                      </div>
                    </td>
                    <td className="px-5 py-4 hidden md:table-cell">
                      <p className="font-sans text-white/60 text-sm">{format(new Date(ev.date), 'MMM d, yyyy')}</p>
                      <p className="font-sans text-white/30 text-xs">{ev.time}</p>
                    </td>
                    <td className="px-5 py-4 hidden lg:table-cell">
                      <span className="font-sans text-xs text-white/50 border border-white/10 px-2 py-0.5">{ev.category}</span>
                    </td>
                    <td className="px-5 py-4 hidden md:table-cell">
                      <Link
                        to={`/admin/registrations?event=${ev._id}`}
                        className="font-sans text-sm text-gold-400 hover:underline"
                      >
                        {ev.registrationCount ?? 0}
                        {ev.capacity ? `/${ev.capacity}` : ''}
                      </Link>
                    </td>
                    <td className="px-5 py-4">
                      <div className="flex items-center gap-1.5">
                        {ev.isPublished ? (
                          <span className="flex items-center gap-1.5 font-sans text-xs text-emerald-400">
                            <HiEye size={12} /> Published
                          </span>
                        ) : (
                          <span className="flex items-center gap-1.5 font-sans text-xs text-white/30">
                            <HiEyeOff size={12} /> Draft
                          </span>
                        )}
                        {ev.isFeatured && (
                          <span className="font-sans text-xs bg-gold-500/10 text-gold-400 border border-gold-500/20 px-1.5 py-0.5">★</span>
                        )}
                      </div>
                    </td>
                    <td className="px-5 py-4">
                      <div className="flex items-center gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                        <Link
                          to={`/admin/events/edit/${ev._id}`}
                          className="w-7 h-7 rounded-sm bg-white/5 hover:bg-white/10 flex items-center justify-center text-white/50 hover:text-white transition-colors"
                        >
                          <HiPencil size={13} />
                        </Link>
                        <button
                          onClick={() => handleDelete(ev)}
                          disabled={deleting === ev._id}
                          className="w-7 h-7 rounded-sm bg-white/5 hover:bg-red-500/20 flex items-center justify-center text-white/50 hover:text-red-400 transition-colors disabled:opacity-50"
                        >
                          <HiTrash size={13} />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  )
}
