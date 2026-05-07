import { useEffect } from 'react'
import AOS from 'aos'
import 'aos/dist/aos.css'
import { GiOpenBook, GiPrayer, GiHealing } from 'react-icons/gi'
import { HiUserGroup, HiHeart, HiGlobe } from 'react-icons/hi'

const pillars = [
  {
    icon: GiOpenBook,
    title: 'Word-Centred',
    desc: 'Every sermon, every study, every prayer is anchored in the truth of Scripture. We believe God\'s Word is living and active.',
  },
  {
    icon: GiPrayer,
    title: 'Spirit-Led',
    desc: 'We cultivate an atmosphere of genuine worship and prayer, where the Holy Spirit moves freely and transforms hearts.',
  },
  {
    icon: HiUserGroup,
    title: 'Family First',
    desc: 'Testimony Parish is not just a church — it\'s a family. We do life together through every season.',
  },
  {
    icon: HiHeart,
    title: 'Love in Action',
    desc: 'Our faith is demonstrated through acts of service, care for the vulnerable, and community outreach.',
  },
  {
    icon: GiHealing,
    title: 'Healing & Restoration',
    desc: 'We believe in the miraculous power of God to heal bodies, restore relationships, and renew minds.',
  },
  {
    icon: HiGlobe,
    title: 'Kingdom Impact',
    desc: 'From Lagos to the nations — we are committed to carrying the Gospel of Jesus Christ to every corner of the earth.',
  },
]

export default function Features() {
  useEffect(() => {
    AOS.init({ duration: 700, once: true, easing: 'ease-out-cubic' })
  }, [])

  return (
    <section className="py-24 bg-navy-950 relative overflow-hidden">
      {/* Faint divider top */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-px h-20 bg-gradient-to-b from-transparent to-gold-500/30" />

      <div className="max-w-7xl mx-auto px-5">
        {/* Heading */}
        <div className="text-center mb-16" data-aos="fade-up">
          <p className="section-subtitle mb-3">Our Foundation</p>
          <h2 className="section-title">What We Stand For</h2>
          <span className="gold-line mx-auto" />
          <p className="font-body text-white/50 max-w-xl mx-auto mt-4 text-base leading-relaxed">
            Six pillars that define how we worship, serve, and grow together as the body of Christ.
          </p>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {pillars.map((p, i) => (
            <div
              key={p.title}
              data-aos="fade-up"
              data-aos-delay={i * 80}
              className="card-glass p-8 group hover:border-gold-500/30 transition-all duration-300 relative overflow-hidden"
            >
              {/* Hover glow */}
              <div className="absolute inset-0 bg-gold-500/0 group-hover:bg-gold-500/3 transition-all duration-500" />

              <div className="relative z-10">
                <div className="w-12 h-12 rounded-sm bg-gold-500/10 border border-gold-500/20 flex items-center justify-center mb-5 group-hover:bg-gold-500/20 transition-colors">
                  <p.icon className="text-gold-400" size={22} />
                </div>
                <h3 className="font-display text-white text-lg mb-3 tracking-wide">{p.title}</h3>
                <p className="font-body text-white/50 text-sm leading-relaxed">{p.desc}</p>
              </div>

              {/* Bottom accent */}
              <div className="absolute bottom-0 left-0 w-0 h-0.5 bg-gold-500 group-hover:w-full transition-all duration-500" />
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
