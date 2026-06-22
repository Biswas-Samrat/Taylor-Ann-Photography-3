import { useState, useEffect } from 'react';
import { Helmet } from 'react-helmet-async';
import { Plus, Trash2, Check, X, Star } from 'lucide-react';
import toast from 'react-hot-toast';
import api from '../services/api';

const EMPTY = { name: '', event: '', text: '', rating: 5, approved: true };

export default function TestimonialsPage() {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState(EMPTY);
  const [saving, setSaving] = useState(false);

  const load = () => {
    setLoading(true);
    api.get('/testimonials')
      .then(res => setItems(res.data?.testimonials || []))
      .catch(() => toast.error('Failed to load.'))
      .finally(() => setLoading(false));
  };

  useEffect(() => { load(); }, []);

  const set = (k, v) => setForm(f => ({ ...f, [k]: v }));

  const save = async (e) => {
    e.preventDefault();
    if (!form.name || !form.text) return toast.error('Name and testimonial text are required.');
    setSaving(true);
    try {
      await api.post('/testimonials', form);
      toast.success('Testimonial saved.');
      setShowForm(false);
      setForm(EMPTY);
      load();
    } catch {
      toast.error('Failed to save.');
    } finally {
      setSaving(false);
    }
  };

  const remove = async (id) => {
    if (!window.confirm('Delete this testimonial?')) return;
    try {
      await api.delete(`/testimonials/${id}`);
      toast.success('Deleted.');
      load();
    } catch {
      toast.error('Delete failed.');
    }
  };

  const toggleApprove = async (item) => {
    try {
      const fd = new FormData();
      fd.append('name', item.name);
      fd.append('text', item.text);
      fd.append('approved', !item.approved);
      await api.put(`/testimonials/${item._id}`, fd, { headers: { 'Content-Type': 'multipart/form-data' } });
      load();
    } catch {
      toast.error('Failed to update.');
    }
  };

  const inputCls = 'w-full font-sans text-sm text-charcoal bg-cream border border-beige px-4 py-3 focus:outline-none focus:border-gold transition-colors';

  return (
    <>
      <Helmet><title>Testimonials — Admin</title></Helmet>

      <div className="flex items-start justify-between mb-8 gap-4 flex-wrap">
        <div>
          <h1 className="font-serif text-charcoal text-3xl mb-1">Testimonials</h1>
          <p className="font-sans text-muted text-sm">{items.length} client reviews</p>
        </div>
        {!showForm && (
          <button
            onClick={() => setShowForm(true)}
            className="flex items-center gap-2 bg-gold text-charcoal font-sans text-xs tracking-widest uppercase px-6 py-3 hover:bg-gold-dark transition-colors"
          >
            <Plus size={15} /> Add Testimonial
          </button>
        )}
      </div>

      {showForm && (
        <div className="bg-white border border-gold/40 p-6 mb-6">
          <div className="flex items-center justify-between mb-5">
            <h2 className="font-serif text-charcoal text-xl">Add Testimonial</h2>
            <button onClick={() => setShowForm(false)} className="text-muted hover:text-charcoal"><X size={18} /></button>
          </div>
          <form onSubmit={save} className="space-y-4">
            <div className="grid sm:grid-cols-2 gap-4">
              <div>
                <label className="font-sans text-xs tracking-widest uppercase text-muted mb-2 block">Client Name *</label>
                <input value={form.name} onChange={e => set('name', e.target.value)} placeholder="Emily & James" className={inputCls} />
              </div>
              <div>
                <label className="font-sans text-xs tracking-widest uppercase text-muted mb-2 block">Event / Session</label>
                <input value={form.event} onChange={e => set('event', e.target.value)} placeholder="Wedding — June 2024" className={inputCls} />
              </div>
            </div>
            <div>
              <label className="font-sans text-xs tracking-widest uppercase text-muted mb-2 block">Testimonial *</label>
              <textarea value={form.text} onChange={e => set('text', e.target.value)} rows={4} placeholder="What they said..." className={inputCls + ' resize-none'} />
            </div>
            <div className="flex items-center gap-8">
              <div>
                <label className="font-sans text-xs tracking-widest uppercase text-muted mb-2 block">Rating</label>
                <div className="flex gap-1">
                  {[1,2,3,4,5].map(n => (
                    <button key={n} type="button" onClick={() => set('rating', n)}>
                      <Star size={20} className={n <= form.rating ? 'text-gold fill-gold' : 'text-beige'} />
                    </button>
                  ))}
                </div>
              </div>
              <label className="flex items-center gap-2 cursor-pointer font-sans text-sm text-charcoal mt-4">
                <input type="checkbox" checked={form.approved} onChange={e => set('approved', e.target.checked)} className="accent-gold w-4 h-4" />
                Show publicly
              </label>
            </div>
            <div className="flex justify-end gap-3 pt-2">
              <button type="button" onClick={() => setShowForm(false)} className="font-sans text-xs tracking-widest uppercase px-6 py-3 border border-beige text-muted hover:border-charcoal hover:text-charcoal transition-colors">Cancel</button>
              <button type="submit" disabled={saving} className="font-sans text-xs tracking-widest uppercase px-8 py-3 bg-gold text-charcoal hover:bg-gold-dark transition-colors disabled:opacity-60">
                {saving ? 'Saving...' : 'Add Testimonial'}
              </button>
            </div>
          </form>
        </div>
      )}

      {loading ? (
        <div className="py-20 text-center">
          <div className="w-6 h-6 border-2 border-gold border-t-transparent rounded-full animate-spin mx-auto" />
        </div>
      ) : items.length === 0 ? (
        <div className="py-20 text-center font-sans text-muted text-sm">No testimonials yet.</div>
      ) : (
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {items.map(item => (
            <div key={item._id} className={`bg-white border p-6 flex flex-col ${item.approved ? 'border-beige' : 'border-dashed border-beige opacity-70'}`}>
              <div className="flex gap-0.5 mb-3">
                {[1,2,3,4,5].map(n => (
                  <Star key={n} size={13} className={n <= item.rating ? 'text-gold fill-gold' : 'text-beige'} />
                ))}
              </div>
              <p className="font-sans text-muted text-sm leading-relaxed mb-4 flex-1 italic">&ldquo;{item.text}&rdquo;</p>
              <div className="flex items-start justify-between gap-2">
                <div>
                  <p className="font-sans text-charcoal text-sm font-medium">{item.name}</p>
                  <p className="font-sans text-muted text-xs">{item.event}</p>
                </div>
                <div className="flex gap-2 shrink-0">
                  <button
                    onClick={() => toggleApprove(item)}
                    className={`p-2 border transition-colors ${item.approved ? 'border-green-200 text-green-600 hover:bg-red-50 hover:border-red-200 hover:text-red-600' : 'border-beige text-muted hover:bg-green-50 hover:border-green-200 hover:text-green-600'}`}
                    title={item.approved ? 'Hide from public' : 'Show publicly'}
                  >
                    {item.approved ? <Check size={13} /> : <X size={13} />}
                  </button>
                  <button onClick={() => remove(item._id)} className="p-2 border border-beige text-muted hover:bg-red-50 hover:border-red-200 hover:text-red-600 transition-colors" title="Delete">
                    <Trash2 size={13} />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </>
  );
}
