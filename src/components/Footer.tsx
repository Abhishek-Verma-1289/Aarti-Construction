import { Mail, MapPin, Phone } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function Footer() {
  return (
    <footer className="border-t border-white/60 bg-white/80 backdrop-blur-xl">
      <div className="mx-auto max-w-screen-2xl px-4 py-12 sm:px-6">
        <div className="grid gap-10 md:grid-cols-4">
          <div className="md:col-span-1">
            <div className="flex items-center gap-3">
              <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-gradient-to-br from-primary-600 to-sky-500 font-bold text-white shadow-lg shadow-primary-600/20">A</div>
              <div>
                <p className="text-sm text-slate-500">Aarti Construction</p>
                <h3 className="text-lg font-semibold text-slate-900">Smart delivery tracker</h3>
              </div>
            </div>
            <p className="mt-4 max-w-sm text-sm leading-6 text-slate-600">
              Transparent construction updates, customer-friendly customization, and beautiful project tracking.
            </p>
          </div>

          <div>
            <h4 className="text-sm font-semibold uppercase tracking-[0.2em] text-slate-500">Explore</h4>
            <ul className="mt-4 space-y-3 text-sm text-slate-600">
              <li><Link to="/dashboard" className="hover:text-primary-700">Dashboard</Link></li>
              <li><Link to="/my-projects" className="hover:text-primary-700">Projects</Link></li>
              <li><Link to="/gallery" className="hover:text-primary-700">Gallery</Link></li>
              <li><Link to="/change-requests" className="hover:text-primary-700">Change Requests</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="text-sm font-semibold uppercase tracking-[0.2em] text-slate-500">Contact</h4>
            <div className="mt-4 space-y-3 text-sm text-slate-600">
              <div className="flex items-center gap-2"><Phone size={16} /> +91 98765 43210</div>
              <div className="flex items-center gap-2"><Mail size={16} /> info@aarti.com</div>
              <div className="flex items-start gap-2"><MapPin size={16} className="mt-0.5" /> Bangalore, India</div>
            </div>
          </div>

          <div>
            <h4 className="text-sm font-semibold uppercase tracking-[0.2em] text-slate-500">Demo mode</h4>
            <p className="mt-4 text-sm leading-6 text-slate-600">The frontend uses polished sample data, progress photos, and visual project updates.</p>
          </div>
        </div>

        <div className="mt-10 border-t border-slate-200 pt-6 text-center text-sm text-slate-500">
          © 2026 Aarti Construction. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
