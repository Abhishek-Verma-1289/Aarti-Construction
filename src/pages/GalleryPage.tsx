import { useMemo, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Camera, Sparkles } from 'lucide-react';
import { Navbar, Sidebar, PhotoGalleryCard } from '../components';
import { mockPhotos } from '../data/mockData';

export default function GalleryPage() {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [selectedStage, setSelectedStage] = useState<string>('all');
  const [selectedPhotoId, setSelectedPhotoId] = useState<string | null>(null);

  const stages = ['all', ...Array.from(new Set(mockPhotos.map((photo) => photo.stage)))];
  const items = useMemo(() => mockPhotos.filter((photo) => selectedStage === 'all' || photo.stage === selectedStage), [selectedStage]);
  const selectedPhoto = mockPhotos.find((photo) => photo.id === selectedPhotoId) ?? null;

  return (
    <div className="page-shell min-h-screen">
      <Navbar toggleSidebar={() => setSidebarOpen((v) => !v)} isSidebarOpen={sidebarOpen} currentPage="Gallery" />
      <Sidebar isOpen={sidebarOpen} onClose={() => setSidebarOpen(false)} userRole="customer" />

      <main className="lg:pl-72">
        <div className="mx-auto max-w-screen-2xl px-4 py-8 sm:px-6">
          <motion.div initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} className="card mb-6 bg-gradient-to-r from-white to-sky-50">
            <div className="flex items-center justify-between gap-4">
              <div>
                <p className="text-sm font-semibold uppercase tracking-[0.2em] text-slate-500">Photo gallery</p>
                <h1 className="mt-2 text-4xl font-semibold text-slate-900">Construction progress pictures</h1>
                <p className="mt-2 max-w-2xl text-slate-600">The UI now shows polished demo visuals wherever a blank space would otherwise appear.</p>
              </div>
              <Camera className="hidden text-primary-600 md:block" size={34} />
            </div>
          </motion.div>

          <div className="mb-6 flex flex-wrap gap-2">
            {stages.map((stage) => (
              <button key={stage} type="button" onClick={() => setSelectedStage(stage)} className={`rounded-full px-4 py-2 text-sm font-medium transition ${selectedStage === stage ? 'bg-primary-600 text-white' : 'bg-slate-100 text-slate-600 hover:bg-slate-200'}`}>
                {stage === 'all' ? 'All Photos' : stage.replace(/-/g, ' ')}
              </button>
            ))}
          </div>

          <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
            {items.map((photo) => (
              <motion.div key={photo.id} whileHover={{ y: -4 }} onClick={() => setSelectedPhotoId(photo.id)} className="cursor-pointer">
                <PhotoGalleryCard photo={photo} />
              </motion.div>
            ))}
          </div>
        </div>
      </main>

      <AnimatePresence>
        {selectedPhoto && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="fixed inset-0 z-[60] flex items-center justify-center bg-slate-950/40 p-4 backdrop-blur-sm" onClick={() => setSelectedPhotoId(null)}>
            <motion.div initial={{ scale: 0.96, y: 16 }} animate={{ scale: 1, y: 0 }} exit={{ scale: 0.96, y: 16 }} className="w-full max-w-3xl" onClick={(e) => e.stopPropagation()}>
              <PhotoGalleryCard photo={selectedPhoto} onClose={() => setSelectedPhotoId(null)} />
              <div className="mt-3 rounded-3xl bg-white p-4 text-sm text-slate-600 shadow-xl ring-1 ring-slate-200">
                <Sparkles size={16} className="mr-2 inline text-primary-600" />This is a demo image for a polished frontend presentation.
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
