import { Link } from "react-router-dom";
import {
  FaFacebookF,
  FaInstagram,
  FaYoutube,
  FaWhatsapp,
} from "react-icons/fa";
import { HiLocationMarker, HiPhone, HiMail } from "react-icons/hi";
import NewTestamentLogo from "/cropped-NTA-fav.png";

export default function Footer() {
  return (
    <footer className="bg-navy-950 border-t border-white/10">
      {/* Top Section */}
      <div className="max-w-7xl mx-auto px-5 py-16 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
        {/* Brand */}
        <div className="lg:col-span-1">
          <div className="flex flex-row gap-3 w-full mb-2 items-center">
            <div>
            <img src={NewTestamentLogo} alt="New Testament Assembly Logo" className="w-12 h-12 mb-4" />
          </div>
          <div>
            <p className="font-sans text-gold-400 text-[10px] tracking-[0.25em] uppercase mb-1">
              New Testament Assembly
            </p>
            <h3 className="font-display text-white text-[14px]">
              Testimony Parish
            </h3>
          </div>
          </div>
          <p className="font-body text-white/50 text-sm leading-relaxed mb-6">
            A community of faith, rooted in the Word, empowered by the Spirit,
            and committed to transforming lives.
          </p>
          <div className="flex gap-3">
            {[
              { icon: FaFacebookF, href: "#" },
              { icon: FaInstagram, href: "#" },
              { icon: FaYoutube, href: "#" },
              { icon: FaWhatsapp, href: "#" },
            ].map(({ icon: Icon, href }, i) => (
              <a
                key={i}
                href={href}
                className="w-9 h-9 rounded-sm border border-white/20 flex items-center justify-center text-white/50 hover:border-gold-500 hover:text-gold-400 transition-colors"
              >
                <Icon size={14} />
              </a>
            ))}
          </div>
        </div>

        {/* Quick Links */}
        <div>
          <h4 className="font-display text-white text-sm tracking-widest uppercase mb-5">
            Quick Links
          </h4>
          <ul className="space-y-3">
            {[
              ["/", "Home"],
              ["/about", "About Us"],
              ["/events", "Upcoming Events"],
              ["/highlights", "Highlights"],
              ["/contact", "Contact Us"],
            ].map(([to, label]) => (
              <li key={to}>
                <Link
                  to={to}
                  className="font-sans text-white/50 text-sm hover:text-gold-400 transition-colors flex items-center gap-2 group"
                >
                  <span className="w-4 h-px bg-white/20 group-hover:bg-gold-400 group-hover:w-6 transition-all duration-300" />
                  {label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Service Times */}
        <div>
          <h4 className="font-display text-white text-sm tracking-widest uppercase mb-5">
            Service Times
          </h4>
          <ul className="space-y-4">
            {[
              ["Sunday Service", "8:00 AM & 10:30 AM"],
              ["Bible Study", "Wednesdays, 6:00 PM"],
              ["Prayer Meeting", "Fridays, 6:00 PM"],
              ["Youth Service", "Saturdays, 4:00 PM"],
            ].map(([day, time]) => (
              <li key={day} className="border-b border-white/5 pb-3">
                <p className="font-display text-gold-400 text-xs tracking-wide uppercase">
                  {day}
                </p>
                <p className="font-sans text-white/60 text-sm mt-0.5">{time}</p>
              </li>
            ))}
          </ul>
        </div>

        {/* Contact */}
        <div>
          <h4 className="font-display text-white text-sm tracking-widest uppercase mb-5">
            Find Us
          </h4>
          <ul className="space-y-4">
            <li className="flex gap-3">
              <HiLocationMarker
                className="text-gold-400 flex-shrink-0 mt-0.5"
                size={16}
              />
              <span className="font-sans text-white/50 text-sm leading-relaxed">
                New Testament Assembly Worldwide,
                <br />
                Testimony Parish, Temidire, Tamarc Igbo Oyinbo, Ogun state,
                Nigeria
              </span>
            </li>
            <li className="flex gap-3 items-center">
              <HiPhone className="text-gold-400 flex-shrink-0" size={16} />
              <a
                href="tel:+234"
                className="font-sans text-white/50 text-sm hover:text-gold-400 transition-colors"
              >
                +234 000 000 0000
              </a>
            </li>
            <li className="flex gap-3 items-center">
              <HiMail className="text-gold-400 flex-shrink-0" size={16} />
              <a
                href="mailto:info@testimonyparish.org"
                className="font-sans text-white/50 text-sm hover:text-gold-400 transition-colors"
              >
                info@testimonyparish.org
              </a>
            </li>
          </ul>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-white/5 py-5">
        <div className="max-w-7xl mx-auto px-5 flex flex-col md:flex-row items-center justify-between gap-3">
          <p className="font-sans text-white/30 text-xs">
            © {new Date().getFullYear()} Testimony Parish — New Testament
            Assembly Worldwide
          </p>
          <Link
            to="/admin/login"
            className="font-sans text-white/20 text-xs hover:text-white/40 transition-colors"
          >
            Admin Portal
          </Link>
        </div>
      </div>
    </footer>
  );
}
