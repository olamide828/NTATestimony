import { useState, useEffect } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { HiMenuAlt3, HiX } from "react-icons/hi";
import { motion, AnimatePresence } from "framer-motion";
import NewTestamentLogo from "../../../public/cropped-NTA-fav.png"

const links = [
  { to: "/", label: "Home" },
  { to: "/about", label: "About" },
  { to: "/events", label: "Events" },
  { to: "/highlights", label: "Highlights" },
  { to: "/contact", label: "Contact" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    setOpen(false);
  }, [location]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled
          ? "bg-navy-950/95 backdrop-blur-md shadow-[0_2px_30px_rgba(0,0,0,0.5)] py-3"
          : "bg-transparent py-5"
      }`}
    >
      <div className="max-w-7xl mx-auto px-5 flex items-center justify-between">
        {/* Logo */}
        <Link to="/" className="flex leading-none items-center gap-3">
        <div>
          <img src={NewTestamentLogo} alt="New Testament Assembly Logo" title="New Testament Assembly" />
        </div>
          <div className="flex flex-col justify-center">
            <span className="font-display text-gold-400 text-xs tracking-[0.25em] uppercase">
              New Testament Assembly
            </span>
            <span className="font-display text-white text-lg font-semibold tracking-wider">
              Testimony Parish
            </span>
          </div>{" "}
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-8">
          {links.map((l) => (
            <NavLink
              key={l.to}
              to={l.to}
              end={l.to === "/"}
              className={({ isActive }) =>
                `font-sans text-sm tracking-widest uppercase transition-colors duration-200 relative group
                ${isActive ? "text-gold-400" : "text-white/70 hover:text-white"}`
              }
            >
              {({ isActive }) => (
                <>
                  {l.label}
                  <span
                    className={`absolute -bottom-1 left-0 h-px bg-gold-400 transition-all duration-300 ${
                      isActive ? "w-full" : "w-0 group-hover:w-full"
                    }`}
                  />
                </>
              )}
            </NavLink>
          ))}
        </nav>

        {/* Give Button */}
        <div className="hidden md:flex items-center gap-4">
          <Link to="/events" className="btn-gold text-xs py-2.5 px-5">
            Join an Event
          </Link>
        </div>

        {/* Mobile Toggle */}
        <button
          onClick={() => setOpen(!open)}
          className="md:hidden text-white p-1"
          aria-label="Toggle menu"
        >
          {open ? <HiX size={26} /> : <HiMenuAlt3 size={26} />}
        </button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-navy-950/98 backdrop-blur-xl border-t border-white/10"
          >
            <nav className="flex flex-col px-6 py-6 gap-5">
              {links.map((l) => (
                <NavLink
                  key={l.to}
                  to={l.to}
                  end={l.to === "/"}
                  className={({ isActive }) =>
                    `font-display text-base tracking-widest uppercase ${
                      isActive ? "text-gold-400" : "text-white/80"
                    }`
                  }
                >
                  {l.label}
                </NavLink>
              ))}
              <Link
                to="/events"
                className="btn-gold text-xs py-3 text-center mt-2"
              >
                Join an Event
              </Link>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
