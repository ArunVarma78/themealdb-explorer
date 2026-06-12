import { useEffect } from 'react';
import { Route, Routes, useLocation } from 'react-router-dom';
import Layout from './components/Layout';
import CategoryPage from './pages/CategoryPage';
import HomePage from './pages/HomePage';
import MealDetailPage from './pages/MealDetailPage';
import SearchPage from './pages/SearchPage';

function ScrollToTop() {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [pathname]);

  return null;
}

export default function App() {
  return (
    <>
      <ScrollToTop />
      <Routes>
        <Route element={<Layout />}>
          <Route index element={<HomePage />} />
          <Route path="search" element={<SearchPage />} />
          <Route path="category/:categoryName" element={<CategoryPage />} />
          <Route path="meal/:id" element={<MealDetailPage />} />
        </Route>
      </Routes>
    </>
  );
}
