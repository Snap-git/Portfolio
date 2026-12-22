import { useLayoutEffect } from 'react';
import { useLocation } from 'react-router-dom';

// Mount inside each route, after the outgoing page and lazy route have settled.
export default function ScrollToTop() {
  const { hash, pathname } = useLocation();
  useLayoutEffect(() => {
    const target = document.getElementById(hash.slice(1));
    if (target) {
      target.tabIndex = -1;
      target.focus({ preventScroll: true });
      target.scrollIntoView({ behavior: 'instant' });
    } else {
      window.scrollTo({ top: 0, behavior: 'instant' });
    }
    const heading = document.querySelector('main h1');
    const title = heading?.textContent?.trim();
    const previous = document.title;
    if (pathname !== '/' && title) document.title = title + ' — Pratham Chopra';
    return () => { document.title = previous; };
  }, [pathname, hash]);
  return null;
}
