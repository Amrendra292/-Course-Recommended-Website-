import { useEffect, useCallback } from 'react';
import { useCourses } from '../context/CourseContext';
import CourseCard from '../components/CourseCard';
import FilterBar from '../components/FilterBar';
import styles from './Explore.module.css';

export default function Explore() {
  const { courses, filters, loading, error, fetchCourses, fetchMetadata } = useCourses();

  useEffect(() => {
    fetchMetadata();
  }, [fetchMetadata]);

  // Fetch whenever filters change
  useEffect(() => {
    fetchCourses({
      domain:     filters.domain,
      difficulty: filters.difficulty,
      topics:     filters.topics,
    });
  }, [filters.domain, filters.difficulty, filters.topics, fetchCourses]);

  const handleFilterChange = useCallback((newFilters) => {
    fetchCourses({
      domain:     newFilters.domain,
      difficulty: newFilters.difficulty,
      topics:     newFilters.topics,
    });
  }, [fetchCourses]);

  return (
    <div className={styles.page}>
      {/* Sidebar */}
      <aside className={styles.sidebar}>
        <h2 className={styles.sidebarTitle}>Filters</h2>
        <FilterBar onFilterChange={handleFilterChange} />
      </aside>

      {/* Main */}
      <main className={styles.main}>
        <div className={styles.resultsHeader}>
          <h1 className={styles.pageTitle}>
            {filters.domain !== 'All' ? filters.domain + ' Courses' : 'All Courses'}
            {filters.difficulty !== 'All' && ` — ${filters.difficulty}`}
          </h1>
          <span className={styles.count}>
            {loading ? '...' : `${courses.length} results`}
          </span>
        </div>

        {error && (
          <div className={styles.error}>
            ⚠️ {error}. Make sure the backend is running on port 8080.
          </div>
        )}

        {loading ? (
          <div className={styles.grid}>
            {[...Array(9)].map((_, i) => <div key={i} className={styles.skeleton} />)}
          </div>
        ) : courses.length === 0 ? (
          <div className={styles.empty}>
            <span className={styles.emptyIcon}>🔍</span>
            <p>No courses match your current filters.</p>
            <p className={styles.emptyHint}>Try adjusting the domain, difficulty, or topics.</p>
          </div>
        ) : (
          <div className={styles.grid}>
            {courses.map(c => <CourseCard key={c.id} course={c} />)}
          </div>
        )}
      </main>
    </div>
  );
}
