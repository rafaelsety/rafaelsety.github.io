import { useEffect, useRef, useState } from 'react';
import { SITE } from '../data/portfolio';
import './Navbar.css';

const NAV_ICONS = {
  home: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M3 10.5 12 3l9 7.5" />
      <path d="M5.5 9.5V20h13V9.5" />
    </svg>
  ),
  projects: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <rect x="3" y="3" width="7.5" height="7.5" rx="1.5" />
      <rect x="13.5" y="3" width="7.5" height="7.5" rx="1.5" />
      <rect x="3" y="13.5" width="7.5" height="7.5" rx="1.5" />
      <rect x="13.5" y="13.5" width="7.5" height="7.5" rx="1.5" />
    </svg>
  ),
  background: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <rect x="3" y="7" width="18" height="13" rx="2" />
      <path d="M8.5 7V5a1.5 1.5 0 0 1 1.5-1.5h4A1.5 1.5 0 0 1 15.5 5v2" />
    </svg>
  ),
  tools: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M14.7 6.3a4 4 0 0 0-5.4 5.4L4 17l3 3 5.3-5.3a4 4 0 0 0 5.4-5.4l-2.3 2.3-2.6-2.6 1.9-2.7Z" />
    </svg>
  ),
  contact: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <rect x="3" y="5" width="18" height="14" rx="2" />
      <path d="m4 7 8 6 8-6" />
    </svg>
  ),
};

function getInitialTheme() {
  if (typeof document !== 'undefined' && document.documentElement.dataset.theme) {
    return document.documentElement.dataset.theme;
  }
  return 'light';
}

function Navbar() {
  const navRef = useRef(null);
  const rippleTimerRef = useRef(0);
  const [theme, setTheme] = useState(getInitialTheme);
  const [ripple, setRipple] = useState(null);
  const [liftingForBrowserBar, setLiftingForBrowserBar] = useState(false);
  const isDark = theme === 'dark';

  // Keep mobile bottom dock clear of dynamic bottom browser bars (Chrome/Brave/Safari)
  useEffect(() => {
    const navEl = navRef.current;
    if (!navEl) return undefined;

    let lastScrollY = window.scrollY;
    let scrollTicking = false;

    const syncVisualViewport = () => {
      const vv = window.visualViewport;
      if (!vv || window.innerWidth > 1180) {
        navEl.style.setProperty('--dock-vv-offset', '0px');
        return;
      }
      const bottomInset = Math.max(0, window.innerHeight - (vv.height + vv.offsetTop));
      navEl.style.setProperty('--dock-vv-offset', `${Math.round(bottomInset)}px`);
    };

    const onScroll = () => {
      if (scrollTicking || window.innerWidth > 1180) return;
      scrollTicking = true;
      window.requestAnimationFrame(() => {
        const y = window.scrollY;
        const delta = y - lastScrollY;
        if (y <= 24) {
          setLiftingForBrowserBar(false);
        } else if (delta < -6) {
          setLiftingForBrowserBar(true);
        } else if (delta > 10) {
          setLiftingForBrowserBar(false);
        }
        lastScrollY = y;
        syncVisualViewport();
        scrollTicking = false;
      });
    };

    syncVisualViewport();
    const vv = window.visualViewport;
    if (vv) {
      vv.addEventListener('resize', syncVisualViewport);
      vv.addEventListener('scroll', syncVisualViewport);
    }
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', syncVisualViewport, { passive: true });

    return () => {
      if (vv) {
        vv.removeEventListener('resize', syncVisualViewport);
        vv.removeEventListener('scroll', syncVisualViewport);
      }
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', syncVisualViewport);
    };
  }, []);

  useEffect(
    () => () => {
      if (rippleTimerRef.current) window.clearTimeout(rippleTimerRef.current);
    },
    []
  );

  const applyTheme = (nextTheme) => {
    document.documentElement.dataset.theme = nextTheme;
    try {
      localStorage.setItem('theme', nextTheme);
    } catch {
      // Ignore storage access errors in restricted environments
    }
    setTheme(nextTheme);
  };

  const handleThemeToggle = (event) => {
    const nextTheme = isDark ? 'light' : 'dark';
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (reduceMotion) {
      applyTheme(nextTheme);
      return;
    }

    const rect = event.currentTarget.getBoundingClientRect();
    const x = rect.left + rect.width / 2;
    const y = rect.top + rect.height / 2;

    const useDesktopViewTransition =
      window.innerWidth > 768 &&
      window.matchMedia('(pointer: fine)').matches &&
      typeof document.startViewTransition === 'function';

    if (useDesktopViewTransition) {
      const maxRadius = Math.hypot(
        Math.max(x, window.innerWidth - x),
        Math.max(y, window.innerHeight - y)
      );

      const transition = document.startViewTransition(() => {
        applyTheme(nextTheme);
      });

      transition.ready
        .then(() => {
          document.documentElement.animate(
            {
              clipPath: [
                `circle(0px at ${x}px ${y}px)`,
                `circle(${maxRadius}px at ${x}px ${y}px)`,
              ],
            },
            {
              duration: 420,
              easing: 'cubic-bezier(0.22, 1, 0.36, 1)',
              pseudoElement: '::view-transition-new(root)',
            }
          );
        })
        .catch(() => {
          // Theme is already applied
        });
      return;
    }

    // Mobile & low-end device path: pure GPU-composited radial pulse (transform + opacity only)
    // avoids heavy full-DOM ViewTransition screenshot + clip-path rasterization.
    document.documentElement.classList.add('is-theme-switching');
    applyTheme(nextTheme);
    setRipple({ id: Date.now(), x, y, tone: nextTheme });

    if (rippleTimerRef.current) window.clearTimeout(rippleTimerRef.current);
    rippleTimerRef.current = window.setTimeout(() => {
      document.documentElement.classList.remove('is-theme-switching');
      setRipple(null);
    }, 360);
  };

  const toggleLabel = isDark ? 'Light mode' : 'Dark mode';

  return (
    <>
      {ripple && (
        <span
          key={ripple.id}
          className={`theme-gpu-ripple theme-gpu-ripple--${ripple.tone}`}
          style={{ left: `${ripple.x}px`, top: `${ripple.y}px` }}
          aria-hidden="true"
        />
      )}

      <nav
        ref={navRef}
        className={`dock-nav ${liftingForBrowserBar ? 'dock-nav--lifted' : ''}`}
        aria-label="Primary"
      >
        {SITE.nav.map((item) => (
          <a
            key={item.id}
            href={item.href}
            className="dock-item"
            aria-label={item.label}
          >
            <span className="dock-icon">{NAV_ICONS[item.id]}</span>
            <span className="dock-label" role="tooltip">
              {item.label}
            </span>
          </a>
        ))}

        <span className="dock-divider" aria-hidden="true" />

        <button
          type="button"
          className={`dock-item dock-theme-btn ${isDark ? 'is-dark' : 'is-light'}`}
          onClick={handleThemeToggle}
          aria-label={toggleLabel}
          aria-pressed={isDark}
        >
          <span className="dock-icon theme-icon-stage" aria-hidden="true">
            <svg
              className="theme-icon theme-icon--sun"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <circle cx="12" cy="12" r="4" />
              <path d="M12 2.5v2.2M12 19.3v2.2M4.9 4.9l1.6 1.6M17.5 17.5l1.6 1.6M2.5 12h2.2M19.3 12h2.2M4.9 19.1l1.6-1.6M17.5 6.5l1.6-1.6" />
            </svg>
            <svg
              className="theme-icon theme-icon--moon"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M20.5 14.2A8.5 8.5 0 1 1 9.8 3.5a6.8 6.8 0 0 0 10.7 10.7Z" />
            </svg>
          </span>
          <span className="dock-label" role="tooltip">
            {toggleLabel}
          </span>
        </button>
      </nav>
    </>
  );
}

export default Navbar;
