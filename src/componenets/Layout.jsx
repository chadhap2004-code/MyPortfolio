import { Outlet, useLocation } from 'react-router-dom';
import { useEffect } from 'react';
import Navbar from './Navbar';

function Layout() {
  const { pathname } = useLocation();

  // scroll to top on every route change
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return (
    <div className="app">
      <Navbar />
      <main className="main">
        <Outlet />
      </main>
      <footer className="footer">
        <p>Built with React · Palak Chadha · {new Date().getFullYear()}</p>
      </footer>
    </div>
  );
}

export default Layout;