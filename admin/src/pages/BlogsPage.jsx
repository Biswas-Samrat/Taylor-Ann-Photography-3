import { useState, useEffect } from 'react';
import { Helmet } from 'react-helmet-async';
import { Plus, Edit2, Trash2, Eye, EyeOff, X } from 'lucide-react';
import toast from 'react-hot-toast';
import api from '../services/api';

const CATEGORIES = ['Tips & Education', 'Client Tips', 'Weddings', 'Engagements', 'Behind the Lens', 'Personal'];
const EMPTY = { title: '', excerpt: '', content: '', category: 'Tips & Education', coverImage: '', readTime: 5, published: false };

function BlogForm({ initial, onSave, onCancel }) {
  const [form, setForm] = useState(initial);
  const [saving, setSaving] = useState(false);
  const [coverFile, setCoverFile] = useState(null);
  const set = (k, v) => setForm(f => ({ ...f, [k]: v }));

  const submit = async (e) => {
    e.preventDefault();
    if (!form.title || !form.excerpt) return toast.error('Title and excerpt are required.');
    setSaving(true);
    try {
      const fd = new FormData();
      Object.entries(form).forEach(([k, v]) => fd.append(k, v));
      if (coverFile) fd.append('coverImage', coverFile);
      await onSave(fd, form._id);
      toast.success(form._id ? 'Post updated.' : 'Post created.');
    } catch {
      toast.error('Failed to save post.');
    } finally {
      setSaving(false);
    }
  };

  const inputCls = 'w-full font-sans text-sm text-charcoal bg-cream border border-beige px-4 py-3 focus:outline-none focus:border-gold transition-colors';

  return (
    <div className="bg-white border border-gold/40 p-6 mb-6">
      <div className="flex items-center justify-between mb-5">
        <h2 className="font-serif text-charcoal text-xl">{form._id ? 'Edit Post' : 'New Blog Post'}</h2>
        <button onClick={onCancel} className="text-muted hover:text-charcoal"><X size={18} /></button>
      </div>
      <form onSubmit={submit} className="space-y-4">
        <div className="grid sm:grid-cols-2 gap-4">
          <div>
            <label className="font-sans text-xs tracking-widest uppercase text-muted mb-2 block">Title *</label>
            <input value={form.title} onChange={e => set('title', e.target.value)} placeholder="Post title" className={inputCls} />
          </div>
          <div>
            <label className="font-sans text-xs tracking-widest uppercase text-muted mb-2 block">Category</label>
            <select value={form.category} onChange={e => set('category', e.target.value)} className={inputCls + ' appearance-none cursor-pointer'}>
              {CATEGORIES.map(c => <option key={c} value={c}>{c}</option>)}
            </select>
          </div>
        </div>
        <div className="grid sm:grid-cols-2 gap-4">
          <div>
            <label className="font-sans text-xs tracking-widest uppercase text-muted mb-2 block">Cover Image URL or Upload</label>
            <input placeholder="https://..." value={form.coverImage} onChange={e => set('coverImage', e.target.value)} className={inputCls} />
            <input
              type="file" accept="image/*"
              className="mt-2 w-full font-sans text-xs text-muted file:mr-2 file:font-sans file:text-xs file:bg-charcoal file:text-cream file:border-0 file:px-3 file:py-1.5 file:cursor-pointer"
              onChange={e => setCoverFile(e.target.files[0])}
            />
          </div>
          <div>
            <label className="font-sans text-xs tracking-widest uppercase text-muted mb-2 block">Read Time (minutes)</label>
            <input type="number" min={1} value={form.readTime} onChange={e => set('readTime', +e.target.value)} className={inputCls} />
          </div>
        </div>
        <div>
          <label className="font-sans text-xs tracking-widest uppercase text-muted mb-2 block">Excerpt *</label>
          <textarea value={form.excerpt} onChange={e => set('excerpt', e.target.value)} rows={2} placeholder="Short description shown in listings..." className={inputCls + ' resize-none'} />
        </div>
        <div>
          <label className="font-sans text-xs tracking-widest uppercase text-muted mb-2 block">Content (HTML)</label>
          <textarea value={form.content} onChange={e => set('content', e.target.value)} rows={10} placeholder="<p>Your blog post content here...</p>" className={inputCls + ' resize-y font-mono text-xs'} />
        </div>
        <div className="flex items-center justify-between pt-2">
          <label className="flex items-center gap-2 cursor-pointer font-sans text-sm text-charcoal">
            <input type="checkbox" checked={form.published} onChange={e => set('published', e.target.checked)} className="accent-gold w-4 h-4" />
            Publish immediately
          </label>
          <div className="flex gap-3">
            <button type="button" onClick={onCancel} className="font-sans text-xs tracking-widest uppercase px-6 py-3 border border-beige text-muted hover:border-charcoal hover:text-charcoal transition-colors">
              Cancel
            </button>
            <button type="submit" disabled={saving} className="font-sans text-xs tracking-widest uppercase px-8 py-3 bg-gold text-charcoal hover:bg-gold-dark transition-colors disabled:opacity-60">
              {saving ? 'Saving...' : form._id ? 'Update Post' : 'Create Post'}
            </button>
          </div>
        </div>
      </form>
    </div>
  );
}

export default function BlogsPage() {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [editing, setEditing] = useState(null);

  const load = () => {
    setLoading(true);
    api.get('/blogs/all')
      .then(res => setPosts(res.data?.blogs || []))
      .catch(() => toast.error('Failed to load posts.'))
      .finally(() => setLoading(false));
  };

  useEffect(() => { load(); }, []);

  const save = async (fd, id) => {
    if (id) {
      await api.put(`/blogs/${id}`, fd, { headers: { 'Content-Type': 'multipart/form-data' } });
    } else {
      await api.post('/blogs', fd, { headers: { 'Content-Type': 'multipart/form-data' } });
    }
    setEditing(null);
    load();
  };

  const deletePost = async (id) => {
    if (!window.confirm('Delete this post?')) return;
    try {
      await api.delete(`/blogs/${id}`);
      toast.success('Post deleted.');
      load();
    } catch {
      toast.error('Delete failed.');
    }
  };

  const togglePublish = async (post) => {
    try {
      const fd = new FormData();
      fd.append('title', post.title);
      fd.append('excerpt', post.excerpt || '');
      fd.append('category', post.category || '');
      fd.append('published', !post.published);
      await api.put(`/blogs/${post._id}`, fd, { headers: { 'Content-Type': 'multipart/form-data' } });
      load();
    } catch {
      toast.error('Failed to update.');
    }
  };

  return (
    <>
      <Helmet><title>Blog — Admin</title></Helmet>

      <div className="flex items-start justify-between mb-8 gap-4 flex-wrap">
        <div>
          <h1 className="font-serif text-charcoal text-3xl mb-1">Blog</h1>
          <p className="font-sans text-muted text-sm">{posts.length} posts</p>
        </div>
        {!editing && (
          <button
            onClick={() => setEditing(EMPTY)}
            className="flex items-center gap-2 bg-gold text-charcoal font-sans text-xs tracking-widest uppercase px-6 py-3 hover:bg-gold-dark transition-colors"
          >
            <Plus size={15} /> New Post
          </button>
        )}
      </div>

      {editing && <BlogForm initial={editing} onSave={save} onCancel={() => setEditing(null)} />}

      <div className="bg-white border border-beige overflow-x-auto">
        {loading ? (
          <div className="py-20 text-center">
            <div className="w-6 h-6 border-2 border-gold border-t-transparent rounded-full animate-spin mx-auto" />
          </div>
        ) : posts.length === 0 ? (
          <div className="py-20 text-center font-sans text-muted text-sm">No blog posts yet.</div>
        ) : (
          <table className="w-full">
            <thead>
              <tr className="border-b border-beige bg-cream/50">
                {['Title', 'Category', 'Status', 'Created', 'Actions'].map(h => (
                  <th key={h} className="text-left font-sans text-xs tracking-widest uppercase text-muted px-5 py-3">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {posts.map(p => (
                <tr key={p._id} className="border-b border-beige/50 hover:bg-cream/30 transition-colors">
                  <td className="px-5 py-4">
                    <p className="font-sans text-sm text-charcoal font-medium line-clamp-1">{p.title}</p>
                    <p className="font-sans text-xs text-muted line-clamp-1 mt-0.5">{p.excerpt}</p>
                  </td>
                  <td className="px-5 py-4 font-sans text-sm text-muted">{p.category}</td>
                  <td className="px-5 py-4">
                    <span className={`font-sans text-xs px-3 py-1 ${p.published ? 'bg-green-100 text-green-700' : 'bg-gray-100 text-gray-600'}`}>
                      {p.published ? 'Published' : 'Draft'}
                    </span>
                  </td>
                  <td className="px-5 py-4 font-sans text-xs text-muted">
                    {new Date(p.createdAt).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}
                  </td>
                  <td className="px-5 py-4">
                    <div className="flex items-center gap-3">
                      <button onClick={() => setEditing(p)} className="text-muted hover:text-charcoal transition-colors" title="Edit">
                        <Edit2 size={15} />
                      </button>
                      <button onClick={() => togglePublish(p)} className="text-muted hover:text-charcoal transition-colors" title={p.published ? 'Unpublish' : 'Publish'}>
                        {p.published ? <EyeOff size={15} /> : <Eye size={15} />}
                      </button>
                      <button onClick={() => deletePost(p._id)} className="text-muted hover:text-red-500 transition-colors" title="Delete">
                        <Trash2 size={15} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </>
  );
}
