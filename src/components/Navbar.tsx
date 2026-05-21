import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Bell, Menu, MoonStar, Search, Settings, UserCircle2, LogOut } from 'lucide-react';
import { Link } from 'react-router-dom';

interface NavbarProps {
  toggleSidebar: () => void;
  isSidebarOpen: boolean;
  currentPage?: string;
}

export default function Navbar({ toggleSidebar, currentPage }: NavbarProps) {
  const [showProfileMenu, setShowProfileMenu] = useState(false);
  const [showNotifications, setShowNotifications] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-white/70 bg-white/85 backdrop-blur-xl shadow-[0_10px_30px_rgba(15,23,42,0.05)]">
      <div className="mx-auto flex max-w-screen-2xl items-center justify-between gap-4 px-4 py-3 sm:px-6">
        <div className="flex items-center gap-3">
          <button
            onClick={toggleSidebar}
            className="inline-flex h-11 w-11 items-center justify-center rounded-2xl border border-slate-200 bg-white text-slate-700 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md lg:hidden"
          >
            <Menu size={20} />
          </button>

          <Link to="/" className="flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-gradient-to-br from-primary-600 to-sky-500 text-lg font-bold text-white shadow-lg shadow-primary-600/20">
              A
            </div>
            <div className="hidden sm:block">
              <p className="text-sm font-medium text-slate-500">Aarti Construction</p>
              <h1 className="text-lg font-semibold text-slate-900">{currentPage ?? 'Dashboard'}</h1>
            </div>
          </Link>
        </div>

        <div className="hidden min-w-[280px] flex-1 items-center justify-center px-6 md:flex">
          <div className="flex w-full max-w-xl items-center gap-3 rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-slate-500 shadow-sm">
            <Search size={18} />
            <span className="text-sm">Search projects, customers, photos, requests...</span>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <button className="hidden h-11 w-11 items-center justify-center rounded-2xl border border-slate-200 bg-white text-slate-700 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md sm:inline-flex">
            <MoonStar size={18} />
          </button>

          <button
            onClick={() => setShowNotifications((v) => !v)}
            className="relative h-11 w-11 rounded-2xl border border-slate-200 bg-white text-slate-700 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md"
          >
            <Bell size={18} className="mx-auto" />
            <span className="absolute right-2 top-2 h-2.5 w-2.5 rounded-full bg-rose-500 ring-2 ring-white" />
          </button>

          <button
            onClick={() => setShowProfileMenu((v) => !v)}
            className="flex h-11 items-center gap-3 rounded-2xl border border-slate-200 bg-white px-3 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md"
          >
            <div className="flex h-8 w-8 items-center justify-center rounded-full bg-primary-50 text-primary-700">
              <UserCircle2 size={22} />
            </div>
            <div className="hidden text-left sm:block">
              <p className="text-xs text-slate-500">Welcome</p>
              <p className="text-sm font-semibold text-slate-900">Rajesh</p>
            </div>
          </button>
        </div>
      </div>

      <AnimatePresence>
        {showNotifications && (
          <motion.div
            initial={{ opacity: 0, y: -8, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -8, scale: 0.98 }}
            className="absolute right-4 top-[4.8rem] w-[92vw] max-w-sm overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-2xl sm:right-8"
          >
            <div className="border-b border-slate-100 p-4">
              <h3 className="text-sm font-semibold text-slate-900">Notifications</h3>
              <p className="text-xs text-slate-500">Real-time updates from the site</p>
            </div>
            <div className="max-h-72 space-y-3 p-4">
              {[
                'Electrical work updated for Sunrise Heights',
                '5 new photos uploaded for Urban Plaza',
                'Change request approved for bedroom layout',
              ].map((item) => (
                <div key={item} className="rounded-2xl bg-slate-50 p-3 text-sm text-slate-700">
                  {item}
                </div>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {showProfileMenu && (
          <motion.div
            initial={{ opacity: 0, y: -8, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -8, scale: 0.98 }}
            className="absolute right-4 top-[4.8rem] w-56 overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-2xl sm:right-8"
          >
            <Link to="/dashboard" className="flex items-center gap-3 px-4 py-3 text-sm text-slate-700 hover:bg-slate-50">
              <UserCircle2 size={16} /> Profile
            </Link>
            <Link to="/settings" className="flex items-center gap-3 px-4 py-3 text-sm text-slate-700 hover:bg-slate-50">
              <Settings size={16} /> Settings
            </Link>
            <button className="flex w-full items-center gap-3 px-4 py-3 text-sm text-rose-600 hover:bg-rose-50">
              <LogOut size={16} /> Logout
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
