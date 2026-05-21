import { motion } from 'framer-motion';
import { ChevronRight, FolderOpen, Home, ImageIcon, Layers3, MessageSquareMore, Settings2, Users } from 'lucide-react';
import { Link, useLocation } from 'react-router-dom';

interface SidebarProps {
  isOpen: boolean;
  onClose: () => void;
  userRole?: 'customer' | 'coordinator' | 'admin';
}

export default function Sidebar({ isOpen, onClose, userRole = 'customer' }: SidebarProps) {
  const location = useLocation();

  const nav = {
    customer: [
      { icon: Home, label: 'Dashboard', path: '/dashboard' },
      { icon: FolderOpen, label: 'My Projects', path: '/my-projects' },
      { icon: ImageIcon, label: 'Gallery', path: '/gallery' },
      { icon: MessageSquareMore, label: 'Change Requests', path: '/change-requests' },
      { icon: Settings2, label: 'Settings', path: '/settings' },
    ],
    coordinator: [
      { icon: Home, label: 'Dashboard', path: '/coordinator/dashboard' },
      { icon: FolderOpen, label: 'All Projects', path: '/coordinator/projects' },
      { icon: Users, label: 'Customers', path: '/coordinator/customers' },
      { icon: ImageIcon, label: 'Photo Updates', path: '/coordinator/photos' },
      { icon: MessageSquareMore, label: 'Requests', path: '/coordinator/requests' },
      { icon: Settings2, label: 'Settings', path: '/settings' },
    ],
    admin: [
      { icon: Home, label: 'Dashboard', path: '/admin/dashboard' },
      { icon: FolderOpen, label: 'All Projects', path: '/admin/projects' },
      { icon: Users, label: 'Teams', path: '/admin/users' },
      { icon: Layers3, label: 'Analytics', path: '/admin/analytics' },
      { icon: Settings2, label: 'Settings', path: '/settings' },
    ],
  } as const;

  const items = nav[userRole];

  return (
    <>
      {isOpen && <div className="fixed inset-0 z-30 bg-slate-900/30 backdrop-blur-[2px] lg:hidden" onClick={onClose} />}

      <motion.aside
        initial={false}
        animate={{ x: isOpen ? 0 : -280 }}
        transition={{ type: 'spring', stiffness: 260, damping: 28 }}
        className="fixed left-0 top-[4.8rem] z-40 h-[calc(100vh-4.8rem)] w-72 border-r border-slate-200 bg-white/90 p-4 shadow-[12px_0_40px_rgba(15,23,42,0.05)] backdrop-blur-xl lg:translate-x-0"
      >
        <div className="glass-card mb-4 p-4">
          <p className="text-xs font-semibold uppercase tracking-[0.25em] text-slate-500">Project Hub</p>
          <h2 className="mt-2 text-xl font-semibold text-slate-900">Arty Workspace</h2>
          <p className="text-sm text-slate-500">Smart construction tracking</p>
        </div>

        <nav className="space-y-2">
          {items.map((item) => {
            const Icon = item.icon;
            const active = location.pathname === item.path;
            return (
              <Link
                key={item.path}
                to={item.path}
                onClick={onClose}
                className={`group flex items-center justify-between rounded-2xl px-4 py-3 transition-all duration-300 ${active ? 'bg-gradient-to-r from-primary-600 to-sky-500 text-white shadow-lg shadow-primary-600/20' : 'text-slate-700 hover:bg-slate-50'}`}
              >
                <div className="flex items-center gap-3">
                  <Icon size={18} className={active ? 'text-white' : 'text-slate-500'} />
                  <span className="text-sm font-medium">{item.label}</span>
                </div>
                <ChevronRight size={16} className={active ? 'text-white' : 'text-slate-400'} />
              </Link>
            );
          })}
        </nav>

        <div className="mt-6 rounded-3xl bg-gradient-to-br from-primary-50 to-emerald-50 p-4 ring-1 ring-primary-100">
          <p className="text-sm font-semibold text-slate-900">Today's highlight</p>
          <p className="mt-1 text-sm text-slate-600">3 photo updates, 2 approvals, 1 delivery scheduled.</p>
        </div>
      </motion.aside>
    </>
  );
}
