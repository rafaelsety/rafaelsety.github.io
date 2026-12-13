import { HERO_LOOP_VIDEO, HERO_STICKERS, SITE } from '../data/portfolio';
import './Hero.css';

const prefersReducedMotion = () =>
  typeof window !== 'undefined' &&
  window.matchMedia('(prefers-reduced-motion: reduce)').matches;

function Hero() {
  const autoPlay = !prefersReducedMotion();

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

      <div className="hero-stickers" aria-hidden="true">
        {HERO_STICKERS.map((sticker) => (
          <img
            key={sticker.id}
            src={sticker.src}
            alt=""
            className={`slap-sticker hero-sticker hero-sticker--${sticker.slot}`}
          />
        ))}
        <div className="hero-loop-badge slap-sticker">
          <video
            src={HERO_LOOP_VIDEO}
            autoPlay={autoPlay}
            loop
            muted
            playsInline
          />
        </div>
      </div>
    </section>
  );
}

export default Hero;
