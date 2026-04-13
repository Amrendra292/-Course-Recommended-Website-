require('dotenv').config();
const express    = require('express');
const axios      = require('axios');
const cors       = require('cors');
const morgan     = require('morgan');
const rateLimit  = require('express-rate-limit');

const app  = express();
const PORT = process.env.PORT || 3001;
const SPRING_URL = process.env.SPRING_BOOT_URL || 'http://localhost:8080/api';

// ─── Middleware ───────────────────────────────────────────────────────────────
app.use(cors({
  origin: ['http://localhost:5173', 'http://localhost:3000'],
  methods: ['GET', 'POST', 'PUT', 'DELETE'],
  allowedHeaders: ['Content-Type', 'Authorization']
}));
app.use(express.json());
app.use(morgan('dev'));

// ─── Rate Limiter ─────────────────────────────────────────────────────────────
const limiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 200,
  message: { success: false, message: 'Too many requests. Please try again later.' }
});
app.use('/api/', limiter);

// ─── Helper: forward query params to Spring Boot ──────────────────────────────
const buildSpringQuery = (query) => {
  const params = new URLSearchParams();
  if (query.domain && query.domain !== 'All') params.append('domain', query.domain);
  if (query.difficulty && query.difficulty !== 'All') params.append('difficulty', query.difficulty);
  if (query.topics) {
    query.topics.split(',').forEach(t => params.append('topics', t.trim()));
  }
  return params.toString();
};

// ─── Routes ───────────────────────────────────────────────────────────────────

// Health check
app.get('/health', (req, res) => {
  res.json({ status: 'ok', gateway: 'Node.js Express', upstream: SPRING_URL });
});

// GET /api/courses — proxy to Spring Boot with filter params
app.get('/api/courses', async (req, res) => {
  try {
    const query = buildSpringQuery(req.query);
    const url   = `${SPRING_URL}/courses${query ? '?' + query : ''}`;
    const { data } = await axios.get(url);
    res.json(data);
  } catch (err) {
    console.error('[GET /api/courses]', err.message);
    res.status(err.response?.status || 500).json({
      success: false,
      message: 'Failed to fetch courses from backend.'
    });
  }
});

// GET /api/courses/top — top rated
app.get('/api/courses/top', async (req, res) => {
  try {
    const { data } = await axios.get(`${SPRING_URL}/courses/top`);
    res.json(data);
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

// GET /api/courses/metadata
app.get('/api/courses/metadata', async (req, res) => {
  try {
    const { data } = await axios.get(`${SPRING_URL}/courses/metadata`);
    res.json(data);
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

// GET /api/courses/search?q=react — full text search (handled in Node.js layer)
app.get('/api/courses/search', async (req, res) => {
  try {
    const { q } = req.query;
    if (!q || q.trim() === '') {
      const { data } = await axios.get(`${SPRING_URL}/courses`);
      return res.json(data);
    }
    // Forward search to Spring Boot endpoint
    const { data } = await axios.get(`${SPRING_URL}/courses/search?q=${encodeURIComponent(q)}`);
    res.json(data);
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

// GET /api/courses/:id
app.get('/api/courses/:id', async (req, res) => {
  try {
    const { data } = await axios.get(`${SPRING_URL}/courses/${req.params.id}`);
    res.json(data);
  } catch (err) {
    res.status(err.response?.status || 500).json({
      success: false,
      message: err.response?.data?.message || err.message
    });
  }
});

// POST /api/courses
app.post('/api/courses', async (req, res) => {
  try {
    const { data } = await axios.post(`${SPRING_URL}/courses`, req.body);
    res.status(201).json(data);
  } catch (err) {
    res.status(err.response?.status || 500).json({
      success: false,
      message: err.response?.data?.message || err.message
    });
  }
});

// PUT /api/courses/:id
app.put('/api/courses/:id', async (req, res) => {
  try {
    const { data } = await axios.put(`${SPRING_URL}/courses/${req.params.id}`, req.body);
    res.json(data);
  } catch (err) {
    res.status(err.response?.status || 500).json({
      success: false,
      message: err.response?.data?.message || err.message
    });
  }
});

// DELETE /api/courses/:id
app.delete('/api/courses/:id', async (req, res) => {
  try {
    const { data } = await axios.delete(`${SPRING_URL}/courses/${req.params.id}`);
    res.json(data);
  } catch (err) {
    res.status(err.response?.status || 500).json({
      success: false,
      message: err.response?.data?.message || err.message
    });
  }
});

// ─── 404 fallback ─────────────────────────────────────────────────────────────
app.use((req, res) => {
  res.status(404).json({ success: false, message: `Route ${req.path} not found` });
});

// ─── Global error handler ─────────────────────────────────────────────────────
app.use((err, req, res, next) => {
  console.error('[Unhandled Error]', err);
  res.status(500).json({ success: false, message: 'Internal server error' });
});

// ─── Start ────────────────────────────────────────────────────────────────────
app.listen(PORT, () => {
  console.log(`\n🚀 API Gateway running at http://localhost:${PORT}`);
  console.log(`   Proxying to Spring Boot: ${SPRING_URL}\n`);
});
