import { useState } from 'react';
import { NavLink, Outlet, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import {
  Aperture,
  BookOpen,
  Calendar,
  Images,
  LayoutDashboard,
  LogOut,
  Mail,
  Menu,
  MessageSquare,
  Settings,
  X,
} from 'lucide-react';

const navItems = [
  { to: '/dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { to: '/bookings', label: 'Bookings', icon: Calendar },
  { to: '/gallery', label: 'Gallery', icon: Images },
  { to: '/blogs', label: 'Journal', icon: BookOpen },
  { to: '/testimonials', label: 'Reviews', icon: MessageSquare },
  { to: '/contacts', label: 'Messages', icon: Mail },
];

export default function AdminLayout() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const navLinkClass = ({ isActive }) =>
    `flex items-center gap-3 rounded-full px-4 py-3 text-sm font-semibold transition ${
      isActive
        ? 'bg-charcoal text-cream shadow-lg shadow-charcoal/10'
        : 'text-charcoal/62 hover:bg-cream hover:text-charcoal'
    }`;

  const SidebarContent = () => (
    <div className="flex h-full flex-col">
      <div className="border-b border-beige px-5 py-6">
        <div className="flex items-center gap-3">
          <span className="flex h-12 w-12 items-center justify-center rounded-full bg-charcoal text-gold">
            <Aperture size={22} />
          </span>
          <div>
            <p className="font-serif text-xl text-charcoal">Taylor Ann</p>
            <p className="text-[0.62rem] font-bold uppercase tracking-[0.28em] text-muted">Studio Admin</p>
          </div>
        </div>
      </div>

      <nav className="flex-1 space-y-2 overflow-y-auto px-3 py-5">
        <p className="px-4 pb-2 text-[0.65rem] font-bold uppercase tracking-[0.22em] text-muted">Workspace</p>
        {navItems.map(({ to, label, icon: Icon }) => (
          <NavLink key={to} to={to} onClick={() => setSidebarOpen(false)} className={navLinkClass}>
            <Icon size={17} strokeWidth={1.7} />
            {label}
          </NavLink>
        ))}
        <div className="border-t border-beige pt-4">
          <NavLink to="/settings" onClick={() => setSidebarOpen(false)} className={navLinkClass}>
            <Settings size={17} strokeWidth={1.7} />
            Settings
          </NavLink>
        </div>
      </nav>

      <div className="border-t border-beige bg-cream/70 p-4">
        <div className="mb-3 flex items-center gap-3 rounded-2xl bg-white p-3">
          <span className="flex h-10 w-10 items-center justify-center rounded-full bg-gold text-charcoal">
            {(user?.name || user?.email || 'A')[0].toUpperCase()}
          </span>
          <div className="min-w-0">
            <p className="truncate text-sm font-bold text-charcoal">{user?.name || 'Admin'}</p>
            <p className="truncate text-xs text-muted">{user?.email}</p>
          </div>
        </div>
        <button
          onClick={handleLogout}
          className="flex w-full items-center gap-3 rounded-full px-4 py-3 text-sm font-semibold text-rose transition hover:bg-rose/10"
        >
          <LogOut size={17} />
          Sign Out
        </button>
      </div>
    </div>
  );

  return (
    <div className="flex h-screen overflow-hidden bg-background">
      <aside className="hidden w-72 shrink-0 border-r border-beige bg-white/80 backdrop-blur-xl lg:flex lg:flex-col">
        <SidebarContent />
      </aside>

      {sidebarOpen && (
        <div className="fixed inset-0 z-50 flex lg:hidden">
          <button className="fixed inset-0 bg-charcoal/50 backdrop-blur-sm" onClick={() => setSidebarOpen(false)} aria-label="Close sidebar backdrop" />
          <aside className="relative z-10 flex w-80 max-w-[86vw] flex-col bg-white shadow-2xl">
            <button
              onClick={() => setSidebarOpen(false)}
              className="absolute right-4 top-4 rounded-full border border-beige bg-cream p-2 text-charcoal"
              aria-label="Close sidebar"
            >
              <X size={18} />
            </button>
            <SidebarContent />
          </aside>
        </div>
      )}

      <div className="flex min-w-0 flex-1 flex-col">
        <header className="flex shrink-0 items-center gap-4 border-b border-beige bg-cream/78 px-4 py-4 backdrop-blur-xl sm:px-6">
          <button
            onClick={() => setSidebarOpen(true)}
            className="rounded-full border border-beige bg-white p-2 text-charcoal lg:hidden"
            aria-label="Open sidebar"
          >
            <Menu size={20} />
          </button>
          <div>
            <p className="text-[0.65rem] font-bold uppercase tracking-[0.22em] text-muted">Control room</p>
            <h1 className="font-serif text-2xl text-charcoal">Studio Dashboard</h1>
          </div>
          <div className="ml-auto flex items-center gap-2">
            <a
              href={import.meta.env.VITE_CLIENT_URL || 'http://localhost:5173'}
              target="_blank"
              rel="noreferrer"
              className="hidden rounded-full border border-beige bg-white px-4 py-2 text-xs font-bold uppercase tracking-[0.14em] text-charcoal transition hover:border-gold hover:text-gold-dark sm:inline-flex"
            >
              View Site
            </a>
            <NavLink
              to="/settings"
              className={({ isActive }) =>
                `rounded-full border p-2 transition ${isActive ? 'border-charcoal bg-charcoal text-cream' : 'border-beige bg-white text-charcoal hover:border-gold'}`
              }
              aria-label="Settings"
            >
              <Settings size={18} />
            </NavLink>
          </div>
        </header>

        <main className="flex-1 overflow-y-auto p-4 sm:p-6 lg:p-8">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
