import PublicLayout from '../components/layout/PublicLayout'
import Hero from '../components/home/Hero'
import Features from '../components/home/Features'
import HomeEvents from '../components/home/HomeEvents'
import ScriptureBanner from '../components/home/ScriptureBanner'
import { Link } from 'react-router-dom'
import { HiArrowRight } from 'react-icons/hi'
import AOS from 'aos'
import { useEffect } from 'react'

export default function Home() {
  useEffect(() => {
    AOS.init({ duration: 700, once: true })
  }, [])

  return (
    <PublicLayout>
      <Hero />
      <Features />
      <ScriptureBanner />
      <HomeEvents />

      {/* CTA Section */}
      <section className="py-24 bg-navy-950 relative overflow-hidden">
        <div className="absolute inset-0 bg-cross-pattern opacity-20" />
        <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-gold-500/40 to-transparent" />

        <div className="max-w-3xl mx-auto px-5 text-center relative z-10" data-aos="fade-up">
          <p className="section-subtitle mb-4">You Belong Here</p>
          <h2 className="section-title mb-4">Ready to Join Our Family?</h2>
          <span className="gold-line mx-auto" />
          <p className="font-body text-white/50 mt-6 mb-10 text-base leading-relaxed">
            Whether you're exploring faith for the first time or looking for a spiritual home — we welcome you with open arms.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link to="/contact" className="btn-gold flex items-center justify-center gap-2 group">
              Get in Touch
              <HiArrowRight className="group-hover:translate-x-1 transition-transform" />
            </Link>
            <Link to="/highlights" className="btn-outline-gold">
              View Highlights
            </Link>
          </div>
        </div>
      </section>
    </PublicLayout>
  )
}
