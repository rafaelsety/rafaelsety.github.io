import { useEffect, useRef, useState } from 'react';
import { HERO_PROFILE_PHOTO, HERO_STICKERS, SITE } from '../data/portfolio';
import './Hero.css';

// Per-slot spread vectors (dx, dy, baseRot, deltaRot) driven directly on GPU transform
// to avoid per-frame CSS custom-property style recalculation on low-end mobile devices.
const STICKER_MOTION = {
  'top-left': { dx: -48, dy: -38, rot: -3, drot: -4.5 },
  'top-right': { dx: 48, dy: -34, rot: 3, drot: 4.5 },
  'mid-left': { dx: -54, dy: 18, rot: 2.5, drot: 3.5 },
  'bottom-center': { dx: -8, dy: 46, rot: -2, drot: -3 },
  'bottom-right': { dx: 50, dy: 38, rot: 3.5, drot: 4.5 },
};

function Hero() {
  const heroRef = useRef(null);
  const polaroidImgRef = useRef(null);
  const stickerElsRef = useRef([]);
  const loadedIdsRef = useRef(new Set());
  const [stickersReady, setStickersReady] = useState(false);
  const [polaroidReady, setPolaroidReady] = useState(false);
  const [showCollageLoader, setShowCollageLoader] = useState(false);

  // Reveal all 5 stickers smoothly together once decoded (with a safe timeout for slow 3G/2G)
  useEffect(() => {
    const polaroidImg = polaroidImgRef.current;
    if (polaroidImg && polaroidImg.complete && polaroidImg.naturalWidth > 0) {
      setPolaroidReady(true);
    }

    const imgs = stickerElsRef.current.filter(Boolean);
    imgs.forEach((img, idx) => {
      if (img.complete && img.naturalWidth > 0) {
        loadedIdsRef.current.add(HERO_STICKERS[idx]?.id);
      }
    });
    if (loadedIdsRef.current.size >= HERO_STICKERS.length) {
      setStickersReady(true);
      return undefined;
    }

    // Only display the subtle collage loading pill if stickers take > 220ms (no flash on fast internet)
    const loaderTimer = window.setTimeout(() => {
      if (loadedIdsRef.current.size < HERO_STICKERS.length) {
        setShowCollageLoader(true);
      }
    }, 220);

    const fallbackTimer = window.setTimeout(() => {
      setStickersReady(true);
      setShowCollageLoader(false);
    }, 1800);

    return () => {
      window.clearTimeout(loaderTimer);
      window.clearTimeout(fallbackTimer);
    };
  }, []);

  const handleStickerLoad = (id) => {
    loadedIdsRef.current.add(id);
    if (loadedIdsRef.current.size >= HERO_STICKERS.length) {
      setStickersReady(true);
      setShowCollageLoader(false);
    }
  };

  useEffect(() => {
    const section = heroRef.current;
    if (!section) return undefined;

    const applyTransforms = (spread) => {
      const scale = window.innerWidth <= 900 ? 0.36 : 1;
      for (let i = 0; i < HERO_STICKERS.length; i += 1) {
        const img = stickerElsRef.current[i];
        if (!img) continue;
        const m = STICKER_MOTION[HERO_STICKERS[i].slot];
        if (!m) continue;
        const tx = (m.dx * spread * scale).toFixed(2);
        const ty = (m.dy * spread * scale).toFixed(2);
        const rot = (m.rot + m.drot * spread).toFixed(2);
        img.style.transform = `translate3d(${tx}px, ${ty}px, 0) rotate(${rot}deg)`;
      }
    };

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      applyTransforms(0);
      return undefined;
    }

    let current = Math.min(Math.max(window.scrollY / 360, 0), 1);
    let target = current;
    let rafId = 0;
    let inView = true;

    applyTransforms(current);

    const tick = () => {
      if (!inView) {
        rafId = 0;
        return;
      }

      const diff = target - current;
      if (Math.abs(diff) < 0.001) {
        current = target;
        applyTransforms(current);
        rafId = 0;
        return;
      }

      // Exponential ease-out damping: quick response on scroll, silky slow settle on stop
      current += diff * 0.095;
      applyTransforms(current);
      rafId = window.requestAnimationFrame(tick);
    };

    const onScroll = () => {
      if (!inView) return;
      target = Math.min(Math.max(window.scrollY / 360, 0), 1);
      if (!rafId) {
        rafId = window.requestAnimationFrame(tick);
      }
    };

    const onResize = () => {
      applyTransforms(current);
    };

    let observer;
    if (typeof window.IntersectionObserver === 'function') {
      observer = new IntersectionObserver(
        (entries) => {
          inView = Boolean(entries[0]?.isIntersecting);
          if (inView) {
            target = Math.min(Math.max(window.scrollY / 360, 0), 1);
            if (!rafId && Math.abs(target - current) >= 0.001) {
              rafId = window.requestAnimationFrame(tick);
            }
          } else if (rafId) {
            window.cancelAnimationFrame(rafId);
            rafId = 0;
          }
        },
        { rootMargin: '120px 0px' }
      );
      observer.observe(section);
    }

    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onResize, { passive: true });

    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onResize);
      if (observer) observer.disconnect();
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <section id="top" className="hero" ref={heroRef}>
      <div className="hero-content">
        <span className="hero-location">{SITE.location}</span>
        <h1 className="hero-title">{SITE.name}</h1>
        <p className="hero-tagline">{SITE.tagline}</p>
        <div className="hero-actions">
          <a href="#projects" className="hero-btn-primary">
            View projects
          </a>
          <a href="#contact" className="hero-btn-secondary">
            Say hello
          </a>
        </div>
      </div>

      <div className={`hero-stickers ${stickersReady ? 'is-ready' : ''}`}>
        {HERO_STICKERS.map((sticker, idx) => (
          <img
            key={sticker.id}
            ref={(node) => {
              stickerElsRef.current[idx] = node;
            }}
            src={sticker.src}
            alt=""
            aria-hidden="true"
            loading="eager"
            decoding="async"
            fetchPriority="high"
            onLoad={() => handleStickerLoad(sticker.id)}
            onError={() => handleStickerLoad(sticker.id)}
            className={`slap-sticker hero-sticker hero-sticker--${sticker.slot}`}
          />
        ))}
        <figure className={`hero-polaroid ${polaroidReady ? 'is-loaded' : 'is-loading'}`}>
          <div className="hero-polaroid-frame">
            <img
              ref={polaroidImgRef}
              src={HERO_PROFILE_PHOTO.src}
              alt={HERO_PROFILE_PHOTO.alt}
              width="384"
              height="384"
              loading="eager"
              decoding="async"
              fetchPriority="high"
              onLoad={() => setPolaroidReady(true)}
              onError={() => setPolaroidReady(true)}
            />
          </div>
        </figure>
        {showCollageLoader && !stickersReady && (
          <div className="hero-loader-pill" role="status" aria-live="polite">
            <span className="hero-loader-dots" aria-hidden="true">
              <span />
              <span />
              <span />
            </span>
            <span>Loading visuals...</span>
          </div>
        )}
      </div>
    </section>
  );
}

export default Hero;
