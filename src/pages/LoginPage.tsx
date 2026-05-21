import { useState, type FormEvent } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Eye, EyeOff, Lock, Mail, Sparkles, ShieldCheck } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';
import Footer from '../components/Footer';

export default function LoginPage() {
  const [role, setRole] = useState<'customer' | 'coordinator' | 'admin'>('customer');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const navigate = useNavigate();

  const demoCredentials = {
    customer: { email: 'rajesh.kumar@email.com', password: 'password123' },
    coordinator: { email: 'arun.singh@aarti.com', password: 'password123' },
    admin: { email: 'admin@aarti.com', password: 'password123' },
  };

  const fillDemoCredentials = () => {
    const creds = demoCredentials[role];
    setEmail(creds.email);
    setPassword(creds.password);
  };

  const handleLogin = (event: FormEvent) => {
    event.preventDefault();
    setIsLoading(true);
    window.setTimeout(() => {
      setIsLoading(false);
      navigate(role === 'customer' ? '/dashboard' : role === 'coordinator' ? '/coordinator/dashboard' : '/admin/dashboard');
    }, 700);
  };

  return (
    <div className="page-shell min-h-screen flex flex-col">
      <div className="border-b border-white/70 bg-white/85 backdrop-blur-xl">
        <div className="mx-auto flex max-w-screen-2xl items-center justify-between px-4 py-4 sm:px-6">
          <Link to="/" className="flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-gradient-to-br from-primary-600 to-sky-500 text-white shadow-lg shadow-primary-600/20">A</div>
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-slate-500">Aarti Construction</p>
              <p className="text-sm font-semibold text-slate-900">Login Portal</p>
            </div>
          </Link>
          <Link to="/" className="text-sm font-semibold text-slate-600 hover:text-primary-700">Back to home</Link>
        </div>
      </div>

      <main className="flex-1 px-4 py-10 sm:px-6">
        <div className="mx-auto grid max-w-screen-xl gap-8 lg:grid-cols-[0.95fr_1.05fr]">
          <motion.div initial={{ opacity: 0, x: -18 }} animate={{ opacity: 1, x: 0 }} className="card overflow-hidden bg-gradient-to-br from-primary-600 to-sky-500 text-white">
            <div className="space-y-6">
              <div className="inline-flex items-center gap-2 rounded-full bg-white/15 px-4 py-2 text-sm font-medium text-white/90">
                <Sparkles size={16} /> Beautiful frontend, ready for backend later
              </div>
              <h1 className="text-5xl font-semibold tracking-tight">Sign in and track every construction stage.</h1>
              <p className="max-w-xl text-white/85">Customers, coordinators, and admins each get a smooth, role-based experience with a clean daytime interface.</p>
              <div className="grid gap-4 sm:grid-cols-3">
                {[
                  ['Realtime view', 'Status and photos'],
                  ['Customer portal', 'Request changes'],
                  ['Coordinator panel', 'Update stages'],
                ].map(([title, desc]) => (
                  <div key={title} className="rounded-3xl bg-white/15 p-4 backdrop-blur-xl">
                    <p className="font-semibold">{title}</p>
                    <p className="mt-1 text-sm text-white/80">{desc}</p>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>

          <motion.div initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} className="card">
            <div className="mb-6 flex items-center justify-between">
              <div>
                <p className="text-sm font-semibold uppercase tracking-[0.2em] text-slate-500">Welcome back</p>
                <h2 className="mt-2 text-3xl font-semibold text-slate-900">Log in to continue</h2>
              </div>
              <div className="rounded-2xl bg-primary-50 p-3 text-primary-700"><ShieldCheck size={24} /></div>
            </div>

            <div className="mb-6 grid grid-cols-3 gap-2 rounded-2xl bg-slate-50 p-2">
              {(['customer', 'coordinator', 'admin'] as const).map((item) => (
                <button key={item} type="button" onClick={() => { setRole(item); setEmail(demoCredentials[item].email); setPassword(demoCredentials[item].password); }} className={`rounded-xl px-3 py-2 text-sm font-semibold transition ${role === item ? 'bg-white text-primary-700 shadow-sm' : 'text-slate-500 hover:text-slate-700'}`}>
                  {item}
                </button>
              ))}
            </div>

            <form onSubmit={handleLogin} className="space-y-4">
              <div>
                <label className="mb-2 block text-sm font-medium text-slate-700">Email</label>
                <div className="relative">
                  <Mail className="absolute left-4 top-3.5 text-slate-400" size={18} />
                  <input value={email} onChange={(e) => setEmail(e.target.value)} type="email" className="input-field pl-11" placeholder="you@example.com" required />
                </div>
              </div>
              <div>
                <label className="mb-2 block text-sm font-medium text-slate-700">Password</label>
                <div className="relative">
                  <Lock className="absolute left-4 top-3.5 text-slate-400" size={18} />
                  <input value={password} onChange={(e) => setPassword(e.target.value)} type={showPassword ? 'text' : 'password'} className="input-field pl-11 pr-11" placeholder="••••••••" required />
                  <button type="button" onClick={() => setShowPassword((v) => !v)} className="absolute right-4 top-3.5 text-slate-400 hover:text-slate-600">
                    {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                  </button>
                </div>
              </div>

              <button type="submit" className="btn-primary w-full" disabled={isLoading}>
                {isLoading ? 'Signing in...' : 'Sign In'} <ArrowRight size={18} />
              </button>
            </form>

            <button type="button" onClick={fillDemoCredentials} className="mt-4 w-full rounded-2xl border border-dashed border-primary-200 bg-primary-50 px-4 py-3 text-sm font-semibold text-primary-700 transition hover:bg-primary-100">
              Use demo credentials
            </button>

            <div className="mt-6 text-center text-sm text-slate-500">
              New here? <Link to="/signup" className="font-semibold text-primary-700">Create account</Link>
            </div>
          </motion.div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
