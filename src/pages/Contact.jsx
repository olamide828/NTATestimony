import { useEffect, useState } from 'react'
import PublicLayout from '../components/layout/PublicLayout'
import AOS from 'aos'
import { HiLocationMarker, HiPhone, HiMail, HiClock } from 'react-icons/hi'
import { FaFacebookF, FaInstagram, FaYoutube, FaWhatsapp } from 'react-icons/fa'
import { toast } from 'sonner'

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' })
  const [sending, setSending] = useState(false)

  useEffect(() => {
    AOS.init({ duration: 700, once: true })
    window.scrollTo(0, 0)
  }, [])

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (!form.name || !form.email || !form.message) {
      toast.error('Please fill in all required fields.')
      return
    }
    setSending(true)
    // Simulated send — replace with your email endpoint
    await new Promise((r) => setTimeout(r, 1500))
    toast.success('Message sent! We will get back to you soon.')
    setForm({ name: '', email: '', subject: '', message: '' })
    setSending(false)
  }

  return (
    <PublicLayout>
      {/* Hero */}
      <div className="page-hero bg-navy-950 pt-28 pb-20 relative overflow-hidden">
        <div className="absolute inset-0 bg-cross-pattern opacity-20" />
        <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-gold-500/30 to-transparent" />
        <div className="max-w-7xl mx-auto px-5 relative z-10">
          <p className="section-subtitle mb-3" data-aos="fade-up">Reach Out</p>
          <h1 className="section-title" data-aos="fade-up" data-aos-delay="100">Contact Us</h1>
          <span className="gold-line" data-aos="fade-up" data-aos-delay="150" />
          <p className="font-body text-white/50 mt-3 max-w-lg" data-aos="fade-up" data-aos-delay="200">
            We'd love to hear from you. Whether you have a question, a prayer request, or just want to connect — we're here.
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-5 py-16 grid grid-cols-1 lg:grid-cols-5 gap-14">
        {/* Contact Info */}
        <div className="lg:col-span-2 space-y-10" data-aos="fade-right">
          <div>
            <p className="section-subtitle mb-4">Find Us</p>
            <div className="space-y-5">
              {[
                {
                  icon: HiLocationMarker,
                  label: 'Address',
                  value: 'New Testament Assembly Worldwide, Testimony Parish, Lagos, Nigeria',
                },
                { icon: HiPhone, label: 'Phone', value: '+234 000 000 0000' },
                { icon: HiMail, label: 'Email', value: 'info@testimonyparish.org' },
              ].map(({ icon: Icon, label, value }) => (
                <div key={label} className="flex gap-4">
                  <div className="w-10 h-10 flex-shrink-0 rounded-sm border border-gold-500/30 bg-gold-500/5 flex items-center justify-center">
                    <Icon className="text-gold-400" size={16} />
                  </div>
                  <div>
                    <p className="font-sans text-xs text-white/30 tracking-wider uppercase mb-0.5">{label}</p>
                    <p className="font-body text-white/70 text-sm leading-relaxed">{value}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div>
            <p className="section-subtitle mb-4">Service Times</p>
            <div className="space-y-3">
              {[
                ['Sunday Service', '8:00 AM & 10:30 AM'],
                ['Bible Study', 'Wednesdays, 6:00 PM'],
                ['Prayer Meeting', 'Fridays, 6:00 PM'],
                ['Youth Service', 'Saturdays, 4:00 PM'],
              ].map(([day, time]) => (
                <div key={day} className="flex items-center gap-3 pb-3 border-b border-white/5">
                  <HiClock className="text-gold-400 flex-shrink-0" size={14} />
                  <div className="flex-1 flex justify-between">
                    <span className="font-sans text-white/60 text-sm">{day}</span>
                    <span className="font-sans text-gold-400 text-sm">{time}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div>
            <p className="section-subtitle mb-4">Social Media</p>
            <div className="flex gap-3">
              {[
                { icon: FaFacebookF, label: 'Facebook', href: '#' },
                { icon: FaInstagram, label: 'Instagram', href: '#' },
                { icon: FaYoutube, label: 'YouTube', href: '#' },
                { icon: FaWhatsapp, label: 'WhatsApp', href: '#' },
              ].map(({ icon: Icon, label, href }) => (
                <a
                  key={label}
                  href={href}
                  className="w-10 h-10 rounded-sm border border-white/20 flex items-center justify-center text-white/50 hover:border-gold-500 hover:text-gold-400 transition-all"
                  aria-label={label}
                >
                  <Icon size={14} />
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* Contact Form */}
        <div className="lg:col-span-3" data-aos="fade-left">
          <div className="card-glass p-8">
            <h2 className="font-display text-white text-xl mb-1">Send a Message</h2>
            <p className="font-sans text-white/40 text-sm mb-8">We typically respond within 24 hours.</p>

            <form onSubmit={handleSubmit} className="space-y-5">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label className="label-field">Full Name *</label>
                  <input
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    className="input-field" placeholder="John Doe"
                  />
                </div>
                <div>
                  <label className="label-field">Email Address *</label>
                  <input
                    type="email"
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                    className="input-field" placeholder="john@example.com"
                  />
                </div>
              </div>

              <div>
                <label className="label-field">Subject</label>
                <input
                  value={form.subject}
                  onChange={(e) => setForm({ ...form, subject: e.target.value })}
                  className="input-field" placeholder="How can we help?"
                />
              </div>

              <div>
                <label className="label-field">Message *</label>
                <textarea
                  value={form.message}
                  onChange={(e) => setForm({ ...form, message: e.target.value })}
                  rows={6}
                  className="input-field resize-none"
                  placeholder="Share your prayer request, question, or message..."
                />
              </div>

              <button type="submit" disabled={sending} className="btn-gold w-full sm:w-auto disabled:opacity-60">
                {sending ? (
                  <span className="flex items-center gap-2">
                    <div className="w-4 h-4 border-2 border-navy-950 border-t-transparent rounded-full animate-spin" />
                    Sending...
                  </span>
                ) : 'Send Message'}
              </button>
            </form>
          </div>
        </div>
      </div>
    </PublicLayout>
  )
}
