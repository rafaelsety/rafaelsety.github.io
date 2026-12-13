import { useEffect, useState } from 'react';
import './NetworkStatus.css';

function NetworkStatus() {
  const [showBar, setShowBar] = useState(false);
  const [barDone, setBarDone] = useState(false);
  const [isOffline, setIsOffline] = useState(
    () => typeof navigator !== 'undefined' && navigator.onLine === false
  );
  const [isSlowLoad, setIsSlowLoad] = useState(false);

  useEffect(() => {
    const onOffline = () => setIsOffline(true);
    const onOnline = () => setIsOffline(false);

    window.addEventListener('offline', onOffline);
    window.addEventListener('online', onOnline);

    if (document.readyState === 'complete') {
      return () => {
        window.removeEventListener('offline', onOffline);
        window.removeEventListener('online', onOnline);
      };
    }

    let hideTimer = 0;
    // Only show progress bar if full page load takes > 180ms (zero flicker on fast networks)
    const showTimer = window.setTimeout(() => {
      if (document.readyState !== 'complete') {
        setShowBar(true);
      }
    }, 180);

    // If still loading after 5s, let the visitor know the connection is slow
    const slowTimer = window.setTimeout(() => {
      if (document.readyState !== 'complete') {
        setIsSlowLoad(true);
      }
    }, 5000);

    const finishLoading = () => {
      window.clearTimeout(showTimer);
      window.clearTimeout(slowTimer);
      setIsSlowLoad(false);
      setBarDone(true);
      hideTimer = window.setTimeout(() => {
        setShowBar(false);
      }, 320);
    };

    window.addEventListener('load', finishLoading, { once: true });

    return () => {
      window.removeEventListener('offline', onOffline);
      window.removeEventListener('online', onOnline);
      window.removeEventListener('load', finishLoading);
      window.clearTimeout(showTimer);
      window.clearTimeout(slowTimer);
      window.clearTimeout(hideTimer);
    };
  }, []);

  const showBanner = isOffline || isSlowLoad;

  return (
    <>
      {showBar && (
        <div
          className={`net-progress ${barDone ? 'is-done' : ''}`}
          role="progressbar"
          aria-label="Loading page assets"
          aria-busy={!barDone}
        >
          <span className="net-progress-bar" />
        </div>
      )}

      {showBanner && (
        <div className="net-banner" role="status" aria-live="polite">
          <span className="net-banner-dot" aria-hidden="true" />
          <span className="net-banner-text">
            {isOffline
              ? 'Connection offline — some assets may not load.'
              : 'Slow connection — still loading assets...'}
          </span>
          <button
            type="button"
            className="net-banner-btn"
            onClick={() => window.location.reload()}
          >
            Reload
          </button>
        </div>
      )}
    </>
  );
}

export default NetworkStatus;

