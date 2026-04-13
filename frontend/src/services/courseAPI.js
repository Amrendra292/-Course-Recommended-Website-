import axios from 'axios';

const api = axios.create({
  baseURL: '/api',
  timeout: 10000,
  headers: { 'Content-Type': 'application/json' },
});

// Response interceptor: unwrap data
api.interceptors.response.use(
  (res) => res.data,
  (err) => {
    const message = err.response?.data?.message || err.message || 'Something went wrong';
    return Promise.reject(new Error(message));
  }
);

// ── Course API calls ──────────────────────────────────────────────────────────

export const courseAPI = {
  /** Get all courses with optional filters */
  getAll: ({ domain, difficulty, topics } = {}) => {
    const params = {};
    if (domain && domain !== 'All') params.domain = domain;
    if (difficulty && difficulty !== 'All') params.difficulty = difficulty;
    if (topics && topics.length > 0) params.topics = topics.join(',');
    return api.get('/courses', { params });
  },

  /** Get single course by ID */
  getById: (id) => api.get(`/courses/${id}`),

  /** Full-text search */
  search: (q) => api.get('/courses/search', { params: { q } }),

  /** Top-rated courses */
  getTopRated: () => api.get('/courses/top'),

  /** Metadata (domains, difficulties, topics list) */
  getMetadata: () => api.get('/courses/metadata'),

  /** Create a new course */
  create: (course) => api.post('/courses', course),

  /** Update a course */
  update: (id, course) => api.put(`/courses/${id}`, course),

  /** Delete a course */
  delete: (id) => api.delete(`/courses/${id}`),
};

export default api;
