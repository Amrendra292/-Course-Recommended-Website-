import { useCourses } from '../context/CourseContext';
import styles from './FilterBar.module.css';

const DOMAINS     = ['All', 'Web', 'Data', 'AI', 'DevOps', 'Mobile'];
const DIFFICULTIES = ['All', 'Beginner', 'Intermediate', 'Advanced'];

export default function FilterBar({ onFilterChange }) {
  const { filters, setFilter, metadata, resetFilters } = useCourses();

  const allTopics = metadata?.allTopics || [];

  const handleDomain = (d) => {
    setFilter({ domain: d });
    onFilterChange?.({ ...filters, domain: d });
  };

  const handleDifficulty = (d) => {
    setFilter({ difficulty: d });
    onFilterChange?.({ ...filters, difficulty: d });
  };

  const handleTopic = (t) => {
    const current = filters.topics || [];
    const updated = current.includes(t)
      ? current.filter(x => x !== t)
      : [...current, t];
    setFilter({ topics: updated });
    onFilterChange?.({ ...filters, topics: updated });
  };

  const handleReset = () => {
    resetFilters();
    onFilterChange?.({ domain: 'All', difficulty: 'All', topics: [] });
  };

  return (
    <div className={styles.filterBar}>
      {/* Domain filters */}
      <div className={styles.section}>
        <span className={styles.label}>Domain</span>
        <div className={styles.pills}>
          {DOMAINS.map(d => (
            <button
              key={d}
              className={`${styles.pill} ${filters.domain === d ? styles.pillActive : ''}`}
              onClick={() => handleDomain(d)}
            >
              {d}
            </button>
          ))}
        </div>
      </div>

      {/* Difficulty filters */}
      <div className={styles.section}>
        <span className={styles.label}>Difficulty</span>
        <div className={styles.pills}>
          {DIFFICULTIES.map(d => (
            <button
              key={d}
              className={`${styles.pill} ${styles['diff_' + d]} ${filters.difficulty === d ? styles.pillActive : ''}`}
              onClick={() => handleDifficulty(d)}
            >
              {d}
            </button>
          ))}
        </div>
      </div>

      {/* Topic tags */}
      {allTopics.length > 0 && (
        <div className={styles.section}>
          <span className={styles.label}>Topics</span>
          <div className={styles.pills}>
            {allTopics.map(t => (
              <button
                key={t}
                className={`${styles.tag} ${filters.topics?.includes(t) ? styles.tagActive : ''}`}
                onClick={() => handleTopic(t)}
              >
                {t}
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Reset */}
      <button className={styles.resetBtn} onClick={handleReset}>
        Reset Filters
      </button>
    </div>
  );
}
