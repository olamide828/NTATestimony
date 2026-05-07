import { useState, useEffect } from 'react'
import { useNavigate, useParams, Link } from 'react-router-dom'
import { adminCreateEvent, adminUpdateEvent, adminGetEvents } from '../../utils/api'
import { useForm } from 'react-hook-form'
import { toast } from 'sonner'
import { HiArrowLeft } from 'react-icons/hi'

const CATEGORIES = ['Sunday Service', 'Prayer Meeting', 'Bible Study', 'Youth Program', 'Special Event', 'Conference', 'Outreach', 'Other']

export default function AdminEventForm() {
  const { id } = useParams()
  const navigate = useNavigate()
  const isEdit = Boolean(id)
  const [loading, setLoading] = useState(false)
  const [loadingEvent, setLoadingEvent] = useState(isEdit)
  const [imagePreview, setImagePreview] = useState(null)

  const { register, handleSubmit, reset, formState: { errors } } = useForm({
    defaultValues: {
      category: 'Special Event',
      registrationRequired: true,
      isPublished: true,
      isFeatured: false,
    }
  })

  useEffect(() => {
    if (!isEdit) return
    adminGetEvents()
      .then((r) => {
        const ev = r.data.data.find((e) => e._id === id)
        if (ev) {
          reset({
            ...ev,
            date: ev.date ? ev.date.slice(0, 10) : '',
            endDate: ev.endDate ? ev.endDate.slice(0, 10) : '',
            registrationDeadline: ev.registrationDeadline ? ev.registrationDeadline.slice(0, 16) : '',
          })
          if (ev.imageUrl) setImagePreview(ev.imageUrl)
        }
      })
      .catch(() => toast.error('Failed to load event.'))
      .finally(() => setLoadingEvent(false))
  }, [id])

  const onSubmit = async (data) => {
    setLoading(true)
    try {
      // Build FormData — required because the backend uses multer
      const formData = new FormData()

      formData.append('title', data.title)
      formData.append('description', data.description)
      formData.append('date', data.date)
      formData.append('time', data.time)
      formData.append('location', data.location)
      formData.append('category', data.category || 'Special Event')
      formData.append('isPublished', data.isPublished ? 'true' : 'false')
      formData.append('isFeatured', data.isFeatured ? 'true' : 'false')
      formData.append('registrationRequired', data.registrationRequired ? 'true' : 'false')

      if (data.capacity) formData.append('capacity', Number(data.capacity))
      if (data.endDate) formData.append('endDate', data.endDate)
      if (data.registrationDeadline) formData.append('registrationDeadline', data.registrationDeadline)
      if (data.imageUrl) formData.append('imageUrl', data.imageUrl)

      if (isEdit) {
        await adminUpdateEvent(id, formData)
        toast.success('Event updated.')
      } else {
        await adminCreateEvent(formData)
        toast.success('Event created!')
      }
      navigate('/admin/events')
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed to save event.')
    } finally {
      setLoading(false)
    }
  }

  if (loadingEvent) return (
    <div className="flex items-center justify-center py-20">
      <div className="w-8 h-8 border-2 border-gold-500 border-t-transparent rounded-full animate-spin" />
    </div>
  )

  return (
    <div className="max-w-3xl mx-auto">
      <div className="flex items-center gap-4 mb-8">
        <Link to="/admin/events" className="text-white/40 hover:text-white transition-colors">
          <HiArrowLeft size={20} />
        </Link>
        <div>
          <h1 className="font-display text-white text-2xl">{isEdit ? 'Edit Event' : 'Create Event'}</h1>
          <p className="font-sans text-white/40 text-sm">Fill in the details below</p>
        </div>
      </div>

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
        <div className="card-glass p-6 space-y-5">
          <h2 className="font-display text-white text-base tracking-wide border-b border-white/10 pb-3">Event Details</h2>

          <div>
            <label className="label-field">Event Title *</label>
            <input {...register('title', { required: 'Title is required' })} className="input-field" placeholder="e.g. Annual Thanksgiving Service" />
            {errors.title && <p className="text-red-400 text-xs mt-1">{errors.title.message}</p>}
          </div>

          <div>
            <label className="label-field">Description *</label>
            <textarea {...register('description', { required: 'Description is required' })} rows={4} className="input-field resize-none" placeholder="Describe the event..." />
            {errors.description && <p className="text-red-400 text-xs mt-1">{errors.description.message}</p>}
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="label-field">Category</label>
              <select {...register('category')} className="input-field">
                {CATEGORIES.map((c) => <option key={c} value={c} className="bg-navy-900">{c}</option>)}
              </select>
            </div>
            <div>
              <label className="label-field">Image URL (optional)</label>
              <input
                {...register('imageUrl')}
                className="input-field"
                placeholder="https://..."
                onChange={(e) => setImagePreview(e.target.value)}
              />
            </div>
          </div>

          {imagePreview && (
            <div className="rounded-sm overflow-hidden h-32 bg-navy-800">
              <img src={imagePreview} alt="Preview" className="w-full h-full object-cover" onError={() => setImagePreview(null)} />
            </div>
          )}
        </div>

        <div className="card-glass p-6 space-y-5">
          <h2 className="font-display text-white text-base tracking-wide border-b border-white/10 pb-3">Date & Location</h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="label-field">Event Date *</label>
              <input type="date" {...register('date', { required: 'Date is required' })} className="input-field" />
              {errors.date && <p className="text-red-400 text-xs mt-1">{errors.date.message}</p>}
            </div>
            <div>
              <label className="label-field">End Date (optional)</label>
              <input type="date" {...register('endDate')} className="input-field" />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="label-field">Time *</label>
              <input {...register('time', { required: 'Time is required' })} className="input-field" placeholder="e.g. 10:00 AM" />
              {errors.time && <p className="text-red-400 text-xs mt-1">{errors.time.message}</p>}
            </div>
            <div>
              <label className="label-field">Location *</label>
              <input {...register('location', { required: 'Location is required' })} className="input-field" placeholder="Church auditorium / venue name" />
              {errors.location && <p className="text-red-400 text-xs mt-1">{errors.location.message}</p>}
            </div>
          </div>
        </div>

        <div className="card-glass p-6 space-y-5">
          <h2 className="font-display text-white text-base tracking-wide border-b border-white/10 pb-3">Registration Settings</h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="label-field">Capacity (leave blank = unlimited)</label>
              <input type="number" {...register('capacity')} className="input-field" placeholder="e.g. 200" min="1" />
            </div>
            <div>
              <label className="label-field">Registration Deadline</label>
              <input type="datetime-local" {...register('registrationDeadline')} className="input-field" />
            </div>
          </div>

          <div className="flex flex-wrap gap-6">
            {[
              { name: 'registrationRequired', label: 'Registration Required' },
              { name: 'isPublished', label: 'Published (visible to public)' },
              { name: 'isFeatured', label: 'Featured on Homepage' },
            ].map(({ name, label }) => (
              <label key={name} className="flex items-center gap-2.5 cursor-pointer">
                <input type="checkbox" {...register(name)} className="w-4 h-4 accent-gold-500" />
                <span className="font-sans text-sm text-white/60">{label}</span>
              </label>
            ))}
          </div>
        </div>

        <div className="flex gap-4">
          <button type="submit" disabled={loading} className="btn-gold disabled:opacity-60">
            {loading ? (
              <span className="flex items-center gap-2">
                <div className="w-4 h-4 border-2 border-navy-950 border-t-transparent rounded-full animate-spin" />
                Saving...
              </span>
            ) : isEdit ? 'Update Event' : 'Create Event'}
          </button>
          <Link to="/admin/events" className="btn-outline-gold">Cancel</Link>
        </div>
      </form>
    </div>
  )
}