// ─── Solar Arise API Server ────────────────────────────────────────────────
// Express + MongoDB Atlas
// Routes:
//   POST /api/leads          – save lead from contact form
//   GET  /api/admin/leads    – list all leads (admin)
//   GET  /api/admin/banners  – list all banners
//   POST /api/admin/banners  – add banner
//   PUT  /api/admin/banners/:id   – update banner
//   DELETE /api/admin/banners/:id – delete banner
//   POST /api/admin/login    – admin auth

import 'dotenv/config';
import express from 'express';
import cors from 'cors';
import { MongoClient, ObjectId, ServerApiVersion } from 'mongodb';
import bcrypt from 'bcryptjs';
import dns from 'dns';

// Fix Windows SRV lookup issues for MongoDB Atlas
try {
  dns.setServers(['8.8.8.8', '1.1.1.1']);
} catch {
  // Ignore if custom DNS cannot be configured
}

const app = express();
const PORT = process.env.PORT || 4000;
const MONGO_URI = process.env.MONGO_URI || '';
const DB_NAME = process.env.DB_NAME || 'solar_arise';
const ADMIN_PASSWORD_HASH = process.env.ADMIN_PASSWORD_HASH || '';

// ── Middleware ───────────────────────────────────────────────────────────────
app.use(cors({ origin: process.env.FRONTEND_ORIGIN || 'http://localhost:5173' }));
app.use(express.json({ limit: '2mb' }));

// ── MongoDB connection ───────────────────────────────────────────────────────
let db;
async function connectDB() {
  if (!MONGO_URI) {
    console.warn('[DB] MONGO_URI not set – running without database.');
    return;
  }
  const client = new MongoClient(MONGO_URI, {
    serverApi: { version: ServerApiVersion.v1, strict: true, deprecationErrors: true },
  });
  await client.connect();
  db = client.db(DB_NAME);
  console.log(`[DB] Connected to MongoDB Atlas → ${DB_NAME}`);
}

// ── Simple token auth ────────────────────────────────────────────────────────
// We use a simple signed session token stored as a header.
const SESSIONS = new Set();

function requireAdmin(req, res, next) {
  const token = req.headers['x-admin-token'];
  if (!token || !SESSIONS.has(token)) {
    return res.status(401).json({ error: 'Unauthorized' });
  }
  next();
}

// ── Public: submit lead from contact form ────────────────────────────────────
app.post('/api/leads', async (req, res) => {
  try {
    const { fullName, mobile, email, location, customerCategory, serviceRequired, monthlyBill, message } = req.body;
    if (!fullName || !mobile) return res.status(400).json({ error: 'Name and mobile are required.' });

    const lead = {
      fullName, mobile, email: email || '',
      location: location || '',
      customerCategory: customerCategory || '',
      serviceRequired: serviceRequired || '',
      monthlyBill: monthlyBill || '',
      message: message || '',
      status: 'new',
      createdAt: new Date(),
    };

    if (db) {
      await db.collection('leads').insertOne(lead);
    } else {
      console.log('[leads] (no DB) Lead received:', lead);
    }

    res.json({ success: true, message: 'Lead saved.' });
  } catch (err) {
    console.error('[leads] Error:', err);
    res.status(500).json({ error: 'Server error.' });
  }
});

// ── Admin: login ─────────────────────────────────────────────────────────────
app.post('/api/admin/login', async (req, res) => {
  const { password } = req.body;
  if (!password) return res.status(400).json({ error: 'Password required.' });

  let valid = false;
  if (ADMIN_PASSWORD_HASH) {
    valid = await bcrypt.compare(password, ADMIN_PASSWORD_HASH);
  } else {
    // fallback for dev – set ADMIN_PASSWORD in .env and hash it at startup
    const fallback = process.env.ADMIN_PASSWORD || 'SolarAdmin@2025';
    valid = password === fallback;
  }

  if (!valid) return res.status(401).json({ error: 'Invalid password.' });

  const token = Math.random().toString(36).slice(2) + Date.now().toString(36);
  SESSIONS.add(token);
  // expire after 8 hours
  setTimeout(() => SESSIONS.delete(token), 8 * 60 * 60 * 1000);
  res.json({ success: true, token });
});

// ── Admin: logout ─────────────────────────────────────────────────────────────
app.post('/api/admin/logout', requireAdmin, (req, res) => {
  SESSIONS.delete(req.headers['x-admin-token']);
  res.json({ success: true });
});

// ── Admin: leads ──────────────────────────────────────────────────────────────
app.get('/api/admin/leads', requireAdmin, async (req, res) => {
  if (!db) return res.json([]);
  const leads = await db.collection('leads').find({}).sort({ createdAt: -1 }).toArray();
  res.json(leads);
});

// Update lead status
app.patch('/api/admin/leads/:id', requireAdmin, async (req, res) => {
  if (!db) return res.json({ success: true });
  try {
    const { status } = req.body;
    await db.collection('leads').updateOne(
      { _id: new ObjectId(req.params.id) },
      { $set: { status, updatedAt: new Date() } }
    );
    res.json({ success: true });
  } catch (err) {
    res.status(500).json({ error: 'Update failed.' });
  }
});

// Delete lead
app.delete('/api/admin/leads/:id', requireAdmin, async (req, res) => {
  if (!db) return res.json({ success: true });
  try {
    await db.collection('leads').deleteOne({ _id: new ObjectId(req.params.id) });
    res.json({ success: true });
  } catch (err) {
    res.status(500).json({ error: 'Delete failed.' });
  }
});

// ── Admin: banners ────────────────────────────────────────────────────────────
// Banner schema: { _id, type: 'image'|'youtube', url, title, active, order, createdAt }

app.get('/api/banners', async (_req, res) => {
  // Public endpoint – returns active banners for homepage
  if (!db) return res.json([]);
  const banners = await db.collection('banners').find({ active: true }).sort({ order: 1 }).toArray();
  res.json(banners);
});

app.get('/api/admin/banners', requireAdmin, async (_req, res) => {
  if (!db) return res.json([]);
  const banners = await db.collection('banners').find({}).sort({ order: 1 }).toArray();
  res.json(banners);
});

app.post('/api/admin/banners', requireAdmin, async (req, res) => {
  const { type, url, title, active = true, order = 0 } = req.body;
  if (!type || !url) return res.status(400).json({ error: 'type and url are required.' });

  const banner = { type, url, title: title || '', active: Boolean(active), order: Number(order), createdAt: new Date() };

  if (db) {
    const result = await db.collection('banners').insertOne(banner);
    return res.json({ success: true, _id: result.insertedId });
  }
  res.json({ success: true });
});

app.put('/api/admin/banners/:id', requireAdmin, async (req, res) => {
  if (!db) return res.json({ success: true });
  try {
    const { type, url, title, active, order } = req.body;
    await db.collection('banners').updateOne(
      { _id: new ObjectId(req.params.id) },
      { $set: { type, url, title, active: Boolean(active), order: Number(order), updatedAt: new Date() } }
    );
    res.json({ success: true });
  } catch (err) {
    res.status(500).json({ error: 'Update failed.' });
  }
});

app.delete('/api/admin/banners/:id', requireAdmin, async (req, res) => {
  if (!db) return res.json({ success: true });
  try {
    await db.collection('banners').deleteOne({ _id: new ObjectId(req.params.id) });
    res.json({ success: true });
  } catch (err) {
    res.status(500).json({ error: 'Delete failed.' });
  }
});

// ── Health check ──────────────────────────────────────────────────────────────
app.get('/api/health', (_req, res) => res.json({ ok: true, time: new Date().toISOString() }));

// ── Start ─────────────────────────────────────────────────────────────────────
connectDB().then(() => {
  app.listen(PORT, () => console.log(`[API] Solar Arise server running on http://localhost:${PORT}`));
}).catch((err) => {
  console.error('[DB] Connection failed:', err);
  // Start anyway so frontend can still reach /api/leads (leads go to console)
  app.listen(PORT, () => console.log(`[API] Solar Arise server running WITHOUT DB on http://localhost:${PORT}`));
});
