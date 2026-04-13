import { useEffect, useState } from 'react';
import { courseAPI } from '../services/courseAPI';
import styles from './AdminPage.module.css';

const EMPTY_FORM = {
  title: '', provider: '', domain: 'Web', difficulty: 'Beginner',
  rating: '', reviews: '', duration: '', price: 'Free',
  description: '', icon: '📚', students: '', topics: '',
};

export default function AdminPage() {
  const [courses, setCourses] = useState([]);
  const [loading, setLoading] = useState(false);
  const [form, setForm]       = useState(EMPTY_FORM);
  const [editId, setEditId]   = useState(null);
  const [message, setMessage] = useState(null);

  const loadCourses = async () => {
    setLoading(true);
    try {
      const res = await courseAPI.getAll();
      setCourses(res.data || []);
    } catch (e) {
      showMessage('Failed to load courses: ' + e.message, 'error');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { loadCourses(); }, []);

  const showMessage = (text, type = 'success') => {
    setMessage({ text, type });
    setTimeout(() => setMessage(null), 3000);
  };

  const handleInput = e => {
    setForm(f => ({ ...f, [e.target.name]: e.target.value }));
  };

  const resetForm = () => { setForm(EMPTY_FORM); setEditId(null); };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const payload = {
      ...form,
      rating:  parseFloat(form.rating)  || 0,
      reviews: parseInt(form.reviews)   || 0,
      topics:  form.topics.split(',').map(t => t.trim()).filter(Boolean),
    };
    try {
      if (editId) {
        await courseAPI.update(editId, payload);
        showMessage('Course updated successfully!');
      } else {
        await courseAPI.create(payload);
        showMessage('Course created successfully!');
      }
      resetForm();
      loadCourses();
    } catch (err) {
      showMessage('Error: ' + err.message, 'error');
    }
  };

  const handleEdit = (course) => {
    setEditId(course.id);
    setForm({
      title:       course.title || '',
      provider:    course.provider || '',
      domain:      course.domain || 'Web',
      difficulty:  course.difficulty || 'Beginner',
      rating:      course.rating || '',
      reviews:     course.reviews || '',
      duration:    course.duration || '',
      price:       course.price || 'Free',
      description: course.description || '',
      icon:        course.icon || '📚',
      students:    course.students || '',
      topics:      (course.topics || []).join(', '),
    });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this course? This cannot be undone.')) return;
    try {
      await courseAPI.delete(id);
      showMessage('Course deleted.');
      loadCourses();
    } catch (err) {
      showMessage('Delete failed: ' + err.message, 'error');
    }
  };

  return (
    <main className={styles.page}>
      <h1 className={styles.pageTitle}>Admin Panel</h1>
      <p className={styles.pageSub}>Manage courses — create, update, and delete entries.</p>

      {/* Toast */}
      {message && (
        <div className={`${styles.toast} ${message.type === 'error' ? styles.toastError : styles.toastSuccess}`}>
          {message.text}
        </div>
      )}

      {/* Form */}
      <section className={styles.formCard}>
        <h2 className={styles.formTitle}>{editId ? '✏️ Edit Course' : '➕ Add New Course'}</h2>
        <form className={styles.form} onSubmit={handleSubmit}>
          <div className={styles.formGrid}>
            <label className={styles.field}>
              <span>Title *</span>
              <input name="title" value={form.title} onChange={handleInput} required placeholder="e.g. Full Stack Development" />
            </label>
            <label className={styles.field}>
              <span>Provider *</span>
              <input name="provider" value={form.provider} onChange={handleInput} required placeholder="e.g. Udemy" />
            </label>
            <label className={styles.field}>
              <span>Domain *</span>
              <select name="domain" value={form.domain} onChange={handleInput}>
                {['Web','Data','AI','DevOps','Mobile'].map(d => <option key={d}>{d}</option>)}
              </select>
            </label>
            <label className={styles.field}>
              <span>Difficulty *</span>
              <select name="difficulty" value={form.difficulty} onChange={handleInput}>
                {['Beginner','Intermediate','Advanced'].map(d => <option key={d}>{d}</option>)}
              </select>
            </label>
            <label className={styles.field}>
              <span>Rating (0–5)</span>
              <input name="rating" value={form.rating} onChange={handleInput} type="number" step="0.1" min="0" max="5" placeholder="4.8" />
            </label>
            <label className={styles.field}>
              <span>Reviews</span>
              <input name="reviews" value={form.reviews} onChange={handleInput} type="number" placeholder="5000" />
            </label>
            <label className={styles.field}>
              <span>Duration</span>
              <input name="duration" value={form.duration} onChange={handleInput} placeholder="e.g. 40 hrs" />
            </label>
            <label className={styles.field}>
              <span>Price</span>
              <select name="price" value={form.price} onChange={handleInput}>
                <option>Free</option>
                <option>Paid</option>
              </select>
            </label>
            <label className={styles.field}>
              <span>Icon (emoji)</span>
              <input name="icon" value={form.icon} onChange={handleInput} placeholder="📚" />
            </label>
            <label className={styles.field}>
              <span>Students</span>
              <input name="students" value={form.students} onChange={handleInput} placeholder="e.g. 12K" />
            </label>
          </div>

          <label className={styles.field}>
            <span>Topics (comma-separated)</span>
            <input name="topics" value={form.topics} onChange={handleInput} placeholder="React, Node.js, MongoDB" />
          </label>

          <label className={styles.field}>
            <span>Description</span>
            <textarea name="description" value={form.description} onChange={handleInput} rows={3} placeholder="Brief description of the course..." />
          </label>

          <div className={styles.formActions}>
            <button type="submit" className={styles.submitBtn}>
              {editId ? 'Update Course' : 'Create Course'}
            </button>
            {editId && (
              <button type="button" className={styles.cancelBtn} onClick={resetForm}>
                Cancel
              </button>
            )}
          </div>
        </form>
      </section>

      {/* Table */}
      <section className={styles.tableSection}>
        <h2 className={styles.formTitle}>All Courses ({courses.length})</h2>
        {loading ? (
          <p className={styles.loadingText}>Loading...</p>
        ) : (
          <div className={styles.tableWrapper}>
            <table className={styles.table}>
              <thead>
                <tr>
                  <th>ID</th><th>Title</th><th>Domain</th>
                  <th>Difficulty</th><th>Rating</th><th>Price</th><th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {courses.map(c => (
                  <tr key={c.id}>
                    <td>{c.id}</td>
                    <td className={styles.titleCell}>{c.icon} {c.title}</td>
                    <td><span className={styles.domainTag}>{c.domain}</span></td>
                    <td>
                      <span className={`${styles.diffTag} ${styles['diff_' + c.difficulty]}`}>
                        {c.difficulty}
                      </span>
                    </td>
                    <td>★ {c.rating}</td>
                    <td className={c.price === 'Free' ? styles.freeText : ''}>{c.price}</td>
                    <td>
                      <div className={styles.actions}>
                        <button className={styles.editBtn} onClick={() => handleEdit(c)}>Edit</button>
                        <button className={styles.deleteBtn} onClick={() => handleDelete(c.id)}>Delete</button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>
    </main>
  );
}
