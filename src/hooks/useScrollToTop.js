import { useEffect, useRef } from 'react';
import { useLocation } from 'react-router-dom';

/**
 * Scrolls to the top on every navigation, or smoothly to the target anchor if a hash is present.
 *
 * Also runs when a link to the page you're already on is clicked (e.g. Home while scrolled down
 * on Home): each click is a new navigation with a new location key, so it scrolls back to the
 * top too, smoothly since the page stays the same.
 */
export function useScrollToTop() {
  const { pathname, hash, key } = useLocation();
  const lastPath = useRef(pathname);

  useEffect(() => {
    const samePage = lastPath.current === pathname;
    lastPath.current = pathname;

    if (hash) {
      const id = hash.replace('#', '');
      const element = document.getElementById(id);
      if (element) {
        element.scrollIntoView({ behavior: 'smooth' });
        return;
      }
    }
    window.scrollTo({
      top: 0,
      left: 0,
      behavior: samePage && window.scrollY > 0 ? 'smooth' : 'instant',
    });
  }, [pathname, hash, key]);
}
