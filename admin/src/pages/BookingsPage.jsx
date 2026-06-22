import { useState, useEffect } from 'react';
import { Helmet } from 'react-helmet-async';
import { Search, Filter, ChevronDown } from 'lucide-react';
import toast from 'react-hot-toast';
import api from '../services/api';

const STATUS_COLORS = {
  pending:   'bg-yellow-100 text-yellow-800',
  confirmed: 'bg-green-100 text-green-800',
  cancelled: 'bg-red-100 text-red-800',
  completed: 'bg-blue-100 text-blue-800',
};

const STATUSES = ['pending', 'confirmed', 'cancelled', 'completed'];

export default function BookingsPage() {
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [selected, setSelected] = useState(null);

  const load = () => {
    setLoading(true);
    api.get('/bookings')
      .then(res => setBookings(res.data?.bookings || []))
      .catch(() => toast.error('Failed to load bookings.'))
      .finally(() => setLoading(false));
  };

  useEffect(() => { load(); }, []);

  const updateStatus = async (id, status) => {
    try {
      await api.patch(`/bookings/${id}/status`, { status });
      toast.success(`Booking marked as ${status}`);
      load();
      setSelected(null);
    } catch {
      toast.error('Failed to update status.');
    }
  };

  const filtered = bookings.filter(b => {
    const matchSearch = !search ||
      `${b.firstName} ${b.lastName} ${b.email}`.toLowerCase().includes(search.toLowerCase());
    const matchStatus = statusFilter === 'all' || b.status === statusFilter;
    return matchSearch && matchStatus;
  });

  return (
    <>
      <Helmet><title>Bookings — Admin</title></Helmet>

      <div className="flex items-start justify-between mb-8 gap-4 flex-wrap">
        <div>
          <h1 className="font-serif text-charcoal text-3xl mb-1">Bookings</h1>
          <p className="font-sans text-muted text-sm">{filtered.length} total requests</p>
        </div>
      </div>

      <div className="flex flex-wrap gap-3 mb-6">
        <div className="relative flex-1 min-w-[200px]">
          <Search size={15} className="absolute left-4 top-1/2 -translate-y-1/2 text-muted" />
          <input
            value={search}
            onChange={e => setSearch(e.target.value)}
            placeholder="Search by name or email..."
            className="w-full font-sans text-sm text-charcoal bg-white border border-beige pl-10 pr-4 py-3 focus:outline-none focus:border-gold transition-colors"
          />
        </div>
        <div className="relative">
          <Filter size={14} className="absolute left-4 top-1/2 -translate-y-1/2 text-muted" />
          <select
            value={statusFilter}
            onChange={e => setStatusFilter(e.target.value)}
            className="font-sans text-sm text-charcoal bg-white border border-beige pl-10 pr-8 py-3 appearance-none focus:outline-none focus:border-gold transition-colors cursor-pointer"
          >
            <option value="all">All Statuses</option>
            {STATUSES.map(s => <option key={s} value={s}>{s.charAt(0).toUpperCase() + s.slice(1)}</option>)}
          </select>
          <ChevronDown size={14} className="absolute right-3 top-1/2 -translate-y-1/2 text-muted pointer-events-none" />
        </div>
      </div>

      <div className="bg-white border border-beige overflow-x-auto">
        {loading ? (
          <div className="py-20 text-center">
            <div className="w-6 h-6 border-2 border-gold border-t-transparent rounded-full animate-spin mx-auto" />
          </div>
        ) : filtered.length === 0 ? (
          <div className="py-20 text-center font-sans text-muted text-sm">No bookings found.</div>
        ) : (
          <table className="w-full">
            <thead>
              <tr className="border-b border-beige bg-cream/50">
                {['Client', 'Session Type', 'Preferred Date', 'Location', 'Status', 'Actions'].map(h => (
                  <th key={h} className="text-left font-sans text-xs tracking-widest uppercase text-muted px-5 py-3">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {filtered.map(b => (
                <tr key={b._id} className="border-b border-beige/50 hover:bg-cream/30 transition-colors">
                  <td className="px-5 py-4">
                    <p className="font-sans text-sm text-charcoal font-medium">{b.firstName} {b.lastName}</p>
                    <p className="font-sans text-xs text-muted">{b.email}</p>
                    {b.phone && <p className="font-sans text-xs text-muted">{b.phone}</p>}
                  </td>
                  <td className="px-5 py-4 font-sans text-sm text-charcoal">{b.sessionType}</td>
                  <td className="px-5 py-4 font-sans text-sm text-muted">
                    {b.date ? new Date(b.date).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }) : '—'}
                  </td>
                  <td className="px-5 py-4 font-sans text-sm text-muted max-w-[140px] truncate">{b.location || '—'}</td>
                  <td className="px-5 py-4">
                    <span className={`font-sans text-xs px-3 py-1 capitalize ${STATUS_COLORS[b.status] || 'bg-gray-100 text-gray-700'}`}>
                      {b.status}
                    </span>
                  </td>
                  <td className="px-5 py-4">
                    <button
                      onClick={() => setSelected(selected?._id === b._id ? null : b)}
                      className="font-sans text-xs tracking-widest uppercase text-gold hover:text-gold-dark transition-colors"
                    >
                      Manage
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>

      {selected && (
        <div className="mt-6 bg-white border border-gold/40 p-6">
          <div className="flex items-start justify-between mb-4">
            <h3 className="font-serif text-charcoal text-xl">{selected.firstName} {selected.lastName}</h3>
            <button onClick={() => setSelected(null)} className="font-sans text-xs text-muted hover:text-charcoal">&times; Close</button>
          </div>
          <div className="grid sm:grid-cols-2 gap-4 mb-6 font-sans text-sm text-muted">
            <div><span className="font-medium text-charcoal">Email: </span>{selected.email}</div>
            <div><span className="font-medium text-charcoal">Session: </span>{selected.sessionType}</div>
            <div><span className="font-medium text-charcoal">Location: </span>{selected.location || '—'}</div>
            <div><span className="font-medium text-charcoal">Referral: </span>{selected.referral || '—'}</div>
            {selected.message && (
              <div className="sm:col-span-2">
                <span className="font-medium text-charcoal">Message: </span>{selected.message}
              </div>
            )}
          </div>
          <div>
            <p className="font-sans text-xs tracking-widest uppercase text-muted mb-3">Update Status</p>
            <div className="flex flex-wrap gap-2">
              {STATUSES.map(s => (
                <button
                  key={s}
                  onClick={() => updateStatus(selected._id, s)}
                  className={`font-sans text-xs tracking-widest uppercase px-5 py-2.5 border transition-colors duration-200 ${
                    selected.status === s
                      ? 'bg-charcoal text-cream border-charcoal'
                      : 'border-beige text-charcoal hover:border-gold hover:text-gold'
                  }`}
                >
                  {s}
                </button>
              ))}
            </div>
          </div>
        </div>
      )}
    </>
  );
}
