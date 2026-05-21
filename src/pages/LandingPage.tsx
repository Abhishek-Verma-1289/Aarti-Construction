import { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Building2, Construction, Eye, ImagePlus, LayoutGrid, Sparkles, Users2 } from 'lucide-react';
import { Link } from 'react-router-dom';
import Footer from '../components/Footer';
import ProgressBar from '../components/ProgressBar';
import FloatingImageModal from '../components/FloatingImageModal';
import { mockPhotos, mockProjects } from '../data/mockData';
import heroImage from '../assets/demo/hero.jpg';
import bareboneImage from '../assets/demo/barebone.jpg';
import semiFinishedImage from '../assets/demo/semi-finished.jpg';
import finishedImage from '../assets/demo/finished.jpg';
import apartmentImage from '../assets/demo/apartment.jpg';
import villaImage from '../assets/demo/villa.jpg';
import villamentImage from '../assets/demo/villament.jpg';

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0 },
};

type Preview = { title: string; image: string; caption?: string } | null;

export default function LandingPage() {
  const [preview, setPreview] = useState<Preview>(null);

  const features = [
    { icon: Construction, title: 'Barebone homes', desc: 'Structure, walls, and plastering for customer-led interiors.', image: bareboneImage },
    { icon: Sparkles, title: 'Semi-finished delivery', desc: 'Painting, electrical, and core finishing with flexibility.', image: semiFinishedImage },
    { icon: Building2, title: 'Fully finished homes', desc: 'Move-in ready premium builds with complete finishing.', image: finishedImage },
    { icon: LayoutGrid, title: 'Apartment tracking', desc: 'Track every flat inside an apartment or villament.', image: apartmentImage },
    { icon: ImagePlus, title: 'Photo progress updates', desc: 'Site teams upload visual updates directly to the portal.', image: mockPhotos[1].url },
    { icon: Users2, title: 'Coordinator collaboration', desc: 'Customer, coordinator, and admin roles with smooth updates.', image: villamentImage },
  ];

  const propertyTypes = [
    { title: 'Barebone', desc: 'Build only the shell and hand over the rest.', image: bareboneImage, color: 'from-sky-50 to-blue-100' },
    { title: 'Semi-Finished', desc: 'Essential finishing done, interior by customer.', image: semiFinishedImage, color: 'from-emerald-50 to-green-100' },
    { title: 'Fully-Finished', desc: 'Complete delivery with premium final touches.', image: finishedImage, color: 'from-amber-50 to-orange-100' },
    { title: 'Apartment', desc: 'Individual flats inside larger complexes.', image: apartmentImage, color: 'from-violet-50 to-fuchsia-100' },
    { title: 'Villa', desc: 'Standalone premium houses with custom upgrades.', image: villaImage, color: 'from-cyan-50 to-sky-100' },
    { title: 'Villament', desc: 'Hybrid model between apartment and villa.', image: villamentImage, color: 'from-rose-50 to-pink-100' },
  ];

  return (
    <div className="page-shell min-h-screen">
      <nav className="sticky top-0 z-40 border-b border-white/70 bg-white/85 backdrop-blur-xl">
        <div className="mx-auto flex max-w-screen-2xl items-center justify-between px-4 py-4 sm:px-6">
          <Link to="/" className="flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-gradient-to-br from-primary-600 to-sky-500 text-white shadow-lg shadow-primary-600/20">A</div>
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.22em] text-slate-500">Aarti Construction</p>
              <h1 className="text-base font-semibold text-slate-900">Project Tracker</h1>
            </div>
          </Link>
          <div className="flex items-center gap-3">
            <Link to="/login" className="hidden rounded-2xl px-4 py-2 text-sm font-semibold text-slate-600 transition hover:bg-slate-50 sm:inline-flex">Login</Link>
            <Link to="/signup" className="btn-primary px-5 py-2.5 text-sm">Get Started</Link>
          </div>
        </div>
      </nav>

      <main>
        <section className="mx-auto max-w-screen-2xl px-4 pb-10 pt-16 sm:px-6 lg:pt-20">
          <div className="grid items-center gap-10 lg:grid-cols-[1.05fr_0.95fr]">
            <motion.div initial="hidden" animate="visible" variants={fadeUp} transition={{ duration: 0.6 }} className="space-y-7">
              <div className="inline-flex items-center gap-2 rounded-full bg-white/90 px-4 py-2 text-sm font-medium text-primary-700 shadow-sm ring-1 ring-primary-100">
                <Sparkles size={16} /> Bright construction dashboard for every stage
              </div>

              <div className="space-y-5">
                <h2 className="text-5xl font-semibold tracking-tight text-slate-900 md:text-6xl">
                  Smart home delivery,
                  <span className="block bg-gradient-to-r from-primary-600 to-emerald-500 bg-clip-text text-transparent">with real-time project clarity.</span>
                </h2>
                <p className="max-w-2xl text-lg leading-8 text-slate-600">
                  Track barebone, semi-finished, and fully finished projects across houses, villas, villaments, and apartments. Customers get photos, updates, and delivery estimates without calling the site office every time.
                </p>
              </div>

              <div className="flex flex-col gap-3 sm:flex-row">
                <Link to="/dashboard" className="btn-primary">
                  Open Dashboard <ArrowRight size={18} />
                </Link>
                <Link to="/gallery" className="btn-secondary">
                  View Demo Photos
                </Link>
              </div>

              <div className="grid gap-4 sm:grid-cols-3">
                {mockProjects.slice(0, 3).map((project) => (
                  <motion.button
                    key={project.id}
                    type="button"
                    whileHover={{ y: -4, scale: 1.01 }}
                    onClick={() => setPreview({ title: project.projectName, image: project.coverImage ?? heroImage, caption: project.description })}
                    className="glass-card overflow-hidden text-left transition"
                  >
                    <img src={project.coverImage ?? heroImage} alt={project.projectName} className="h-32 w-full object-cover" />
                    <div className="p-4">
                      <p className="text-xs font-semibold uppercase tracking-[0.18em] text-slate-500">{project.property.type.replace(/-/g, ' ')}</p>
                      <p className="mt-2 text-lg font-semibold text-slate-900">{project.projectName}</p>
                      <p className="mt-2 text-sm text-slate-500">{project.completionPercentage}% complete</p>
                      <div className="mt-3">
                        <ProgressBar percentage={project.completionPercentage} showLabel={false} />
                      </div>
                    </div>
                  </motion.button>
                ))}
              </div>
            </motion.div>

            <motion.div initial={{ opacity: 0, scale: 0.96, y: 20 }} animate={{ opacity: 1, scale: 1, y: 0 }} transition={{ duration: 0.7 }} className="relative">
              <div className="absolute -right-6 -top-6 h-32 w-32 rounded-full bg-emerald-200/60 blur-3xl" />
              <div className="absolute -bottom-10 left-10 h-40 w-40 rounded-full bg-sky-200/60 blur-3xl" />

              <div className="glass-card overflow-hidden p-4">
                <button type="button" onClick={() => setPreview({ title: 'Hero Construction View', image: heroImage, caption: 'Main hero image for the construction platform' })} className="group relative block overflow-hidden rounded-3xl">
                  <img src={heroImage} alt="construction demo" className="h-[28rem] w-full object-cover transition duration-500 group-hover:scale-105" />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950/30 via-transparent to-transparent" />
                  <div className="absolute left-5 top-5 inline-flex items-center gap-2 rounded-full bg-white/90 px-3 py-1.5 text-xs font-semibold text-slate-700 shadow-sm">
                    <Eye size={14} /> Click to preview
                  </div>
                </button>
                <div className="mt-4 grid gap-4 sm:grid-cols-2">
                  <button type="button" onClick={() => setPreview({ title: 'Site progress', image: mockPhotos[1].url, caption: mockPhotos[1].caption })} className="rounded-3xl bg-slate-50 p-4 text-left ring-1 ring-slate-200 transition hover:-translate-y-0.5 hover:shadow-lg">
                    <p className="text-sm font-semibold text-slate-900">Live status</p>
                    <p className="mt-1 text-sm text-slate-500">Electrical stage in progress</p>
                    <div className="mt-3"><ProgressBar percentage={72} label="Overall progress" /></div>
                  </button>
                  <button type="button" onClick={() => setPreview({ title: 'Property mix', image: apartmentImage, caption: 'Apartment, villa, and villament orders tracked together.' })} className="rounded-3xl bg-gradient-to-br from-primary-50 to-white p-4 text-left ring-1 ring-primary-100 transition hover:-translate-y-0.5 hover:shadow-lg">
                    <p className="text-sm font-semibold text-slate-900">Delivery estimate</p>
                    <p className="mt-2 text-3xl font-semibold text-primary-700">28 Feb</p>
                    <p className="mt-1 text-sm text-slate-500">For the selected home handover</p>
                  </button>
                </div>
              </div>
            </motion.div>
          </div>
        </section>

        <section className="mx-auto max-w-screen-2xl px-4 py-12 sm:px-6">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.2 }} variants={fadeUp} className="mb-10 text-center">
            <h3 className="section-heading">Built for every construction stage</h3>
            <p className="section-subtitle mx-auto mt-4 max-w-3xl">Track property type, stage, expected delivery, change requests, and photos inside one elegant system.</p>
          </motion.div>

          <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
            {features.map((feature, index) => {
              const Icon = feature.icon;
              return (
                <motion.button
                  key={feature.title}
                  type="button"
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true, amount: 0.2 }}
                  variants={fadeUp}
                  transition={{ delay: index * 0.05 }}
                  onClick={() => setPreview({ title: feature.title, image: feature.image, caption: feature.desc })}
                  className="card group text-left"
                >
                  <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-primary-50 to-emerald-50 text-primary-700 ring-1 ring-primary-100 transition group-hover:scale-105">
                    <Icon size={22} />
                  </div>
                  <h4 className="text-lg font-semibold text-slate-900">{feature.title}</h4>
                  <p className="mt-2 text-sm leading-6 text-slate-600">{feature.desc}</p>
                  <p className="mt-4 text-xs font-semibold uppercase tracking-[0.2em] text-primary-600">Click to preview</p>
                </motion.button>
              );
            })}
          </div>
        </section>

        <section className="mx-auto max-w-screen-2xl px-4 py-12 sm:px-6">
          <div className="mb-8 flex items-end justify-between gap-4">
            <div>
              <h3 className="section-heading">Property types we build</h3>
              <p className="section-subtitle mt-3 max-w-2xl">Each type has its own demo image so the homepage already feels complete and realistic.</p>
            </div>
          </div>

          <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
            {propertyTypes.map((item) => (
              <motion.button
                key={item.title}
                type="button"
                whileHover={{ y: -5 }}
                onClick={() => setPreview({ title: item.title, image: item.image, caption: item.desc })}
                className={`card overflow-hidden bg-gradient-to-br p-0 text-left ${item.color}`}
              >
                <div className="relative">
                  <img src={item.image} alt={item.title} className="h-52 w-full object-cover" />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950/18 via-transparent to-transparent" />
                </div>
                <div className="p-6">
                  <div className="flex items-center justify-between gap-3">
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-[0.2em] text-slate-500">Property Type</p>
                      <h4 className="mt-2 text-2xl font-semibold text-slate-900">{item.title}</h4>
                    </div>
                    <div className="rounded-2xl bg-white/90 p-3 shadow-sm">
                      <Building2 size={22} className="text-slate-700" />
                    </div>
                  </div>
                  <p className="mt-4 text-sm leading-6 text-slate-600">{item.desc}</p>
                  <p className="mt-4 text-xs font-semibold uppercase tracking-[0.2em] text-primary-600">Tap image to open</p>
                </div>
              </motion.button>
            ))}
          </div>
        </section>

        <section className="mx-auto max-w-screen-2xl px-4 py-12 sm:px-6">
          <div className="grid gap-5 lg:grid-cols-[1fr_1fr]">
            <div className="card">
              <div className="flex items-center justify-between gap-3">
                <div>
                  <h3 className="text-2xl font-semibold text-slate-900">Live demo photo gallery</h3>
                  <p className="mt-2 text-sm text-slate-500">Progress photos are shown as real site images in a bright gallery style.</p>
                </div>
                <ImagePlus className="text-primary-600" />
              </div>
              <div className="mt-5 grid gap-4 sm:grid-cols-2">
                {mockPhotos.slice(0, 4).map((photo) => (
                  <button
                    key={photo.id}
                    type="button"
                    onClick={() => setPreview({ title: photo.caption ?? photo.stage, image: photo.url, caption: `Stage: ${photo.stage}` })}
                    className="group overflow-hidden rounded-2xl text-left"
                  >
                    <img src={photo.url} alt={photo.caption ?? photo.stage} className="h-44 w-full rounded-2xl object-cover transition duration-500 group-hover:scale-105" />
                  </button>
                ))}
              </div>
            </div>
            <div className="card">
              <h3 className="text-2xl font-semibold text-slate-900">Why customers will like it</h3>
              <div className="mt-5 space-y-4">
                {[
                  'They can check progress without calling the office.',
                  'Coordinators can upload site photos instantly.',
                  'Different property completion levels stay tracked separately.',
                  'Change requests can be handled while construction is going on.',
                ].map((point) => (
                  <div key={point} className="rounded-2xl bg-slate-50 p-4 text-sm leading-6 text-slate-700">{point}</div>
                ))}
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />

      <FloatingImageModal
        open={Boolean(preview)}
        title={preview?.title ?? ''}
        image={preview?.image ?? ''}
        caption={preview?.caption}
        onClose={() => setPreview(null)}
      />
    </div>
  );
}
