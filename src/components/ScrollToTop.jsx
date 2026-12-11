import { useLayoutEffect } from 'react';
import { useLocation } from 'react-router-dom';

export default function ScrollToTop() {
  const { pathname } = useLocation();

  useLayoutEffect(() => {
    // Disable native scroll restoration fighting
    if (typeof window !== 'undefined' && 'scrollRestoration' in window.history) {
      window.history.scrollRestoration = 'manual';
    }

    // Instantly reset scroll coordinates to 0,0 synchronously before paint
    const root = document.documentElement;
    root.style.scrollBehavior = 'auto';

    window.scrollTo(0, 0);
    if (document.body) document.body.scrollTop = 0;
    if (root) root.scrollTop = 0;
  }, [pathname]);

  return null;
}

