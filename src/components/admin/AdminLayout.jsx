import { useState } from 'react'
import { Outlet, NavLink, Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../../context/AuthContext'
import {
  HiViewGrid, HiCalendar, HiUsers, HiPhotograph,
  HiLogout, HiMenuAlt2, HiX, HiChevronRight
} from 'react-icons/hi'

const navItems = [
  { to: '/admin', end: true, icon: HiViewGrid, label: 'Dashboard' },
  { to: '/admin/events', icon: HiCalendar, label: 'Events' },
  { to: '/admin/registrations', icon: HiUsers, label: 'Registrations' },
  { to: '/admin/highlights', icon: HiPhotograph, label: 'Highlights' },
]

export default function AdminLayout() {
  const { admin, logout } = useAuth()
  const navigate = useNavigate()
  const [sidebarOpen, setSidebarOpen] = useState(false)

  const handleLogout = () => {
    logout()
    navigate('/admin/login')
  }

  const Sidebar = ({ mobile = false }) => (
    <aside className={`${mobile ? 'w-64' : 'hidden lg:flex w-64'} flex-col bg-navy-950 border-r border-white/10 h-full`}>
      {/* Logo */}
      <div className="p-6 border-b border-white/10">
        <Link to="/" className="block">
          <p className="font-sans text-gold-400 text-xs tracking-[0.2em] uppercase">New Testament Assembly</p>
          <p className="font-display text-white text-lg leading-tight mt-0.5">Testimony Parish</p>
        </Link>
        <span className="inline-block mt-2 font-sans text-xs text-navy-400 bg-white/5 border border-white/10 px-2 py-0.5 rounded-sm">
          Admin Panel
        </span>
      </div>

      {/* Nav */}
      <nav className="flex-1 p-4 space-y-1 overflow-y-auto">
        {navItems.map(({ to, end, icon: Icon, label }) => (
          <NavLink
            key={to}
            to={to}
            end={end}
            onClick={() => setSidebarOpen(false)}
            className={({ isActive }) =>
              `flex items-center gap-3 px-4 py-3 rounded-sm font-sans text-sm transition-all group ${
                isActive
                  ? 'bg-gold-500/10 text-gold-400 border border-gold-500/20'
                  : 'text-white/50 hover:text-white hover:bg-white/5'
              }`
            }
          >
            <Icon size={17} />
            {label}
            <HiChevronRight className="ml-auto opacity-0 group-hover:opacity-50 transition-opacity" size={14} />
          </NavLink>
        ))}
      </nav>

      {/* User */}
      <div className="p-4 border-t border-white/10">
        <div className="flex items-center gap-3 mb-3">
          <div className="w-8 h-8 rounded-full bg-gold-500/20 border border-gold-500/30 flex items-center justify-center flex-shrink-0">
            <span className="font-display text-gold-400 text-xs">{admin?.name?.charAt(0)}</span>
          </div>
          <div className="min-w-0">
            <p className="font-sans text-white text-xs font-medium truncate">{admin?.name}</p>
            <p className="font-sans text-white/30 text-xs truncate">{admin?.email}</p>
          </div>
        </div>
        <button
          onClick={handleLogout}
          className="w-full flex items-center gap-2 px-3 py-2 font-sans text-xs text-white/40 hover:text-red-400 hover:bg-red-500/5 rounded-sm transition-all"
        >
          <HiLogout size={14} />
          Sign Out
        </button>
      </div>
    </aside>
  )

  return (
    <div className="flex h-screen bg-navy-900 overflow-hidden">
      {/* Desktop sidebar */}
      <Sidebar />

      {/* Mobile sidebar overlay */}
      {sidebarOpen && (
        <div className="fixed inset-0 z-50 lg:hidden flex">
          <div className="flex-1 bg-black/60" onClick={() => setSidebarOpen(false)} />
          <div className="w-64 h-full">
            <Sidebar mobile />
          </div>
        </div>
      )}

      {/* Main Content */}
      <div className="flex-1 flex flex-col min-w-0 overflow-hidden">
        {/* Top bar */}
        <header className="bg-navy-950/80 backdrop-blur border-b border-white/10 px-6 py-4 flex items-center justify-between flex-shrink-0">
          <button
            onClick={() => setSidebarOpen(true)}
            className="lg:hidden text-white/50 hover:text-white"
          >
            <HiMenuAlt2 size={22} />
          </button>
          <div className="hidden lg:block" />
          <div className="flex items-center gap-3">
            <Link
              to="/"
              target="_blank"
              className="font-sans text-xs text-white/40 hover:text-gold-400 transition-colors"
            >
              View Site ↗
            </Link>
          </div>
        </header>

        {/* Page content */}
        <div className="flex-1 overflow-y-auto p-6">
          <Outlet />
        </div>
      </div>
    </div>
  )
}
