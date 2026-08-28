import { useEffect } from 'react';
import { BrowserRouter, Routes, Route, Outlet, useLocation } from 'react-router-dom';
import { DataProvider } from './context/DataContext';
import { AuthProvider } from './context/AuthContext';
import { ToastProvider } from './context/ToastContext';
import { loadAndApplyActiveStyle, applyStyleValues } from './utils/theme';
import { fetchSiteTheme } from './api/settingsApi';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { BottomNav } from './components/BottomNav';
import { Home } from './pages/Home';
import { Products } from './pages/Products';
import { ProductDetail } from './pages/ProductDetail';
import { Blog } from './pages/Blog';
import { BlogPost } from './pages/BlogPost';
import { AdminDashboard } from './pages/AdminDashboard';
import { About } from './pages/About';
import { Street } from './pages/Street';
import { NotFound } from './pages/NotFound';

function Layout() {
  const { pathname } = useLocation();
  const isStreet = pathname === '/street';
  const showBottomNav = pathname !== '/admin' && !isStreet;

  return (
    <>
      <Header />
      <div className={isStreet ? 'street-layout' : undefined} style={{ flex: 1 }}>
        <Outlet />
      </div>
      {!isStreet && <Footer />}
      {showBottomNav && <BottomNav />}
    </>
  );
}

function App() {
  useEffect(() => {
    loadAndApplyActiveStyle();
    fetchSiteTheme().then((theme) => {
      if (theme) applyStyleValues(theme.values);
    });
  }, []);

  return (
    <ToastProvider>
      <AuthProvider>
        <DataProvider>
          <BrowserRouter>
          <Routes>
            <Route path="/" element={<Layout />}>
              <Route index element={<Home />} />
              <Route path="products" element={<Products />} />
              <Route path="products/:id" element={<ProductDetail />} />
              <Route path="blog" element={<Blog />} />
              <Route path="blog/:id" element={<BlogPost />} />
              <Route path="street" element={<Street />} />
              <Route path="admin" element={<AdminDashboard />} />
              <Route path="about" element={<About />} />
              <Route path="*" element={<NotFound />} />
            </Route>
          </Routes>
        </BrowserRouter>
      </DataProvider>
    </AuthProvider>
  </ToastProvider>
  );
}

export default App;
