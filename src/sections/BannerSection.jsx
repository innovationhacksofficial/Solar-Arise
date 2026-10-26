/**
 * HomeBanner section – displays banners from the API (image or YouTube video)
 * Placed at the top of the homepage, after Hero.
 * Only renders if there are active banners.
 */
import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ChevronLeft, ChevronRight } from 'lucide-react';

const API = 'http://localhost:4000/api';

function getYouTubeId(url = '') {
  if (!url) return null;
  const m = url.match(/(?:youtu\.be\/|youtube\.com\/(?:watch\?.*v=|embed\/|shorts\/|v\/))([a-zA-Z0-9_-]{11})/);
  if (m && m[1]) return m[1];
  const simple = url.match(/[?&]v=([a-zA-Z0-9_-]{11})/);
  return simple ? simple[1] : null;
}

function getYouTubeThumbnail(url) {
  const id = getYouTubeId(url);
  return id ? `https://img.youtube.com/vi/${id}/hqdefault.jpg` : null;
}

function isYouTube(url = '') {
  return !!getYouTubeId(url) || url.includes('youtube.com') || url.includes('youtu.be');
}

function isDirectVideo(url = '') {
  return /\.(mp4|webm|ogg|mov)(\?.*)?$/i.test(url);
}

/* ── YouTube overlay card ──────────────────────────────────────────────────── */
function YouTubeBannerCard({ banner }) {
  const [open, setOpen] = useState(false);
  const id = getYouTubeId(banner.url);
  const thumb = getYouTubeThumbnail(banner.url);

  return (
    <>
      <div className="relative w-full h-full cursor-pointer group" onClick={() => setOpen(true)}>
        {thumb && (
          <img src={thumb} alt={banner.title || 'YouTube video'} className="w-full h-full object-cover" />
        )}
        {/* Dark overlay */}
        <div className="absolute inset-0 bg-black/40 group-hover:bg-black/50 transition-colors" />
        {/* Play button */}
        <div className="absolute inset-0 flex flex-col items-center justify-center gap-3">
          <motion.div
            whileHover={{ scale: 1.12 }}
            whileTap={{ scale: 0.95 }}
            className="w-20 h-20 rounded-full bg-red-600 flex items-center justify-center shadow-2xl border-4 border-white/30"
          >
            <div className="w-0 h-0 border-t-[14px] border-b-[14px] border-l-[24px] border-t-transparent border-b-transparent border-l-white ml-2" />
          </motion.div>
          {banner.title && (
            <p className="text-white font-semibold text-lg text-center max-w-md px-4 drop-shadow-lg">{banner.title}</p>
          )}
          <span className="text-white/80 text-xs px-3 py-1 rounded-full bg-black/40 backdrop-blur-sm">Click to play video</span>
        </div>
      </div>

      {/* YouTube embed modal */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[999] flex items-center justify-center p-4 bg-black/90 backdrop-blur-sm"
            onClick={() => setOpen(false)}
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="relative w-full max-w-4xl aspect-video bg-black rounded-2xl overflow-hidden shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            >
              <iframe
                src={`https://www.youtube.com/embed/${id}?autoplay=1&rel=0`}
                title={banner.title || 'Video'}
                className="w-full h-full"
                allow="autoplay; encrypted-media; picture-in-picture"
                allowFullScreen
              />
              <button
                onClick={() => setOpen(false)}
                className="absolute top-4 right-4 z-10 flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-black/70 text-white/90 hover:text-white hover:bg-black text-sm font-medium transition-colors"
              >
                <X size={18} /> Close
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

/* ── Direct Video banner card (.mp4, etc.) ────────────────────────────────── */
function DirectVideoBannerCard({ banner }) {
  const [open, setOpen] = useState(false);

  return (
    <>
      <div className="relative w-full h-full cursor-pointer group" onClick={() => setOpen(true)}>
        <video
          src={banner.url}
          className="w-full h-full object-cover"
          muted
          playsInline
          loop
          autoPlay
        />
        <div className="absolute inset-0 bg-black/40 group-hover:bg-black/50 transition-colors" />
        <div className="absolute inset-0 flex flex-col items-center justify-center gap-3">
          <motion.div
            whileHover={{ scale: 1.12 }}
            whileTap={{ scale: 0.95 }}
            className="w-20 h-20 rounded-full bg-emerald-600 flex items-center justify-center shadow-2xl border-4 border-white/30"
          >
            <div className="w-0 h-0 border-t-[14px] border-b-[14px] border-l-[24px] border-t-transparent border-b-transparent border-l-white ml-2" />
          </motion.div>
          {banner.title && (
            <p className="text-white font-semibold text-lg text-center max-w-md px-4 drop-shadow-lg">{banner.title}</p>
          )}
          <span className="text-white/80 text-xs px-3 py-1 rounded-full bg-black/40 backdrop-blur-sm">Click to play with sound</span>
        </div>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[999] flex items-center justify-center p-4 bg-black/90 backdrop-blur-sm"
            onClick={() => setOpen(false)}
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="relative w-full max-w-4xl aspect-video bg-black rounded-2xl overflow-hidden shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            >
              <video src={banner.url} controls autoPlay className="w-full h-full" />
              <button
                onClick={() => setOpen(false)}
                className="absolute top-4 right-4 z-10 flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-black/70 text-white/90 hover:text-white hover:bg-black text-sm font-medium transition-colors"
              >
                <X size={18} /> Close
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

/* ── Image banner card ─────────────────────────────────────────────────────── */
function ImageBannerCard({ banner }) {
  return (
    <div className="relative w-full h-full">
      <img src={banner.url} alt={banner.title || 'banner'} className="w-full h-full object-cover" />
      {banner.title && (
        <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/70 to-transparent px-6 py-4">
          <p className="text-white font-semibold text-lg drop-shadow">{banner.title}</p>
        </div>
      )}
    </div>
  );
}

/* ── Main BannerSection ────────────────────────────────────────────────────── */
export default function BannerSection() {
  const [banners, setBanners] = useState([]);
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    fetch(`${API}/banners`)
      .then((r) => r.json())
      .then((data) => { if (Array.isArray(data)) setBanners(data); })
      .catch(() => {}); // silent fail – section simply doesn't render
  }, []);

  // Auto-advance carousel
  useEffect(() => {
    if (banners.length <= 1) return;
    const t = setInterval(() => setCurrent((c) => (c + 1) % banners.length), 6000);
    return () => clearInterval(t);
  }, [banners.length]);

  if (banners.length === 0) return null;

  const banner = banners[current];

  return (
    <section className="relative w-full bg-gray-900 overflow-hidden" style={{ height: 'min(520px, 56vw)' }}>
      <AnimatePresence mode="wait">
        <motion.div
          key={banner._id || current}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.6 }}
          className="absolute inset-0"
        >
          {isYouTube(banner.url) ? (
            <YouTubeBannerCard banner={banner} />
          ) : isDirectVideo(banner.url) ? (
            <DirectVideoBannerCard banner={banner} />
          ) : (
            <ImageBannerCard banner={banner} />
          )}
        </motion.div>
      </AnimatePresence>

      {/* Navigation arrows (only when multiple banners) */}
      {banners.length > 1 && (
        <>
          <button
            onClick={() => setCurrent((c) => (c - 1 + banners.length) % banners.length)}
            className="absolute left-3 top-1/2 -translate-y-1/2 z-10 flex h-10 w-10 items-center justify-center rounded-full bg-black/50 text-white hover:bg-black/70 transition-colors"
            aria-label="Previous banner"
          >
            <ChevronLeft size={22} />
          </button>
          <button
            onClick={() => setCurrent((c) => (c + 1) % banners.length)}
            className="absolute right-3 top-1/2 -translate-y-1/2 z-10 flex h-10 w-10 items-center justify-center rounded-full bg-black/50 text-white hover:bg-black/70 transition-colors"
            aria-label="Next banner"
          >
            <ChevronRight size={22} />
          </button>

          {/* Dots */}
          <div className="absolute bottom-3 left-1/2 -translate-x-1/2 flex gap-2 z-10">
            {banners.map((_, i) => (
              <button
                key={i}
                onClick={() => setCurrent(i)}
                className={`h-2 rounded-full transition-all duration-300 ${i === current ? 'w-6 bg-white' : 'w-2 bg-white/50'}`}
                aria-label={`Go to banner ${i + 1}`}
              />
            ))}
          </div>
        </>
      )}
    </section>
  );
}
