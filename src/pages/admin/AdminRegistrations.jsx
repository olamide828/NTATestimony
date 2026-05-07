import { useState, useEffect } from 'react'
import { adminAllRegistrations, adminGetEvents, adminGetRegistrations, adminUpdateRegistrationStatus } from '../../utils/api'
import { format } from 'date-fns'
import { toast } from 'sonner'
import { HiUsers, HiSearch } from 'react-icons/hi'

export default function AdminRegistrations() {
  const [registrations, setRegistrations] = useState([])
  const [events, setEvents] = useState([])
  const [selectedEvent, setSelectedEvent] = useState('all')
  const [search, setSearch] = useState('')
  const [loading, setLoading] = useState(true)
  const [stats, setStats] = useState(null)

  useEffect(() => {
    adminGetEvents().then((r) => setEvents(r.data.data)).catch(() => {})
  }, [])

  useEffect(() => {
    setLoading(true)
    const fetch = selectedEvent === 'all'
      ? adminAllRegistrations()
      : adminGetRegistrations(selectedEvent)

    fetch
      .then((r) => {
        if (selectedEvent !== 'all') {
          setRegistrations(r.data.data)
          setStats(r.data.stats)
        } else {
          setRegistrations(r.data.data)
          setStats(null)
        }
      })
      .catch(() => toast.error('Failed to load registrations.'))
      .finally(() => setLoading(false))
  }, [selectedEvent])

  const updateStatus = async (id, status) => {
    try {
      await adminUpdateRegistrationStatus(id, status)
      setRegistrations((prev) => prev.map((r) => r._id === id ? { ...r, status } : r))
      toast.success(`Status updated to ${status}.`)
    } catch {
      toast.error('Failed to update status.')
    }
  }

  const filtered = registrations.filter((r) => {
    const q = search.toLowerCase()
    return (
      r.firstName?.toLowerCase().includes(q) ||
      r.lastName?.toLowerCase().includes(q) ||
      r.email?.toLowerCase().includes(q) ||
      r.confirmationCode?.toLowerCase().includes(q)
    )
  })

  return (
    <div className="max-w-6xl mx-auto">
      <div className="mb-8">
        <h1 className="font-display text-white text-2xl">Registrations</h1>
        <p className="font-sans text-white/40 text-sm mt-0.5">Manage event registrations</p>
      </div>

      {/* Stats (when event selected) */}
      {stats && (
        <div className="grid grid-cols-2 sm:grid-cols-5 gap-4 mb-6">
          {[
            { label: 'Total', value: stats.total },
            { label: 'Confirmed', value: stats.confirmed },
            { label: 'Cancelled', value: stats.cancelled },
            { label: 'Members', value: stats.members },
            { label: 'Total Guests', value: stats.totalGuests },
          ].map(({ label, value }) => (
            <div key={label} className="card-glass p-4 text-center">
              <p className="font-display text-white text-2xl">{value}</p>
              <p className="font-sans text-white/40 text-xs mt-0.5">{label}</p>
            </div>
          ))}
        </div>
      )}

      {/* Filters */}
      <div className="flex flex-col sm:flex-row gap-3 mb-6">
        <div className="relative flex-1">
          <HiSearch className="absolute left-3 top-1/2 -translate-y-1/2 text-white/30" size={16} />
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search by name, email, or code..."
            className="input-field pl-10"
          />
        </div>
        <select
          value={selectedEvent}
          onChange={(e) => setSelectedEvent(e.target.value)}
          className="input-field sm:w-64"
        >
          <option value="all" className="bg-navy-900">All Events</option>
          {events.map((ev) => (
            <option key={ev._id} value={ev._id} className="bg-navy-900">{ev.title}</option>
          ))}
        </select>
      </div>

      {loading ? (
        <div className="space-y-3">
          {[...Array(6)].map((_, i) => <div key={i} className="card-glass h-16 animate-pulse" />)}
        </div>
      ) : filtered.length === 0 ? (
        <div className="card-glass py-20 text-center">
          <HiUsers className="text-white/10 mx-auto mb-3" size={48} />
          <p className="font-display text-white/30 text-xl">No registrations found</p>
        </div>
      ) : (
        <div className="card-glass overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-white/10">
                  {['Name', 'Email', 'Event', 'Code', 'Guests', 'Status', 'Date', ''].map((h) => (
                    <th key={h} className="text-left px-5 py-3 font-sans text-xs text-white/30 tracking-widest uppercase whitespace-nowrap">
                      {h}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-white/5">
                {filtered.map((r) => (
                  <tr key={r._id} className="hover:bg-white/3 transition-colors group">
                    <td className="px-5 py-4 whitespace-nowrap">
                      <div className="flex items-center gap-3">
                        <div className="w-7 h-7 rounded-full bg-gold-500/10 border border-gold-500/20 flex items-center justify-center flex-shrink-0">
                          <span className="font-display text-gold-400 text-xs">{r.firstName?.charAt(0)}</span>
                        </div>
                        <div>
                          <p className="font-sans text-white text-sm">{r.firstName} {r.lastName}</p>
                          {r.isMember && <span className="font-sans text-xs text-gold-400/70">Member</span>}
                        </div>
                      </div>
                    </td>
                    <td className="px-5 py-4 font-sans text-white/50 text-sm">{r.email}</td>
                    <td className="px-5 py-4 font-sans text-white/50 text-xs max-w-[160px] truncate">
                      {r.event?.title || '—'}
                    </td>
                    <td className="px-5 py-4">
                      <span className="font-sans text-xs text-gold-400 font-mono">{r.confirmationCode}</span>
                    </td>
                    <td className="px-5 py-4 font-sans text-white/50 text-sm text-center">{r.numberOfGuests}</td>
                    <td className="px-5 py-4">
                      <select
                        value={r.status}
                        onChange={(e) => updateStatus(r._id, e.target.value)}
                        className={`font-sans text-xs px-2 py-1 rounded-sm border bg-transparent cursor-pointer transition-colors ${
                          r.status === 'confirmed' ? 'text-emerald-400 border-emerald-500/30' :
                          r.status === 'cancelled' ? 'text-red-400 border-red-500/30' :
                          'text-white/40 border-white/20'
                        }`}
                      >
                        <option value="confirmed" className="bg-navy-900 text-white">confirmed</option>
                        <option value="pending" className="bg-navy-900 text-white">pending</option>
                        <option value="cancelled" className="bg-navy-900 text-white">cancelled</option>
                      </select>
                    </td>
                    <td className="px-5 py-4 font-sans text-white/30 text-xs whitespace-nowrap">
                      {format(new Date(r.createdAt), 'MMM d, yyyy')}
                    </td>
                    <td className="px-5 py-4" />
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
