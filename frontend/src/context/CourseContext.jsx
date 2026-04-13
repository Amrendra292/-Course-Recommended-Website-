import { createContext, useContext, useReducer, useCallback } from 'react';
import { courseAPI } from '../services/courseAPI';

// ── State shape ───────────────────────────────────────────────────────────────
const initialState = {
  courses:    [],
  metadata:   null,
  loading:    false,
  error:      null,
  filters: {
    domain:     'All',
    difficulty: 'All',
    topics:     [],
    search:     '',
  },
};

// ── Reducer ───────────────────────────────────────────────────────────────────
function reducer(state, action) {
  switch (action.type) {
    case 'FETCH_START':
      return { ...state, loading: true, error: null };
    case 'FETCH_SUCCESS':
      return { ...state, loading: false, courses: action.payload };
    case 'FETCH_ERROR':
      return { ...state, loading: false, error: action.payload };
    case 'SET_METADATA':
      return { ...state, metadata: action.payload };
    case 'SET_FILTER':
      return { ...state, filters: { ...state.filters, ...action.payload } };
    case 'RESET_FILTERS':
      return { ...state, filters: initialState.filters };
    default:
      return state;
  }
}

// ── Context ───────────────────────────────────────────────────────────────────
const CourseContext = createContext(null);

export function CourseProvider({ children }) {
  const [state, dispatch] = useReducer(reducer, initialState);

  const fetchCourses = useCallback(async (filters = {}) => {
    dispatch({ type: 'FETCH_START' });
    try {
      const res = await courseAPI.getAll(filters);
      dispatch({ type: 'FETCH_SUCCESS', payload: res.data || [] });
    } catch (err) {
      dispatch({ type: 'FETCH_ERROR', payload: err.message });
    }
  }, []);

  const searchCourses = useCallback(async (q) => {
    dispatch({ type: 'FETCH_START' });
    try {
      const res = await courseAPI.search(q);
      dispatch({ type: 'FETCH_SUCCESS', payload: res.data || [] });
    } catch (err) {
      dispatch({ type: 'FETCH_ERROR', payload: err.message });
    }
  }, []);

  const fetchMetadata = useCallback(async () => {
    try {
      const res = await courseAPI.getMetadata();
      dispatch({ type: 'SET_METADATA', payload: res.data });
    } catch (err) {
      console.error('Metadata fetch failed:', err.message);
    }
  }, []);

  const setFilter = useCallback((filter) => {
    dispatch({ type: 'SET_FILTER', payload: filter });
  }, []);

  const resetFilters = useCallback(() => {
    dispatch({ type: 'RESET_FILTERS' });
  }, []);

  return (
    <CourseContext.Provider value={{
      ...state,
      fetchCourses,
      searchCourses,
      fetchMetadata,
      setFilter,
      resetFilters,
    }}>
      {children}
    </CourseContext.Provider>
  );
}

export const useCourses = () => {
  const ctx = useContext(CourseContext);
  if (!ctx) throw new Error('useCourses must be used inside CourseProvider');
  return ctx;
};
