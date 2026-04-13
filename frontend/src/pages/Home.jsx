import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useCourses } from '../context/CourseContext';
import CourseCard from '../components/CourseCard';
import styles from './Home.module.css';

const DOMAINS = [
  { name: 'Web Dev',   icon: '🌐', value: 'Web',    desc: 'React, Node.js, Spring Boot' },
  { name: 'Data',      icon: '📊', value: 'Data',   desc: 'Python, SQL, Spark' },
  { name: 'AI & ML',  icon: '🧠', value: 'AI',     desc: 'LLMs, TensorFlow, NLP' },
  { name: 'DevOps',   icon: '⚙️', value: 'DevOps', desc: 'Docker, Kubernetes, AWS' },
  { name: 'Mobile',   icon: '📱', value: 'Mobile',  desc: 'Flutter, React Native, Swift' },
];

export default function Home() {
  const { courses, loading, fetchCourses, fetchMetadata, metadata, setFilter } = useCourses();
  const navigate = useNavigate();
  const [query, setQuery] = useState('');
  const { searchCourses } = useCourses();

  useEffect(() => {
    fetchCourses();
    fetchMetadata();
  }, [fetchCourses, fetchMetadata]);

  const handleSearch = (e) => {
    e.preventDefault();
    if (!query.trim()) return;
    searchCourses(query.trim());
    navigate('/explore');
  };

  const handleDomainClick = (domain) => {
    setFilter({ domain });
    navigate('/explore');
  };

  const topCourses = [...courses]
    .sort((a, b) => (b.rating || 0) - (a.rating || 0))
    .slice(0, 6);

  return (
    <main className={styles.page}>
      {/* ── Hero ── */}
      <section className={styles.hero}>
        <div className={styles.heroGlow} aria-hidden="true" />
        <h1 className={styles.heroTitle}>
          Discover Courses.<br />
          <span className={styles.gradient}>Build Your Skills</span> to You.
        </h1>
        <p className={styles.heroSub}>
          Filter by domain, difficulty, and topic. Find the perfect course to
          accelerate your career in tech.
        </p>
        <form className={styles.searchRow} onSubmit={handleSearch}>
          <input
            className={styles.heroInput}
            type="text"
            placeholder="Search React, Spring Boot, Machine Learning..."
            value={query}
            onChange={e => setQuery(e.target.value)}
          />
          <button type="submit" className={styles.heroBtn}>Find Courses</button>
        </form>
        <div className={styles.heroStats}>
          <span><strong>{metadata?.total || courses.length}</strong> Courses</span>
          <span>•</span>
          <span><strong>5</strong> Domains</span>
          <span>•</span>
          <span><strong>3</strong> Difficulty Levels</span>
        </div>
      </section>

      {/* ── Domain Cards ── */}
      <section className={styles.section}>
        <h2 className={styles.sectionTitle}>Browse by Domain</h2>
        <div className={styles.domainGrid}>
          {DOMAINS.map(d => (
            <button
              key={d.value}
              className={styles.domainCard}
              onClick={() => handleDomainClick(d.value)}
            >
              <span className={styles.domainIcon}>{d.icon}</span>
              <span className={styles.domainName}>{d.name}</span>
              <span className={styles.domainDesc}>{d.desc}</span>
            </button>
          ))}
        </div>
      </section>

      {/* ── Top Rated ── */}
      <section className={styles.section}>
        <div className={styles.sectionHeader}>
          <h2 className={styles.sectionTitle}>Top Rated Courses</h2>
          <button className={styles.viewAll} onClick={() => navigate('/explore')}>
            View All →
          </button>
        </div>
        {loading ? (
          <div className={styles.loadingGrid}>
            {[...Array(6)].map((_, i) => <div key={i} className={styles.skeleton} />)}
          </div>
        ) : (
          <div className={styles.coursesGrid}>
            {topCourses.map(c => <CourseCard key={c.id} course={c} />)}
          </div>
        )}
      </section>
    </main>
  );
}
