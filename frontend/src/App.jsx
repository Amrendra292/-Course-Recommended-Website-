import { Routes, Route } from 'react-router-dom';
import { CourseProvider } from './context/CourseContext';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import Explore from './pages/Explore';
import CourseDetail from './pages/CourseDetail';
import AdminPage from './pages/AdminPage';

export default function App() {
  return (
    <CourseProvider>
      <Navbar />
      <Routes>
        <Route path="/"        element={<Home />} />
        <Route path="/explore" element={<Explore />} />
        <Route path="/course/:id" element={<CourseDetail />} />
        <Route path="/admin"   element={<AdminPage />} />
      </Routes>
    </CourseProvider>
  );
}
