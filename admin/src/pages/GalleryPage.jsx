import { useState, useEffect, useRef } from 'react';
import { Helmet } from 'react-helmet-async';
import { Upload, Trash2, Star, StarOff, ImageIcon } from 'lucide-react';
import toast from 'react-hot-toast';
import api from '../services/api';

const CATEGORIES = ['Wedding', 'Engagement', 'Lifestyle', 'Family', 'Maternity'];

export default function GalleryPage() {
  const [images, setImages] = useState([]);
  const [loading, setLoading] = useState(true);
  const [uploading, setUploading] = useState(false);
  const [form, setForm] = useState({ title: '', category: 'Wedding', featured: false });
  const fileRef = useRef(null);

  const load = () => {
    setLoading(true);
    api.get('/gallery')
      .then(res => setImages(res.data?.images || []))
      .catch(() => toast.error('Failed to load gallery.'))
      .finally(() => setLoading(false));
  };

  useEffect(() => { load(); }, []);

  const handleUpload = async (e) => {
    e.preventDefault();
    const file = fileRef.current?.files?.[0];
    if (!file) return toast.error('Please select an image.');
    const fd = new FormData();
    fd.append('image', file);
    fd.append('title', form.title);
    fd.append('category', form.category);
    fd.append('featured', form.featured);
    setUploading(true);
    try {
      await api.post('/gallery', fd, { headers: { 'Content-Type': 'multipart/form-data' } });
      toast.success('Image uploaded successfully.');
      setForm({ title: '', category: 'Wedding', featured: false });
      fileRef.current.value = '';
      load();
    } catch {
      toast.error('Upload failed. Check your Cloudinary settings.');
    } finally {
      setUploading(false);
    }
  };

  const deleteImage = async (id) => {
    if (!window.confirm('Delete this image? This cannot be undone.')) return;
    try {
      await api.delete(`/gallery/${id}`);
      toast.success('Image deleted.');
      load();
    } catch {
      toast.error('Delete failed.');
    }
  };

  const toggleFeatured = async (id, current) => {
    try {
      await api.patch(`/gallery/${id}`, { featured: !current });
      load();
    } catch {
      toast.error('Failed to update.');
    }
  };

  return (
    <>
      <Helmet><title>Gallery — Admin</title></Helmet>

      <div className="mb-8">
        <h1 className="font-serif text-charcoal text-3xl mb-1">Gallery</h1>
        <p className="font-sans text-muted text-sm">{images.length} images in portfolio</p>
      </div>

      <div className="bg-white border border-beige p-6 mb-8">
        <h2 className="font-serif text-charcoal text-xl mb-5">Upload New Image</h2>
        <form onSubmit={handleUpload} className="grid sm:grid-cols-2 md:grid-cols-4 gap-4 items-end">
          <div>
            <label className="font-sans text-xs tracking-widest uppercase text-muted mb-2 block">Title</label>
            <input
              value={form.title}
              onChange={e => setForm(f => ({ ...f, title: e.target.value }))}
              placeholder="Image title"
              className="w-full font-sans text-sm text-charcoal bg-cream border border-beige px-4 py-3 focus:outline-none focus:border-gold transition-colors"
            />
          </div>
          <div>
            <label className="font-sans text-xs tracking-widest uppercase text-muted mb-2 block">Category</label>
            <select
              value={form.category}
              onChange={e => setForm(f => ({ ...f, category: e.target.value }))}
              className="w-full font-sans text-sm text-charcoal bg-cream border border-beige px-4 py-3 focus:outline-none focus:border-gold transition-colors appearance-none cursor-pointer"
            >
              {CATEGORIES.map(c => <option key={c} value={c}>{c}</option>)}
            </select>
          </div>
          <div>
            <label className="font-sans text-xs tracking-widest uppercase text-muted mb-2 block">Image File</label>
            <input
              ref={fileRef}
              type="file"
              accept="image/*"
              className="w-full font-sans text-sm text-charcoal bg-cream border border-beige px-4 py-2.5 focus:outline-none focus:border-gold transition-colors file:mr-3 file:font-sans file:text-xs file:tracking-widest file:uppercase file:bg-charcoal file:text-cream file:border-0 file:px-3 file:py-1.5 file:cursor-pointer hover:file:bg-gold hover:file:text-charcoal"
            />
          </div>
          <div className="flex items-center gap-4">
            <label className="flex items-center gap-2 cursor-pointer font-sans text-sm text-charcoal">
              <input
                type="checkbox"
                checked={form.featured}
                onChange={e => setForm(f => ({ ...f, featured: e.target.checked }))}
                className="accent-gold w-4 h-4"
              />
              Featured
            </label>
            <button
              type="submit"
              disabled={uploading}
              className="flex-1 flex items-center justify-center gap-2 bg-gold text-charcoal font-sans text-sm tracking-widest uppercase py-3 px-5 hover:bg-gold-dark transition-colors disabled:opacity-60"
            >
              <Upload size={15} />
              {uploading ? 'Uploading...' : 'Upload'}
            </button>
          </div>
        </form>
      </div>

      {loading ? (
        <div className="py-20 text-center">
          <div className="w-6 h-6 border-2 border-gold border-t-transparent rounded-full animate-spin mx-auto" />
        </div>
      ) : images.length === 0 ? (
        <div className="py-20 text-center">
          <ImageIcon size={40} className="text-beige mx-auto mb-3" />
          <p className="font-sans text-muted text-sm">No images yet. Upload your first one above.</p>
        </div>
      ) : (
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-3">
          {images.map(img => (
            <div key={img._id} className="relative group aspect-square bg-beige overflow-hidden">
              <img src={img.imageUrl} alt={img.title || 'Gallery'} className="w-full h-full object-cover" />
              <div className="absolute inset-0 bg-charcoal/0 group-hover:bg-charcoal/50 transition-all duration-300 flex items-center justify-center gap-3">
                <button
                  onClick={() => toggleFeatured(img._id, img.featured)}
                  className="opacity-0 group-hover:opacity-100 transition-opacity p-2 bg-white/90 hover:bg-gold"
                  title={img.featured ? 'Remove from featured' : 'Add to featured'}
                >
                  {img.featured
                    ? <Star size={15} className="text-gold fill-gold" />
                    : <StarOff size={15} className="text-charcoal" />}
                </button>
                <button
                  onClick={() => deleteImage(img._id)}
                  className="opacity-0 group-hover:opacity-100 transition-opacity p-2 bg-white/90 hover:bg-red-500 hover:text-white"
                  title="Delete image"
                >
                  <Trash2 size={15} className="text-charcoal" />
                </button>
              </div>
              {img.featured && (
                <div className="absolute top-2 left-2 bg-gold px-2 py-0.5">
                  <Star size={10} className="text-charcoal fill-charcoal" />
                </div>
              )}
              {img.category && (
                <div className="absolute bottom-0 inset-x-0 bg-charcoal/70 px-2 py-1.5 translate-y-full group-hover:translate-y-0 transition-transform duration-300">
                  <p className="font-sans text-cream text-xs truncate">{img.title || img.category}</p>
                </div>
              )}
            </div>
          ))}
        </div>
      )}
    </>
  );
}
