import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { getDashboard } from '../../utils/api'
import { format } from 'date-fns'
import { HiCalendar, HiUsers, HiPhotograph, HiClock, HiArrowRight } from 'react-icons/hi'
import { useAuth } from '../../context/AuthContext'

function StatCard({ icon: Icon, label, value, sub, to, color = 'gold' }) {
  const colors = {
    gold: 'text-gold-400 bg-gold-500/10 border-gold-500/20',
    blue: 'text-blue-400 bg-blue-500/10 border-blue-500/20',
    green: 'text-emerald-400 bg-emerald-500/10 border-emerald-500/20',
  }
  return (
    <Link to={to} className="card-glass p-6 hover:border-white/20 transition-all group">
      <div className="flex items-start justify-between mb-4">
        <div className={`w-10 h-10 rounded-sm border flex items-center justify-center ${colors[color]}`}>
          <Icon size={18} />
        </div>
        <HiArrowRight className="text-white/20 group-hover:text-white/50 transition-colors" size={16} />
      </div>
      <p className="font-display text-white text-3xl font-semibold mb-1">{value ?? '—'}</p>
      <p className="font-sans text-white/50 text-sm">{label}</p>
      {sub && <p className="font-sans text-white/30 text-xs mt-1">{sub}</p>}
    </Link>
  )
}

export default function AdminDashboard() {
  const { admin } = useAuth()
  const [data, setData] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    getDashboard()
      .then((r) => setData(r.data.data))
      .catch(() => {})
      .finally(() => setLoading(false))
  }, [])

  const hour = new Date().getHours()
  const greeting = hour < 12 ? 'Good morning' : hour < 17 ? 'Good afternoon' : 'Good evening'

  return (
    <div className="max-w-6xl mx-auto">
      {/* Header */}
      <div className="mb-8">
        <p className="font-sans text-white/40 text-sm">{greeting},</p>
        <h1 className="font-display text-white text-3xl">{admin?.name}</h1>
        <p className="font-sans text-white/30 text-xs mt-1 tracking-wide uppercase">
          {format(new Date(), 'EEEE, MMMM d, yyyy')}
        </p>
      </div>

      {/* Stats */}
      {loading ? (
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-5 mb-10">
          {[...Array(4)].map((_, i) => (
            <div key={i} className="card-glass h-32 animate-pulse" />
          ))}
        </div>
      ) : (
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-5 mb-10">
          <StatCard icon={HiCalendar} label="Total Events" value={data?.totalEvents} to="/admin/events" color="gold" />
          <StatCard icon={HiClock} label="Upcoming Events" value={data?.upcomingEvents} to="/admin/events?status=upcoming" color="blue" />
          <StatCard icon={HiUsers} label="Registrations" value={data?.totalRegistrations} to="/admin/registrations" color="green" />
          <StatCard icon={HiPhotograph} label="Highlights" value="—" to="/admin/highlights" color="gold" />
        </div>
      )}

      {/* Recent Registrations */}
      <div className="card-glass overflow-hidden">
        <div className="flex items-center justify-between p-5 border-b border-white/10">
          <h2 className="font-display text-white text-base tracking-wide">Recent Registrations</h2>
          <Link to="/admin/registrations" className="font-sans text-xs text-gold-400 hover:text-gold-300 transition-colors">
            View All →
          </Link>
        </div>

        {loading ? (
          <div className="p-5 space-y-3">
            {[...Array(5)].map((_, i) => <div key={i} className="h-10 bg-white/5 rounded-sm animate-pulse" />)}
          </div>
        ) : data?.recentRegistrations?.length === 0 ? (
          <div className="p-10 text-center text-white/30 font-body italic">No registrations yet.</div>
        ) : (
          <div className="divide-y divide-white/5">
            {data?.recentRegistrations?.map((r) => (
              <div key={r._id} className="flex items-center gap-4 px-5 py-4">
                <div className="w-8 h-8 rounded-full bg-gold-500/10 border border-gold-500/20 flex items-center justify-center flex-shrink-0">
                  <span className="font-display text-gold-400 text-xs">{r.firstName?.charAt(0)}</span>
                </div>
                <div className="flex-1 min-w-0">
                  <p className="font-sans text-white text-sm truncate">{r.firstName} {r.lastName}</p>
                  <p className="font-sans text-white/40 text-xs truncate">{r.event?.title}</p>
                </div>
                <div className="text-right flex-shrink-0">
                  <span className={`font-sans text-xs px-2 py-0.5 rounded-sm ${
                    r.status === 'confirmed' ? 'bg-emerald-500/10 text-emerald-400' :
                    r.status === 'cancelled' ? 'bg-red-500/10 text-red-400' :
                    'bg-white/5 text-white/40'
                  }`}>
                    {r.status}
                  </span>
                  <p className="font-sans text-white/20 text-xs mt-1">{format(new Date(r.createdAt), 'MMM d')}</p>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Quick Actions */}
      <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-4">
        <Link
          to="/admin/events/new"
          className="card-glass p-5 flex items-center gap-4 hover:border-gold-500/30 transition-all group"
        >
          <div className="w-10 h-10 rounded-sm bg-gold-500/10 border border-gold-500/20 flex items-center justify-center">
            <HiCalendar className="text-gold-400" size={18} />
          </div>
          <div>
            <p className="font-sans text-white text-sm font-medium">Create New Event</p>
            <p className="font-sans text-white/40 text-xs">Publish an upcoming programme</p>
          </div>
          <HiArrowRight className="ml-auto text-white/20 group-hover:text-gold-400 transition-colors" size={16} />
        </Link>
        <Link
          to="/admin/highlights"
          className="card-glass p-5 flex items-center gap-4 hover:border-gold-500/30 transition-all group"
        >
          <div className="w-10 h-10 rounded-sm bg-gold-500/10 border border-gold-500/20 flex items-center justify-center">
            <HiPhotograph className="text-gold-400" size={18} />
          </div>
          <div>
            <p className="font-sans text-white text-sm font-medium">Add Highlights</p>
            <p className="font-sans text-white/40 text-xs">Upload photos and videos</p>
          </div>
          <HiArrowRight className="ml-auto text-white/20 group-hover:text-gold-400 transition-colors" size={16} />
        </Link>
      </div>
    </div>
  )
}
