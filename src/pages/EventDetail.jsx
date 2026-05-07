import { useState, useEffect } from 'react'
import { useParams, Link } from 'react-router-dom'
import { getEvent, registerForEvent } from '../utils/api'
import { format } from 'date-fns'
import { useForm } from 'react-hook-form'
import { toast } from 'sonner'
import { HiCalendar, HiLocationMarker, HiClock, HiArrowLeft, HiCheckCircle, HiUsers } from 'react-icons/hi'
import PublicLayout from '../components/layout/PublicLayout'
import { motion } from 'framer-motion'

export default function EventDetail() {
  const { id } = useParams()
  const [event, setEvent] = useState(null)
  const [loading, setLoading] = useState(true)
  const [registered, setRegistered] = useState(false)
  const [confirmationCode, setConfirmationCode] = useState('')
  const [submitting, setSubmitting] = useState(false)

  const { register, handleSubmit, formState: { errors }, reset } = useForm()

  useEffect(() => {
    getEvent(id)
      .then((r) => setEvent(r.data.data))
      .catch(() => toast.error('Event not found.'))
      .finally(() => setLoading(false))
  }, [id])

  const onSubmit = async (data) => {
    setSubmitting(true)
    try {
      const res = await registerForEvent(id, data)
      setConfirmationCode(res.data.data.confirmationCode)
      setRegistered(true)
      toast.success('Registration successful! God bless you.')
      reset()
    } catch (err) {
      const msg = err.response?.data?.message || 'Registration failed. Please try again.'
      toast.error(msg)
    } finally {
      setSubmitting(false)
    }
  }

  if (loading) return (
    <PublicLayout>
      <div className="min-h-screen flex items-center justify-center">
        <div className="w-8 h-8 border-2 border-gold-500 border-t-transparent rounded-full animate-spin" />
      </div>
    </PublicLayout>
  )

  if (!event) return (
    <PublicLayout>
      <div className="min-h-screen flex items-center justify-center text-white/40 font-body text-xl">
        Event not found.
      </div>
    </PublicLayout>
  )

  return (
    <PublicLayout>
      <div className="pt-24 pb-16 min-h-screen">
        <div className="max-w-6xl mx-auto px-5">
          {/* Back */}
          <Link to="/events" className="inline-flex items-center gap-2 font-sans text-sm text-white/40 hover:text-gold-400 transition-colors mb-8 group">
            <HiArrowLeft className="group-hover:-translate-x-1 transition-transform" />
            Back to Events
          </Link>

          <div className="grid grid-cols-1 lg:grid-cols-5 gap-10">
            {/* Left: Event Info */}
            <div className="lg:col-span-3">
              {/* Image */}
              {event.imageUrl && (
                <div className="rounded-sm overflow-hidden mb-8 h-64 md:h-80">
                  <img src={event.imageUrl} alt={event.title} className="w-full h-full object-cover" />
                </div>
              )}

              <span className="inline-block bg-gold-500/10 border border-gold-500/30 text-gold-400 font-sans text-xs px-3 py-1 tracking-widest uppercase mb-4">
                {event.category}
              </span>
              {event.isFeatured && (
                <span className="inline-block ml-2 bg-gold-500 text-navy-950 font-sans text-xs font-bold px-3 py-1 tracking-wider">
                  FEATURED
                </span>
              )}

              <h1 className="font-display text-white text-3xl md:text-4xl leading-tight mt-3 mb-6">{event.title}</h1>

              <div className="space-y-3 mb-8">
                {[
                  { icon: HiCalendar, label: format(new Date(event.date), 'EEEE, MMMM d, yyyy') },
                  { icon: HiClock, label: event.time },
                  { icon: HiLocationMarker, label: event.location },
                  ...(event.capacity ? [{ icon: HiUsers, label: `${event.registrationCount || 0} of ${event.capacity} spots filled` }] : []),
                ].map(({ icon: Icon, label }) => (
                  <div key={label} className="flex items-center gap-3 font-sans text-white/60 text-sm">
                    <Icon className="text-gold-400 flex-shrink-0" size={16} />
                    {label}
                  </div>
                ))}
              </div>

              <div className="border-t border-white/10 pt-6">
                <h2 className="font-display text-white text-lg mb-4 tracking-wide">About This Event</h2>
                <p className="font-body text-white/60 leading-relaxed whitespace-pre-wrap">{event.description}</p>
              </div>
            </div>

            {/* Right: Registration Form */}
            <div className="lg:col-span-2">
              <div className="card-glass p-7 sticky top-28">
                {registered ? (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="text-center py-6"
                  >
                    <HiCheckCircle className="text-gold-400 mx-auto mb-4" size={48} />
                    <h3 className="font-display text-white text-xl mb-2">You're Registered!</h3>
                    <p className="font-body text-white/50 text-sm mb-6">We look forward to seeing you. God bless you!</p>
                    <div className="bg-gold-500/10 border border-gold-500/30 rounded-sm p-4 mb-6">
                      <p className="font-sans text-xs text-white/40 mb-1 tracking-wider uppercase">Confirmation Code</p>
                      <p className="font-display text-gold-400 text-xl tracking-widest">{confirmationCode}</p>
                    </div>
                    <button onClick={() => setRegistered(false)} className="btn-outline-gold w-full text-xs">
                      Register Another Person
                    </button>
                  </motion.div>
                ) : (
                  <>
                    <h3 className="font-display text-white text-lg mb-1 tracking-wide">Register for this Event</h3>
                    <p className="font-sans text-white/40 text-xs mb-6">Fill in your details below to secure your spot.</p>

                    {event.isFull && (
                      <div className="bg-red-500/10 border border-red-500/30 text-red-400 font-sans text-sm p-3 rounded-sm mb-5 text-center">
                        This event is fully booked.
                      </div>
                    )}

                    <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
                      <div className="grid grid-cols-2 gap-3">
                        <div>
                          <label className="label-field">First Name *</label>
                          <input {...register('firstName', { required: 'Required' })} className="input-field" placeholder="John" />
                          {errors.firstName && <p className="text-red-400 text-xs mt-1">{errors.firstName.message}</p>}
                        </div>
                        <div>
                          <label className="label-field">Last Name *</label>
                          <input {...register('lastName', { required: 'Required' })} className="input-field" placeholder="Doe" />
                          {errors.lastName && <p className="text-red-400 text-xs mt-1">{errors.lastName.message}</p>}
                        </div>
                      </div>

                      <div>
                        <label className="label-field">Email Address *</label>
                        <input
                          {...register('email', { required: 'Required', pattern: { value: /^\S+@\S+\.\S+$/, message: 'Invalid email' } })}
                          type="email" className="input-field" placeholder="john@example.com"
                        />
                        {errors.email && <p className="text-red-400 text-xs mt-1">{errors.email.message}</p>}
                      </div>

                      <div>
                        <label className="label-field">Phone Number</label>
                        <input {...register('phone')} type="tel" className="input-field" placeholder="+234 xxx xxx xxxx" />
                      </div>

                      <div>
                        <label className="label-field">Number of Guests</label>
                        <select {...register('numberOfGuests')} className="input-field">
                          {[1, 2, 3, 4, 5].map((n) => (
                            <option key={n} value={n} className="bg-navy-900">{n} {n === 1 ? 'person' : 'people'}</option>
                          ))}
                        </select>
                      </div>

                      <div className="flex items-center gap-3">
                        <input {...register('isMember')} type="checkbox" id="isMember"
                          className="w-4 h-4 accent-gold-500 rounded-sm" />
                        <label htmlFor="isMember" className="font-sans text-sm text-white/60 cursor-pointer">
                          I am a church member
                        </label>
                      </div>

                      <div>
                        <label className="label-field">Additional Notes</label>
                        <textarea {...register('notes')} rows={3} className="input-field resize-none" placeholder="Any special requirements..." />
                      </div>

                      <button
                        type="submit"
                        disabled={submitting || event.isFull}
                        className="btn-gold w-full disabled:opacity-50 disabled:cursor-not-allowed mt-2"
                      >
                        {submitting ? (
                          <span className="flex items-center justify-center gap-2">
                            <div className="w-4 h-4 border-2 border-navy-950 border-t-transparent rounded-full animate-spin" />
                            Registering...
                          </span>
                        ) : 'Register Now'}
                      </button>
                    </form>
                  </>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </PublicLayout>
  )
}
