import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Helmet } from 'react-helmet-async';
import { Calendar, ImageIcon, BookOpen, MessageSquare, Users } from 'lucide-react';
import api from '../services/api';

const STATUS_COLORS = {
  pending:   'bg-yellow-100 text-yellow-800',
  confirmed: 'bg-green-100 text-green-800',
  cancelled: 'bg-red-100 text-red-800',
  completed: 'bg-blue-100 text-blue-800',
};

export default function DashboardPage() {
  const [stats, setStats] = useState(null);
  const [recentBookings, setRecentBookings] = useState([]);

  useEffect(() => {
    api.get('/dashboard').then(res => {
      setStats(res.data?.stats);
      setRecentBookings(res.data?.recentBookings || []);
    }).catch(() => {});
  }, []);

  const cards = [
    { label: 'Total Bookings',    value: stats?.totalBookings      ?? '—', icon: Calendar,      link: '/bookings',     color: 'text-blue-600' },
    { label: 'Gallery Images',    value: stats?.totalGalleryImages ?? '—', icon: ImageIcon,     link: '/gallery',      color: 'text-gold' },
    { label: 'Blog Posts',        value: stats?.totalBlogs         ?? '—', icon: BookOpen,      link: '/blogs',        color: 'text-green-600' },
    { label: 'Testimonials',      value: stats?.totalTestimonials  ?? '—', icon: MessageSquare, link: '/testimonials', color: 'text-purple-600' },
    { label: 'Contact Messages',  value: stats?.totalContacts      ?? '—', icon: Users,         link: '/contacts',     color: 'text-red-600' },
  ];

  return (
    <>
      <Helmet><title>Dashboard — Admin</title></Helmet>

      <div className="mb-8">
        <h1 className="font-serif text-charcoal text-3xl mb-1">Dashboard</h1>
        <p className="font-sans text-muted text-sm">Welcome back. Here is an overview of your studio.</p>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-3 gap-4 mb-10">
        {cards.map((card, i) => {
          const Icon = card.icon;
          return (
            <motion.div
              key={card.label}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.08 }}
            >
              <Link
                to={card.link}
                className="block bg-white border border-beige p-6 hover:border-gold transition-colors duration-300"
              >
                <div className="flex items-start justify-between mb-4">
                  <Icon size={20} className={`${card.color} shrink-0`} strokeWidth={1.5} />
                </div>
                <p className="font-serif text-charcoal text-3xl mb-1">{card.value}</p>
                <p className="font-sans text-muted text-xs tracking-wide">{card.label}</p>
              </Link>
            </motion.div>
          );
        })}
      </div>

      <div className="bg-white border border-beige">
        <div className="flex items-center justify-between px-6 py-4 border-b border-beige">
          <h2 className="font-serif text-charcoal text-xl">Recent Bookings</h2>
          <Link to="/bookings" className="font-sans text-xs tracking-widest uppercase text-gold hover:text-gold-dark transition-colors">
            View All
          </Link>
        </div>
        {recentBookings.length === 0 ? (
          <div className="py-16 text-center font-sans text-muted text-sm">No bookings yet.</div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-beige">
                  {['Client', 'Session Type', 'Date', 'Status'].map(h => (
                    <th key={h} className="text-left font-sans text-xs tracking-widest uppercase text-muted px-6 py-3">{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {recentBookings.map((b) => (
                  <tr key={b._id} className="border-b border-beige/50 hover:bg-cream/40 transition-colors">
                    <td className="px-6 py-4">
                      <p className="font-sans text-charcoal text-sm font-medium">{b.firstName} {b.lastName}</p>
                      <p className="font-sans text-muted text-xs">{b.email}</p>
                    </td>
                    <td className="px-6 py-4 font-sans text-charcoal text-sm">{b.sessionType}</td>
                    <td className="px-6 py-4 font-sans text-muted text-sm">
                      {b.date ? new Date(b.date).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }) : '—'}
                    </td>
                    <td className="px-6 py-4">
                      <span className={`font-sans text-xs px-3 py-1 capitalize ${STATUS_COLORS[b.status] || 'bg-gray-100 text-gray-700'}`}>
                        {b.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </>
  );
}
