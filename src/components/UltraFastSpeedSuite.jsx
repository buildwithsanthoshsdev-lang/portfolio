import { useEffect } from 'react';
import { preloadRoutePath, scheduleIdlePrefetches } from '../utils/routePrefetch';

/**
 * UltraFastSpeedSuite - Silent Background Link & Route Preloader (Zero Visual Overlays)
 */
export default function UltraFastSpeedSuite() {
  // Silent universal instant link prefetch on hover, pointerdown, touchstart & focus
  useEffect(() => {
    scheduleIdlePrefetches();

    const handleLinkInteraction = (e) => {
      const target = e.target && typeof e.target.closest === 'function'
        ? e.target.closest('a, [data-nav-path]')
        : null;
      if (!target) return;

      const href = target.getAttribute('href') || target.getAttribute('data-nav-path');
      if (!href) return;

      // Only prefetch internal app routes
      if (href.startsWith('/') && !href.startsWith('//') && !href.startsWith('/#')) {
        preloadRoutePath(href);
      }
    };

    document.addEventListener('pointerdown', handleLinkInteraction, { passive: true, capture: true });
    document.addEventListener('touchstart', handleLinkInteraction, { passive: true, capture: true });
    document.addEventListener('mouseover', handleLinkInteraction, { passive: true });
    document.addEventListener('focusin', handleLinkInteraction, { passive: true });

    return () => {
      document.removeEventListener('pointerdown', handleLinkInteraction, { capture: true });
      document.removeEventListener('touchstart', handleLinkInteraction, { capture: true });
      document.removeEventListener('mouseover', handleLinkInteraction);
      document.removeEventListener('focusin', handleLinkInteraction);
    };
  }, []);

  return null;
}
