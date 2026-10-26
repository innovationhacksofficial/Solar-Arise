/**
 * Admin Panel – Solar Arise
 * Password-protected page at /admin
 * Features: View leads, manage banners (image URL or YouTube URL)
 */
import { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Lock, LogOut, Users, Image, Trash2, Plus, Edit3, Save,
  X, CheckCircle2, AlertCircle, Eye, EyeOff, PlayCircle,
  ToggleLeft, ToggleRight, ExternalLink, RefreshCw, Phone, Mail,
  MapPin, Calendar, ChevronDown, ChevronUp,
} from 'lucide-react';

const API = 'http://localhost:4000/api';

// ── helpers ──────────────────────────────────────────────────────────────────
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

function token() { return localStorage.getItem('sa_admin_token') || ''; }

async function api(method, path, body) {
  const opts = {
    method,
    headers: { 'Content-Type': 'application/json', 'x-admin-token': token() },
  };
  if (body) opts.body = JSON.stringify(body);
  const res = await fetch(`${API}${path}`, opts);
  return res.json();
}

// ── Status badge ─────────────────────────────────────────────────────────────
function StatusBadge({ status, onChange }) {
  const colors = {
    new: 'bg-blue-100 text-blue-800',
    contacted: 'bg-yellow-100 text-yellow-800',
    converted: 'bg-green-100 text-green-800',
    closed: 'bg-gray-100 text-gray-600',
  };
  return (
    <select
      value={status}
      onChange={(e) => onChange(e.target.value)}
      className={`text-xs font-semibold px-2.5 py-1 rounded-full border-0 cursor-pointer focus:outline-none focus:ring-2 focus:ring-offset-1 focus:ring-forest-500 ${colors[status] || colors.new}`}
    >
      {['new', 'contacted', 'converted', 'closed'].map((s) => (
        <option key={s} value={s}>{s.charAt(0).toUpperCase() + s.slice(1)}</option>
      ))}
    </select>
  );
}

// ── Lead row ─────────────────────────────────────────────────────────────────
function LeadRow({ lead, onDelete, onStatusChange }) {
  const [open, setOpen] = useState(false);
  const date = new Date(lead.createdAt).toLocaleString('en-IN', { dateStyle: 'medium', timeStyle: 'short' });

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: -8 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, height: 0 }}
      className="bg-white rounded-2xl border border-gray-200 overflow-hidden shadow-sm hover:shadow-md transition-shadow"
    >
      {/* Header row */}
      <div className="flex items-center gap-4 p-4 cursor-pointer" onClick={() => setOpen((o) => !o)}>
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-3 flex-wrap">
            <p className="font-semibold text-gray-900 text-sm truncate">{lead.fullName}</p>
            <StatusBadge status={lead.status || 'new'} onChange={(s) => onStatusChange(lead._id, s)} />
          </div>
          <div className="flex items-center gap-4 mt-1 text-xs text-gray-500 flex-wrap">
            <span className="flex items-center gap-1"><Phone size={10} /> {lead.mobile}</span>
            {lead.email && <span className="flex items-center gap-1"><Mail size={10} /> {lead.email}</span>}
            {lead.location && <span className="flex items-center gap-1"><MapPin size={10} /> {lead.location}</span>}
            <span className="flex items-center gap-1"><Calendar size={10} /> {date}</span>
          </div>
        </div>
        <div className="flex items-center gap-2 flex-shrink-0">
          <span className="hidden sm:block text-xs bg-forest-50 text-forest-700 px-2.5 py-1 rounded-full font-medium">{lead.serviceRequired || '—'}</span>
          <button
            onClick={(e) => { e.stopPropagation(); onDelete(lead._id); }}
            className="p-2 rounded-lg text-gray-400 hover:text-red-600 hover:bg-red-50 transition-colors"
            title="Delete lead"
          >
            <Trash2 size={15} />
          </button>
          {open ? <ChevronUp size={16} className="text-gray-400" /> : <ChevronDown size={16} className="text-gray-400" />}
        </div>
      </div>

      {/* Expanded detail */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="border-t border-gray-100 px-4 pb-4 pt-3 grid sm:grid-cols-2 gap-3 text-sm text-gray-700 bg-gray-50"
          >
            {[
              ['Customer Category', lead.customerCategory],
              ['Service Required', lead.serviceRequired],
              ['Monthly Bill', lead.monthlyBill],
              ['Location', lead.location],
            ].map(([k, v]) => v ? (
              <div key={k}>
                <p className="text-xs font-semibold text-gray-400 uppercase tracking-wide">{k}</p>
                <p className="font-medium">{v}</p>
              </div>
            ) : null)}
            {lead.message && (
              <div className="sm:col-span-2">
                <p className="text-xs font-semibold text-gray-400 uppercase tracking-wide">Message</p>
                <p className="text-gray-700 leading-relaxed">{lead.message}</p>
              </div>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}

// ── Banner card ───────────────────────────────────────────────────────────────
function BannerCard({ banner, onDelete, onToggle, onEdit }) {
  const isYT = isYouTube(banner.url);
  const isVid = isDirectVideo(banner.url);
  const thumb = isYT ? getYouTubeThumbnail(banner.url) : banner.url;

  return (
    <motion.div
      layout
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.9 }}
      className={`bg-white rounded-2xl border overflow-hidden shadow-sm hover:shadow-md transition-shadow ${banner.active ? 'border-green-200' : 'border-gray-200 opacity-70'}`}
    >
      {/* Thumbnail */}
      <div className="relative aspect-video bg-gray-100 overflow-hidden">
        {isVid ? (
          <video src={banner.url} className="w-full h-full object-cover" muted playsInline />
        ) : thumb ? (
          <img src={thumb} alt={banner.title || 'banner'} className="w-full h-full object-cover" />
        ) : (
          <div className="flex items-center justify-center h-full text-gray-400">
            <Image size={40} />
          </div>
        )}
        {(isYT || isVid) && (
          <div className="absolute inset-0 flex items-center justify-center bg-black/30">
            <div className={`w-14 h-14 rounded-full ${isYT ? 'bg-red-600' : 'bg-emerald-600'} flex items-center justify-center shadow-lg`}>
              <div className="w-0 h-0 border-t-[10px] border-b-[10px] border-l-[18px] border-t-transparent border-b-transparent border-l-white ml-1" />
            </div>
          </div>
        )}
        {/* Type badge */}
        <span className={`absolute top-2 left-2 text-[10px] font-bold px-2 py-0.5 rounded-full text-white ${isYT ? 'bg-red-600' : isVid ? 'bg-emerald-600' : 'bg-blue-600'}`}>
          {isYT ? '▶ YouTube' : isVid ? '🎥 Video' : '🖼 Image'}
        </span>
      </div>

      {/* Info */}
      <div className="p-3 space-y-2">
        <p className="font-semibold text-gray-900 text-sm truncate">{banner.title || '(no title)'}</p>
        <p className="text-xs text-gray-500 truncate">{banner.url}</p>
        <div className="flex items-center gap-2">
          <button onClick={() => onToggle(banner)} className="flex items-center gap-1 text-xs font-medium text-gray-600 hover:text-forest-700 transition-colors">
            {banner.active ? <ToggleRight size={18} className="text-green-500" /> : <ToggleLeft size={18} />}
            {banner.active ? 'Active' : 'Inactive'}
          </button>
          <div className="flex-1" />
          <a href={banner.url} target="_blank" rel="noopener noreferrer" className="p-1.5 rounded-lg text-gray-400 hover:text-blue-600 hover:bg-blue-50 transition-colors"><ExternalLink size={14} /></a>
          <button onClick={() => onEdit(banner)} className="p-1.5 rounded-lg text-gray-400 hover:text-forest-700 hover:bg-forest-50 transition-colors"><Edit3 size={14} /></button>
          <button onClick={() => onDelete(banner._id)} className="p-1.5 rounded-lg text-gray-400 hover:text-red-600 hover:bg-red-50 transition-colors"><Trash2 size={14} /></button>
        </div>
      </div>
    </motion.div>
  );
}

// ── Banner form modal ─────────────────────────────────────────────────────────
function BannerModal({ banner, onSave, onClose }) {
  const [form, setForm] = useState({
    type: banner?.type || 'image',
    url: banner?.url || '',
    title: banner?.title || '',
    active: banner?.active ?? true,
    order: banner?.order ?? 0,
  });
  const [loading, setLoading] = useState(false);

  const isYT = isYouTube(form.url);
  const isVid = isDirectVideo(form.url);

  const save = async () => {
    if (!form.url) return;
    setLoading(true);
    const detectedType = isYT ? 'youtube' : isVid ? 'video' : 'image';
    await onSave({ ...form, type: detectedType });
    setLoading(false);
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm"
      onClick={(e) => e.target === e.currentTarget && onClose()}
    >
      <motion.div
        initial={{ scale: 0.9, y: 20 }}
        animate={{ scale: 1, y: 0 }}
        exit={{ scale: 0.9, y: 20 }}
        className="bg-white rounded-3xl shadow-2xl w-full max-w-lg overflow-hidden"
      >
        <div className="flex items-center justify-between px-6 py-5 border-b border-gray-100">
          <h3 className="font-bold text-gray-900 text-lg">{banner ? 'Edit Banner' : 'Add Banner'}</h3>
          <button onClick={onClose} className="p-2 rounded-xl text-gray-400 hover:text-gray-700 hover:bg-gray-100"><X size={18} /></button>
        </div>

        <div className="p-6 space-y-4">
          {/* URL input */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1.5">Image URL or Video / YouTube URL <span className="text-red-500">*</span></label>
            <input
              type="url"
              placeholder="https://... or https://youtube.com/watch?v=..."
              value={form.url}
              onChange={(e) => setForm((f) => ({ ...f, url: e.target.value }))}
              className="w-full px-4 py-3 rounded-xl border border-gray-300 text-sm focus:outline-none focus:ring-2 focus:ring-forest-500 focus:border-forest-500"
            />
            {form.url && (
              <p className="mt-1 text-xs font-medium text-gray-500 flex items-center gap-1">
                {isYT ? (
                  <><PlayCircle size={12} className="text-red-500" /> YouTube video detected</>
                ) : isVid ? (
                  <><PlayCircle size={12} className="text-emerald-500" /> Video file detected</>
                ) : (
                  <><Image size={12} className="text-blue-500" /> Image URL detected</>
                )}
              </p>
            )}
          </div>

          {/* Title */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1.5">Title (optional)</label>
            <input
              type="text"
              placeholder="Banner title or caption"
              value={form.title}
              onChange={(e) => setForm((f) => ({ ...f, title: e.target.value }))}
              className="w-full px-4 py-3 rounded-xl border border-gray-300 text-sm focus:outline-none focus:ring-2 focus:ring-forest-500 focus:border-forest-500"
            />
          </div>

          {/* Order */}
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1.5">Display Order</label>
              <input
                type="number"
                min={0}
                value={form.order}
                onChange={(e) => setForm((f) => ({ ...f, order: Number(e.target.value) }))}
                className="w-full px-4 py-3 rounded-xl border border-gray-300 text-sm focus:outline-none focus:ring-2 focus:ring-forest-500"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1.5">Status</label>
              <button
                onClick={() => setForm((f) => ({ ...f, active: !f.active }))}
                className={`w-full flex items-center justify-center gap-2 px-4 py-3 rounded-xl border text-sm font-medium transition-colors ${form.active ? 'bg-green-50 border-green-300 text-green-700' : 'bg-gray-50 border-gray-300 text-gray-600'}`}
              >
                {form.active ? <ToggleRight size={18} /> : <ToggleLeft size={18} />}
                {form.active ? 'Active' : 'Inactive'}
              </button>
            </div>
          </div>

          {/* Preview */}
          {thumb && (
            <div className="relative rounded-xl overflow-hidden aspect-video bg-gray-100">
              <img src={thumb} alt="preview" className="w-full h-full object-cover" />
              {isYT && (
                <div className="absolute inset-0 flex items-center justify-center bg-black/30">
                  <div className="w-14 h-14 rounded-full bg-red-600 flex items-center justify-center">
                    <div className="w-0 h-0 border-t-[10px] border-b-[10px] border-l-[18px] border-t-transparent border-b-transparent border-l-white ml-1" />
                  </div>
                </div>
              )}
            </div>
          )}
        </div>

        <div className="flex gap-3 px-6 pb-6">
          <button onClick={onClose} className="flex-1 px-5 py-3 rounded-xl border border-gray-300 text-sm font-semibold text-gray-700 hover:bg-gray-50 transition-colors">Cancel</button>
          <button
            onClick={save}
            disabled={!form.url || loading}
            className="flex-1 flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-forest-900 text-white text-sm font-semibold hover:bg-forest-800 transition-colors disabled:opacity-50"
          >
            {loading ? <RefreshCw size={15} className="animate-spin" /> : <Save size={15} />}
            {banner ? 'Save Changes' : 'Add Banner'}
          </button>
        </div>
      </motion.div>
    </motion.div>
  );
}

// ── Login screen ──────────────────────────────────────────────────────────────
function LoginScreen({ onLogin }) {
  const [password, setPassword] = useState('');
  const [show, setShow] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const submit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    try {
      const res = await fetch(`${API}/admin/login`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ password }),
      });
      const data = await res.json();
      if (data.token) {
        localStorage.setItem('sa_admin_token', data.token);
        onLogin(data.token);
      } else {
        setError(data.error || 'Login failed.');
      }
    } catch {
      setError('Cannot reach the server. Make sure the API server is running on port 4000.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-forest-950 via-forest-900 to-forest-800 p-4">
      <motion.div
        initial={{ opacity: 0, scale: 0.95, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        className="w-full max-w-sm bg-white rounded-3xl shadow-2xl overflow-hidden"
      >
        {/* Header */}
        <div className="bg-forest-900 px-8 py-8 text-center">
          <div className="inline-flex h-16 w-16 items-center justify-center rounded-full bg-solar-400/20 border border-solar-400/40 mb-4">
            <Lock size={28} className="text-solar-400" />
          </div>
          <h1 className="text-white font-bold text-xl tracking-tight">Solar Arise Admin</h1>
          <p className="text-white/60 text-sm mt-1">Secure Admin Panel</p>
        </div>

        {/* Form */}
        <form onSubmit={submit} className="px-8 py-8 space-y-5">
          {error && (
            <div className="flex items-center gap-2 p-3 rounded-xl bg-red-50 border border-red-200 text-red-700 text-sm">
              <AlertCircle size={16} />
              {error}
            </div>
          )}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Admin Password</label>
            <div className="relative">
              <input
                type={show ? 'text' : 'password'}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Enter admin password"
                required
                autoFocus
                className="w-full px-4 py-3 pr-11 rounded-xl border border-gray-300 text-sm focus:outline-none focus:ring-2 focus:ring-forest-500 focus:border-forest-500"
              />
              <button
                type="button"
                onClick={() => setShow((s) => !s)}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
              >
                {show ? <EyeOff size={16} /> : <Eye size={16} />}
              </button>
            </div>
          </div>
          <button
            type="submit"
            disabled={loading || !password}
            className="w-full flex items-center justify-center gap-2 px-5 py-3.5 rounded-xl bg-forest-900 text-white font-semibold hover:bg-forest-800 transition-colors disabled:opacity-50"
          >
            {loading ? <RefreshCw size={16} className="animate-spin" /> : <Lock size={16} />}
            {loading ? 'Signing in…' : 'Sign In'}
          </button>
        </form>
      </motion.div>
    </div>
  );
}

// ── Main Admin Panel ──────────────────────────────────────────────────────────
export default function AdminPanel() {
  const [authed, setAuthed] = useState(!!localStorage.getItem('sa_admin_token'));
  const [tab, setTab] = useState('leads');
  const [leads, setLeads] = useState([]);
  const [banners, setBanners] = useState([]);
  const [loading, setLoading] = useState(false);
  const [toast, setToast] = useState(null);
  const [bannerModal, setBannerModal] = useState(null); // null | { banner? }
  const [search, setSearch] = useState('');

  const showToast = (msg, ok = true) => {
    setToast({ msg, ok });
    setTimeout(() => setToast(null), 3500);
  };

  const loadLeads = useCallback(async () => {
    setLoading(true);
    const data = await api('GET', '/admin/leads');
    if (Array.isArray(data)) setLeads(data);
    setLoading(false);
  }, []);

  const loadBanners = useCallback(async () => {
    setLoading(true);
    const data = await api('GET', '/admin/banners');
    if (Array.isArray(data)) setBanners(data);
    setLoading(false);
  }, []);

  useEffect(() => {
    if (!authed) return;
    if (tab === 'leads') loadLeads();
    if (tab === 'banners') loadBanners();
  }, [authed, tab, loadLeads, loadBanners]);

  const logout = async () => {
    await api('POST', '/admin/logout');
    localStorage.removeItem('sa_admin_token');
    setAuthed(false);
  };

  const deleteLead = async (id) => {
    if (!confirm('Delete this lead?')) return;
    await api('DELETE', `/admin/leads/${id}`);
    setLeads((ls) => ls.filter((l) => l._id !== id));
    showToast('Lead deleted.');
  };

  const updateLeadStatus = async (id, status) => {
    await api('PATCH', `/admin/leads/${id}`, { status });
    setLeads((ls) => ls.map((l) => l._id === id ? { ...l, status } : l));
  };

  const saveBanner = async (form) => {
    if (bannerModal?.banner?._id) {
      await api('PUT', `/admin/banners/${bannerModal.banner._id}`, form);
      showToast('Banner updated.');
    } else {
      await api('POST', '/admin/banners', form);
      showToast('Banner added.');
    }
    setBannerModal(null);
    loadBanners();
  };

  const deleteBanner = async (id) => {
    if (!confirm('Delete this banner?')) return;
    await api('DELETE', `/admin/banners/${id}`);
    setBanners((bs) => bs.filter((b) => b._id !== id));
    showToast('Banner deleted.');
  };

  const toggleBanner = async (banner) => {
    await api('PUT', `/admin/banners/${banner._id}`, { ...banner, active: !banner.active });
    setBanners((bs) => bs.map((b) => b._id === banner._id ? { ...b, active: !b.active } : b));
  };

  if (!authed) return <LoginScreen onLogin={() => setAuthed(true)} />;

  const filteredLeads = leads.filter((l) => {
    if (!search) return true;
    const q = search.toLowerCase();
    return (l.fullName || '').toLowerCase().includes(q) ||
      (l.mobile || '').includes(q) ||
      (l.email || '').toLowerCase().includes(q) ||
      (l.location || '').toLowerCase().includes(q) ||
      (l.serviceRequired || '').toLowerCase().includes(q);
  });

  return (
    <div className="min-h-screen bg-gray-50 font-sans">
      {/* Toast */}
      <AnimatePresence>
        {toast && (
          <motion.div
            initial={{ opacity: 0, y: -60 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -60 }}
            className={`fixed top-4 right-4 z-50 flex items-center gap-3 px-5 py-3.5 rounded-2xl shadow-xl text-white text-sm font-medium ${toast.ok ? 'bg-green-600' : 'bg-red-600'}`}
          >
            {toast.ok ? <CheckCircle2 size={18} /> : <AlertCircle size={18} />}
            {toast.msg}
          </motion.div>
        )}
      </AnimatePresence>

      {/* Header */}
      <header className="bg-forest-900 text-white shadow-lg">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center gap-4 h-16">
          <img src="/solar_arise.png" alt="Solar Arise" className="h-8 w-auto" />
          <div className="flex-1">
            <h1 className="font-bold text-base tracking-tight">Solar Arise Admin</h1>
            <p className="text-white/50 text-xs">Management Panel</p>
          </div>
          <button onClick={logout} className="flex items-center gap-2 px-4 py-2 rounded-xl bg-white/10 hover:bg-white/20 text-sm font-medium transition-colors">
            <LogOut size={15} /> Logout
          </button>
        </div>
      </header>

      {/* Tabs */}
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 mt-6">
        <div className="flex gap-2 bg-white rounded-2xl p-1.5 shadow-sm border border-gray-200 w-fit">
          {[
            { key: 'leads', label: `Enquiries (${leads.length})`, icon: Users },
            { key: 'banners', label: 'Banners', icon: Image },
          ].map(({ key, label, icon: Icon }) => (
            <button
              key={key}
              onClick={() => setTab(key)}
              className={`flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-semibold transition-all ${tab === key ? 'bg-forest-900 text-white shadow-sm' : 'text-gray-600 hover:text-forest-900 hover:bg-forest-50'}`}
            >
              <Icon size={16} /> {label}
            </button>
          ))}
        </div>
      </div>

      {/* Content */}
      <main className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-6">

        {/* ── Leads tab ── */}
        {tab === 'leads' && (
          <div className="space-y-4">
            {/* Toolbar */}
            <div className="flex flex-col sm:flex-row gap-3">
              <input
                type="search"
                placeholder="Search leads by name, mobile, city, service…"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="flex-1 px-4 py-2.5 rounded-xl border border-gray-300 text-sm focus:outline-none focus:ring-2 focus:ring-forest-500 bg-white"
              />
              <button onClick={loadLeads} disabled={loading} className="flex items-center gap-2 px-4 py-2.5 rounded-xl border border-gray-300 bg-white text-sm font-medium text-gray-700 hover:bg-gray-50 transition-colors">
                <RefreshCw size={14} className={loading ? 'animate-spin' : ''} /> Refresh
              </button>
            </div>

            {loading ? (
              <div className="flex justify-center py-16"><RefreshCw size={28} className="animate-spin text-forest-500" /></div>
            ) : filteredLeads.length === 0 ? (
              <div className="text-center py-20 text-gray-400">
                <Users size={48} className="mx-auto mb-3 opacity-40" />
                <p className="font-medium">{search ? 'No leads match your search.' : 'No enquiries yet.'}</p>
                <p className="text-sm mt-1">Leads from the contact form will appear here.</p>
              </div>
            ) : (
              <AnimatePresence>
                {filteredLeads.map((lead) => (
                  <LeadRow
                    key={lead._id}
                    lead={lead}
                    onDelete={deleteLead}
                    onStatusChange={updateLeadStatus}
                  />
                ))}
              </AnimatePresence>
            )}
          </div>
        )}

        {/* ── Banners tab ── */}
        {tab === 'banners' && (
          <div className="space-y-4">
            {/* Toolbar */}
            <div className="flex items-center justify-between">
              <p className="text-sm text-gray-500">{banners.length} banner{banners.length !== 1 ? 's' : ''} — active ones display on the homepage</p>
              <div className="flex gap-2">
                <button onClick={loadBanners} disabled={loading} className="flex items-center gap-2 px-4 py-2.5 rounded-xl border border-gray-300 bg-white text-sm font-medium text-gray-700 hover:bg-gray-50 transition-colors">
                  <RefreshCw size={14} className={loading ? 'animate-spin' : ''} />
                </button>
                <button
                  onClick={() => setBannerModal({})}
                  className="flex items-center gap-2 px-5 py-2.5 rounded-xl bg-forest-900 text-white text-sm font-semibold hover:bg-forest-800 transition-colors shadow-sm"
                >
                  <Plus size={16} /> Add Banner
                </button>
              </div>
            </div>

            {loading ? (
              <div className="flex justify-center py-16"><RefreshCw size={28} className="animate-spin text-forest-500" /></div>
            ) : banners.length === 0 ? (
              <div className="text-center py-20 text-gray-400">
                <Image size={48} className="mx-auto mb-3 opacity-40" />
                <p className="font-medium">No banners yet.</p>
                <p className="text-sm mt-1">Add an image URL or YouTube video URL to show on the homepage.</p>
                <button onClick={() => setBannerModal({})} className="mt-4 px-5 py-2.5 rounded-xl bg-forest-900 text-white text-sm font-semibold hover:bg-forest-800 transition-colors">
                  <Plus size={14} className="inline mr-1" /> Add First Banner
                </button>
              </div>
            ) : (
              <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
                <AnimatePresence>
                  {banners.map((banner) => (
                    <BannerCard
                      key={banner._id}
                      banner={banner}
                      onDelete={deleteBanner}
                      onToggle={toggleBanner}
                      onEdit={(b) => setBannerModal({ banner: b })}
                    />
                  ))}
                </AnimatePresence>
              </div>
            )}
          </div>
        )}
      </main>

      {/* Banner modal */}
      <AnimatePresence>
        {bannerModal !== null && (
          <BannerModal
            banner={bannerModal.banner}
            onSave={saveBanner}
            onClose={() => setBannerModal(null)}
          />
        )}
      </AnimatePresence>
    </div>
  );
}
