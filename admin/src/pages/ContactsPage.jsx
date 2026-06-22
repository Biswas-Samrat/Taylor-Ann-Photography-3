import { useState, useEffect } from 'react';
import { Helmet } from 'react-helmet-async';
import { Mail, Trash2, ChevronDown } from 'lucide-react';
import toast from 'react-hot-toast';
import api from '../services/api';

export default function ContactsPage() {
  const [messages, setMessages] = useState([]);
  const [loading, setLoading] = useState(true);
  const [expanded, setExpanded] = useState(null);

  const load = () => {
    setLoading(true);
    api.get('/contact')
      .then(res => setMessages(res.data?.contacts || []))
      .catch(() => toast.error('Failed to load messages.'))
      .finally(() => setLoading(false));
  };

  useEffect(() => { load(); }, []);

  const remove = async (id) => {
    if (!window.confirm('Delete this message?')) return;
    try {
      await api.delete(`/contact/${id}`);
      toast.success('Message deleted.');
      load();
    } catch {
      toast.error('Delete failed.');
    }
  };

  const markRead = async (id) => {
    try {
      await api.patch(`/contact/${id}/read`);
      load();
    } catch { /* silent */ }
  };

  const toggle = (id) => {
    const msg = messages.find(m => m._id === id);
    if (msg && !msg.read) markRead(id);
    setExpanded(e => e === id ? null : id);
  };

  return (
    <>
      <Helmet><title>Contact Messages — Admin</title></Helmet>

      <div className="mb-8">
        <h1 className="font-serif text-charcoal text-3xl mb-1">Contact Messages</h1>
        <p className="font-sans text-muted text-sm">
          {messages.filter(m => !m.read).length} unread of {messages.length} total
        </p>
      </div>

      {loading ? (
        <div className="py-20 text-center">
          <div className="w-6 h-6 border-2 border-gold border-t-transparent rounded-full animate-spin mx-auto" />
        </div>
      ) : messages.length === 0 ? (
        <div className="py-20 text-center">
          <Mail size={36} className="text-beige mx-auto mb-3" />
          <p className="font-sans text-muted text-sm">No contact messages yet.</p>
        </div>
      ) : (
        <div className="space-y-2">
          {messages.map(msg => (
            <div key={msg._id} className={`bg-white border transition-colors ${!msg.read ? 'border-gold/50' : 'border-beige'}`}>
              <button
                className="w-full flex items-center gap-4 px-5 py-4 text-left hover:bg-cream/40 transition-colors"
                onClick={() => toggle(msg._id)}
              >
                <div className={`w-2 h-2 rounded-full shrink-0 ${!msg.read ? 'bg-gold' : 'bg-transparent'}`} />
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-3 flex-wrap">
                    <p className={`font-sans text-sm ${!msg.read ? 'text-charcoal font-medium' : 'text-muted'}`}>
                      {msg.name}
                    </p>
                    <p className="font-sans text-xs text-muted">{msg.email}</p>
                  </div>
                  <p className="font-sans text-sm text-charcoal/80 truncate">{msg.subject}</p>
                </div>
                <div className="flex items-center gap-3 shrink-0">
                  <p className="font-sans text-xs text-muted hidden sm:block">
                    {new Date(msg.createdAt).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}
                  </p>
                  <ChevronDown
                    size={16}
                    className={`text-muted transition-transform duration-200 ${expanded === msg._id ? 'rotate-180' : ''}`}
                  />
                </div>
              </button>

              {expanded === msg._id && (
                <div className="px-5 pb-5 pt-1 border-t border-beige">
                  <p className="font-sans text-sm text-charcoal leading-relaxed mb-5">{msg.message}</p>
                  <div className="flex items-center gap-4 flex-wrap">
                    <a
                      href={`mailto:${msg.email}?subject=Re: ${msg.subject}`}
                      className="inline-flex items-center gap-2 font-sans text-xs tracking-widest uppercase bg-gold text-charcoal px-5 py-2.5 hover:bg-gold-dark transition-colors"
                    >
                      <Mail size={13} /> Reply via Email
                    </a>
                    <button
                      onClick={() => remove(msg._id)}
                      className="inline-flex items-center gap-2 font-sans text-xs tracking-widest uppercase border border-beige text-muted px-5 py-2.5 hover:border-red-300 hover:text-red-600 transition-colors"
                    >
                      <Trash2 size={13} /> Delete
                    </button>
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>
      )}
    </>
  );
}
