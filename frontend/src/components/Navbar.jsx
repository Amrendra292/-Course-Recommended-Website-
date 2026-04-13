import { useState } from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import { useCourses } from '../context/CourseContext';
import styles from './Navbar.module.css';

export default function Navbar() {
  const [query, setQuery] = useState('');
  const { searchCourses } = useCourses();
  const navigate = useNavigate();

  const handleSearch = (e) => {
    e.preventDefault();
    if (!query.trim()) return;
    searchCourses(query.trim());
    navigate('/explore');
  };

  return (
    <nav className={styles.navbar}>
      <NavLink to="/" className={styles.logo}>SkillBridge</NavLink>

      <form className={styles.searchForm} onSubmit={handleSearch}>
        <input
          className={styles.searchInput}
          type="text"
          placeholder="Search courses..."
          value={query}
          onChange={e => setQuery(e.target.value)}
        />
        <button type="submit" className={styles.searchBtn}>Search</button>
      </form>

      <ul className={styles.navLinks}>
        <li><NavLink to="/"        className={({ isActive }) => isActive ? styles.active : ''}>Home</NavLink></li>
        <li><NavLink to="/explore" className={({ isActive }) => isActive ? styles.active : ''}>Explore</NavLink></li>
        <li><NavLink to="/admin"   className={({ isActive }) => isActive ? styles.active : ''}>Admin</NavLink></li>
      </ul>
    </nav>
  );
}
