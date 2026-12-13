import { useEffect, useRef } from 'react';
import { HERO_PROFILE_PHOTO, HERO_STICKERS, SITE } from '../data/portfolio';
import './Hero.css';

function Hero() {
  const stickersRef = useRef(null);

  useEffect(() => {
    const el = stickersRef.current;
    if (!el) return undefined;

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      el.style.setProperty('--spread', '0');
      return undefined;
    }

    let current = Math.min(Math.max(window.scrollY / 360, 0), 1);
    let target = current;
    let rafId = 0;

    el.style.setProperty('--spread', current.toFixed(4));

    const tick = () => {
      const diff = target - current;
      if (Math.abs(diff) < 0.0008) {
        current = target;
        el.style.setProperty('--spread', current.toFixed(4));
        rafId = 0;
        return;
      }

      // Exponential ease-out damping: quick response on scroll, silky slow settle on stop
      current += diff * 0.085;
      el.style.setProperty('--spread', current.toFixed(4));
      rafId = window.requestAnimationFrame(tick);
    };

    const onScroll = () => {
      target = Math.min(Math.max(window.scrollY / 360, 0), 1);
      if (!rafId) {
        rafId = window.requestAnimationFrame(tick);
      }
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <section id="top" className="hero">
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

      <div className="hero-stickers" ref={stickersRef}>
        {HERO_STICKERS.map((sticker) => (
          <img
            key={sticker.id}
            src={sticker.src}
            alt=""
            aria-hidden="true"
            className={`slap-sticker hero-sticker hero-sticker--${sticker.slot}`}
          />
        ))}
        <figure className="hero-polaroid">
          <img
            src={HERO_PROFILE_PHOTO.src}
            alt={HERO_PROFILE_PHOTO.alt}
          />
        </figure>
      </div>
    </section>
  );
}

export default Hero;
