import { DOODLES } from '../data/portfolio';
import './Doodles.css';

const prefersReducedMotion = () =>
  typeof window !== 'undefined' &&
  window.matchMedia('(prefers-reduced-motion: reduce)').matches;

function Doodles() {
  const autoPlay = !prefersReducedMotion();

  return (
    <section id="doodles" className="section-block doodles" aria-label="Doodles">
      <div className="section-header">
        <span className="section-eyebrow">Doodles</span>
      </div>

      <div className="doodles-strip">
        {DOODLES.map((item) => (
          <figure
            key={item.id}
            className={`doodle-tile ${
              item.type === 'sticker' ? 'doodle-tile--sticker' : ''
            }`}
            style={{ '--tile-tilt': `${item.tilt}deg` }}
          >
            {item.type === 'video' ? (
              <video
                src={item.src}
                autoPlay={autoPlay}
                loop
                muted
                playsInline
                aria-label={item.alt}
              />
            ) : (
              <img
                src={item.src}
                alt={item.alt}
                loading="lazy"
                className={item.type === 'sticker' ? 'slap-sticker' : ''}
              />
            )}
          </figure>
        ))}
      </div>
    </section>
  );
}

export default Doodles;

