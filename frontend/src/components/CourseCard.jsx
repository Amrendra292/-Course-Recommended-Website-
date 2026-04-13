import { useNavigate } from 'react-router-dom';
import styles from './CourseCard.module.css';

const DOMAIN_COLORS = {
  Web:    'web',
  Data:   'data',
  AI:     'ai',
  DevOps: 'devops',
  Mobile: 'mobile',
};

export default function CourseCard({ course }) {
  const navigate = useNavigate();

  const handleClick = () => navigate(`/course/${course.id}`);

  return (
    <div
      className={`${styles.card} ${styles['domain_' + (DOMAIN_COLORS[course.domain] || 'web')]}`}
      onClick={handleClick}
      role="button"
      tabIndex={0}
      onKeyDown={e => e.key === 'Enter' && handleClick()}
    >
      <div className={styles.header}>
        <span className={styles.icon}>{course.icon}</span>
        <div>
          <h3 className={styles.title}>{course.title}</h3>
          <p className={styles.provider}>{course.provider}</p>
        </div>
      </div>

      <div className={styles.topics}>
        {course.topics?.slice(0, 3).map(t => (
          <span key={t} className={styles.topic}>{t}</span>
        ))}
        {course.topics?.length > 3 && (
          <span className={styles.topic}>+{course.topics.length - 3}</span>
        )}
      </div>

      <div className={styles.meta}>
        <span className={`${styles.badge} ${styles['diff_' + course.difficulty]}`}>
          {course.difficulty}
        </span>
        <span className={styles.rating}>★ {course.rating} ({(course.reviews / 1000).toFixed(1)}k)</span>
      </div>

      <div className={styles.footer}>
        <span className={styles.duration}>🕐 {course.duration}</span>
        <span className={`${styles.price} ${course.price === 'Free' ? styles.free : ''}`}>
          {course.price}
        </span>
      </div>

      <button className={styles.viewBtn}>View Course →</button>
    </div>
  );
}
