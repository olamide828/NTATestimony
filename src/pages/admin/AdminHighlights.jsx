import { useState, useEffect, useRef } from 'react'
import { adminGetHighlights, adminCreateHighlight, adminDeleteHighlight, adminGetEvents } from '../../utils/api'
import { format } from 'date-fns'
import { toast } from 'sonner'
import { HiPlus, HiTrash, HiPhotograph, HiX, HiPlay, HiUpload } from 'react-icons/hi'
import { motion, AnimatePresence } from 'framer-motion'

export default function AdminHighlights() {
  const [highlights, setHighlights] = useState([])
  const [events, setEvents] = useState([])
  const [loading, setLoading] = useState(true)
  const [showForm, setShowForm] = useState(false)
  const [uploading, setUploading] = useState(false)
  const [deleting, setDeleting] = useState(null)
  const [previews, setPreviews] = useState([])
  const fileRef = useRef()

  const [form, setForm] = useState({
    title: '',
    description: '',
    relatedEvent: '',
    isPublished: true,
  })

  useEffect(() => {
    load()
    adminGetEvents().then((r) => setEvents(r.data.data)).catch(() => {})
  }, [])

  const load = () => {
    setLoading(true)
    adminGetHighlights()
      .then((r) => setHighlights(r.data.data))
      .catch(() => toast.error('Failed to load highlights.'))
      .finally(() => setLoading(false))
  }

  const handleFiles = (e) => {
    const files = Array.from(e.target.files)
    const newPreviews = files.map((f) => ({
      file: f,
      url: URL.createObjectURL(f),
      type: f.type.startsWith('video/') ? 'video' : 'image',
      name: f.name,
    }))
    setPreviews((prev) => [...prev, ...newPreviews])
  }

  const removePreview = (idx) => {
    setPreviews((prev) => prev.filter((_, i) => i !== idx))
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (!form.title) { toast.error('Title is required.'); return }
    if (previews.length === 0) { toast.error('Please select at least one image or video.'); return }

    setUploading(true)
    try {
      const fd = new FormData()
      fd.append('title', form.title)
      fd.append('description', form.description)
      // Send as string — backend's isBoolean() validator accepts "true"/"false"
      fd.append('isPublished', form.isPublished ? 'true' : 'false')
      if (form.relatedEvent) fd.append('relatedEvent', form.relatedEvent)
      previews.forEach((p) => fd.append('media', p.file))

      await adminCreateHighlight(fd)
      toast.success('Highlight published!')
      setForm({ title: '', description: '', relatedEvent: '', isPublished: true })
      setPreviews([])
      setShowForm(false)
      load()
    } catch (err) {
      toast.error(err.response?.data?.message || 'Upload failed.')
    } finally {
      setUploading(false)
    }
  }

  const handleDelete = async (id, title) => {
    if (!confirm(`Delete highlight "${title}"?`)) return
    setDeleting(id)
    try {
      await adminDeleteHighlight(id)
      toast.success('Highlight deleted.')
      setHighlights((prev) => prev.filter((h) => h._id !== id))
    } catch {
      toast.error('Failed to delete.')
    } finally {
      setDeleting(null)
    }
  }

  return (
    <div className="max-w-6xl mx-auto">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="font-display text-white text-2xl">Highlights</h1>
          <p className="font-sans text-white/40 text-sm mt-0.5">Upload photos and videos from events</p>
        </div>
        <button onClick={() => setShowForm(true)} className="btn-gold flex items-center gap-2 text-xs">
          <HiPlus size={16} /> Add Highlight
        </button>
      </div>

      {/* Upload Form Modal */}
      <AnimatePresence>
        {showForm && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm flex items-center justify-center p-4"
            onClick={(e) => e.target === e.currentTarget && setShowForm(false)}
          >
            <motion.div
              initial={{ scale: 0.95, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.95, y: 20 }}
              className="w-full max-w-2xl bg-navy-900 border border-white/10 rounded-sm overflow-hidden max-h-[90vh] overflow-y-auto"
            >
              <div className="flex items-center justify-between p-5 border-b border-white/10">
                <h2 className="font-display text-white text-lg">New Highlight</h2>
                <button onClick={() => setShowForm(false)} className="text-white/40 hover:text-white transition-colors">
                  <HiX size={20} />
                </button>
              </div>

              <form onSubmit={handleSubmit} className="p-5 space-y-5">
                <div>
                  <label className="label-field">Title *</label>
                  <input
                    value={form.title}
                    onChange={(e) => setForm({ ...form, title: e.target.value })}
                    className="input-field"
                    placeholder="e.g. Sunday Service - April 2025"
                  />
                </div>

                <div>
                  <label className="label-field">Description</label>
                  <textarea
                    value={form.description}
                    onChange={(e) => setForm({ ...form, description: e.target.value })}
                    rows={3}
                    className="input-field resize-none"
                    placeholder="Brief caption or description..."
                  />
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="label-field">Link to Event (optional)</label>
                    <select
                      value={form.relatedEvent}
                      onChange={(e) => setForm({ ...form, relatedEvent: e.target.value })}
                      className="input-field"
                    >
                      <option value="" className="bg-navy-900">None</option>
                      {events.map((ev) => (
                        <option key={ev._id} value={ev._id} className="bg-navy-900">{ev.title}</option>
                      ))}
                    </select>
                  </div>
                  <div className="flex items-end pb-1">
                    <label className="flex items-center gap-2.5 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={form.isPublished}
                        onChange={(e) => setForm({ ...form, isPublished: e.target.checked })}
                        className="w-4 h-4 accent-gold-500"
                      />
                      <span className="font-sans text-sm text-white/60">Publish immediately</span>
                    </label>
                  </div>
                </div>

                {/* File Drop Zone */}
                <div>
                  <label className="label-field">Photos & Videos *</label>
                  <div
                    onClick={() => fileRef.current.click()}
                    className="border-2 border-dashed border-white/20 hover:border-gold-500/50 rounded-sm p-8 text-center cursor-pointer transition-colors group"
                  >
                    <HiUpload className="text-white/20 group-hover:text-gold-400 mx-auto mb-2 transition-colors" size={28} />
                    <p className="font-sans text-white/40 text-sm group-hover:text-white/60 transition-colors">
                      Click to select images or videos
                    </p>
                    <p className="font-sans text-white/20 text-xs mt-1">JPG, PNG, WEBP, MP4, MOV — up to 100MB each</p>
                    <input
                      ref={fileRef}
                      type="file"
                      multiple
                      accept="image/*,video/*"
                      className="hidden"
                      onChange={handleFiles}
                    />
                  </div>

                  {/* Preview grid */}
                  {previews.length > 0 && (
                    <div className="grid grid-cols-4 gap-2 mt-3">
                      {previews.map((p, i) => (
                        <div key={i} className="relative aspect-square rounded-sm overflow-hidden bg-navy-800 group">
                          {p.type === 'video' ? (
                            <div className="w-full h-full flex items-center justify-center bg-navy-800">
                              <HiPlay className="text-white/40" size={24} />
                            </div>
                          ) : (
                            <img src={p.url} alt="" className="w-full h-full object-cover" />
                          )}
                          <button
                            type="button"
                            onClick={() => removePreview(i)}
                            className="absolute top-1 right-1 w-5 h-5 rounded-full bg-red-500 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity"
                          >
                            <HiX size={10} className="text-white" />
                          </button>
                          {p.type === 'video' && (
                            <span className="absolute bottom-1 left-1 font-sans text-white/60 text-[9px] bg-black/50 px-1 rounded">VID</span>
                          )}
                        </div>
                      ))}
                    </div>
                  )}
                </div>

                <div className="flex gap-3 pt-2">
                  <button type="submit" disabled={uploading} className="btn-gold disabled:opacity-60">
                    {uploading ? (
                      <span className="flex items-center gap-2">
                        <div className="w-4 h-4 border-2 border-navy-950 border-t-transparent rounded-full animate-spin" />
                        Uploading...
                      </span>
                    ) : 'Publish Highlight'}
                  </button>
                  <button type="button" onClick={() => setShowForm(false)} className="btn-outline-gold">Cancel</button>
                </div>
              </form>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Highlights Grid */}
      {loading ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {[...Array(6)].map((_, i) => <div key={i} className="card-glass h-64 animate-pulse" />)}
        </div>
      ) : highlights.length === 0 ? (
        <div className="card-glass py-20 text-center">
          <HiPhotograph className="text-white/10 mx-auto mb-3" size={48} />
          <p className="font-display text-white/30 text-xl">No highlights yet</p>
          <button onClick={() => setShowForm(true)} className="btn-gold inline-flex items-center gap-2 mt-6 text-xs">
            <HiPlus size={14} /> Add First Highlight
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {highlights.map((h) => (
            <div key={h._id} className="card-glass overflow-hidden group">
              {/* Thumbnail */}
              <div className="relative h-48 bg-navy-800 overflow-hidden">
                {h.media?.[0] ? (
                  h.media[0].resourceType === 'video' ? (
                    <div className="w-full h-full flex items-center justify-center">
                      <img
                        src={h.media[0].thumbnailUrl || h.media[0].url}
                        alt={h.title}
                        className="w-full h-full object-cover"
                      />
                      <div className="absolute inset-0 flex items-center justify-center">
                        <div className="w-10 h-10 rounded-full bg-gold-500/90 flex items-center justify-center">
                          <HiPlay className="text-navy-950 ml-0.5" size={18} />
                        </div>
                      </div>
                    </div>
                  ) : (
                    <img src={h.media[0].url} alt={h.title} className="w-full h-full object-cover" />
                  )
                ) : (
                  <div className="w-full h-full flex items-center justify-center">
                    <HiPhotograph className="text-white/10" size={36} />
                  </div>
                )}

                {/* Media count */}
                {h.media?.length > 1 && (
                  <span className="absolute top-2 right-2 bg-navy-950/80 border border-white/10 font-sans text-xs text-white/60 px-2 py-0.5">
                    +{h.media.length} files
                  </span>
                )}

                {/* Published badge */}
                <span className={`absolute top-2 left-2 font-sans text-xs px-2 py-0.5 ${
                  h.isPublished ? 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/30' : 'bg-white/10 text-white/40'
                }`}>
                  {h.isPublished ? 'Published' : 'Draft'}
                </span>
              </div>

              <div className="p-4">
                <h3 className="font-display text-white text-sm mb-1 line-clamp-1">{h.title}</h3>
                {h.description && (
                  <p className="font-body text-white/40 text-xs leading-relaxed line-clamp-2 mb-2">{h.description}</p>
                )}
                <div className="flex items-center justify-between mt-3">
                  <span className="font-sans text-white/25 text-xs">{format(new Date(h.createdAt), 'MMM d, yyyy')}</span>
                  <button
                    onClick={() => handleDelete(h._id, h.title)}
                    disabled={deleting === h._id}
                    className="flex items-center gap-1.5 font-sans text-xs text-white/30 hover:text-red-400 transition-colors disabled:opacity-50"
                  >
                    <HiTrash size={13} />
                    Delete
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}