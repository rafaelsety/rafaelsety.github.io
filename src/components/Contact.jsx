import { CONTACT, SITE } from '../data/portfolio';
import './Contact.css';

function Contact() {
  return (
    <footer id="contact" className="section-block contact">
      <div className="contact-inner">
        <div className="contact-copy">
          <span className="section-eyebrow">Contact</span>
          <p className="contact-note">{CONTACT.note}</p>

          <div className="contact-links">
            <a href={`mailto:${CONTACT.email}`} className="contact-link">
              {CONTACT.email}
            </a>
            <a
              href={CONTACT.github}
              target="_blank"
              rel="noopener noreferrer"
              className="contact-link"
            >
              GitHub ↗
            </a>
            <a
              href={CONTACT.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="contact-link"
            >
              LinkedIn ↗
            </a>
          </div>
        </div>

        <img
          src={CONTACT.avatarSticker}
          alt="Hand-drawn smiling avatar sticker"
          loading="lazy"
          className="slap-sticker contact-avatar"
        />
      </div>

      <div className="contact-meta">
        <span>{SITE.name}</span>
        <span>{SITE.location}</span>
      </div>
    </footer>
  );
}

export default Contact;
