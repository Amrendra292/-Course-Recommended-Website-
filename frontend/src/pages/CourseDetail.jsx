import { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { courseAPI } from '../services/courseAPI';
import styles from './CourseDetail.module.css';

export default function CourseDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [course, setCourse] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError]   = useState(null);

  useEffect(() => {
    setLoading(true);
    courseAPI.getById(id)
      .then(res => setCourse(res.data))
      .catch(err => setError(err.message))
      .finally(() => setLoading(false));
  }, [id]);

  if (loading) return (
    <div className={styles.center}>
      <div className={styles.spinner} />
    </div>
  );

  if (error || !course) return (
    <div className={styles.center}>
      <p className={styles.errorMsg}>⚠️ {error || 'Course not found.'}</p>
      <button className={styles.backBtn} onClick={() => navigate(-1)}>← Go Back</button>
    </div>
  );

  const diffClass = {
    Beginner: styles.green,
    Intermediate: styles.orange,
    Advanced: styles.pink,
  }[course.difficulty] || '';

  return (
    <main className={styles.page}>
      <button className={styles.back} onClick={() => navigate(-1)}>← Back</button>

      <div className={styles.hero}>
        <span className={styles.icon}>{course.icon}</span>
        <div>
          <div className={styles.metaRow}>
            <span className={`${styles.badge} ${diffClass}`}>{course.difficulty}</span>
            <span className={styles.domain}>{course.domain}</span>
            <span className={`${styles.priceTag} ${course.price === 'Free' ? styles.free : ''}`}>
              {course.price}
            </span>
          </div>
          <h1 className={styles.title}>{course.title}</h1>
          <p className={styles.provider}>by {course.provider}</p>
        </div>
      </div>

      <div className={styles.layout}>
        {/* Left: description + topics */}
        <div className={styles.left}>
          <section className={styles.card}>
            <h2 className={styles.cardTitle}>About this Course</h2>
            <p className={styles.desc}>{course.description}</p>
          </section>

          <section className={styles.card}>
            <h2 className={styles.cardTitle}>Topics Covered</h2>
            <div className={styles.topicGrid}>
              {course.topics?.map(t => (
                <span key={t} className={styles.topicChip}>✓ {t}</span>
              ))}
            </div>
          </section>
        </div>

        {/* Right: stats + CTA */}
        <div className={styles.right}>
          <div className={styles.statsCard}>
            <div className={styles.stat}>
              <span className={styles.statLabel}>Rating</span>
              <span className={styles.statValue}>★ {course.rating} / 5.0</span>
            </div>
            <div className={styles.stat}>
              <span className={styles.statLabel}>Reviews</span>
              <span className={styles.statValue}>{course.reviews?.toLocaleString()}</span>
            </div>
            <div className={styles.stat}>
              <span className={styles.statLabel}>Students</span>
              <span className={styles.statValue}>{course.students}</span>
            </div>
            <div className={styles.stat}>
              <span className={styles.statLabel}>Duration</span>
              <span className={styles.statValue}>{course.duration}</span>
            </div>
            <div className={styles.stat}>
              <span className={styles.statLabel}>Difficulty</span>
              <span className={`${styles.statValue} ${diffClass}`}>{course.difficulty}</span>
            </div>
            <div className={styles.stat}>
              <span className={styles.statLabel}>Price</span>
              <span className={`${styles.statValue} ${course.price === 'Free' ? styles.free : ''}`}>
                {course.price}
              </span>
            </div>
            <button className={styles.cta}>Enroll Now</button>
          </div>
        </div>
      </div>
    </main>
  );
}
