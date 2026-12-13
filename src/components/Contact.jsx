import { FiInstagram, FiLinkedin, FiMail } from 'react-icons/fi';
import { SiGithub } from 'react-icons/si';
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
            <a
              href={`mailto:${CONTACT.email}`}
              className="contact-link contact-link--primary"
            >
              <FiMail className="contact-link-icon" aria-hidden="true" />
              <span>{CONTACT.email}</span>
            </a>
            <a
              href={CONTACT.github}
              target="_blank"
              rel="noopener noreferrer"
              className="contact-link"
            >
              <SiGithub className="contact-link-icon" aria-hidden="true" />
              <span>GitHub</span>
              <span className="contact-link-arrow" aria-hidden="true">↗</span>
            </a>
            <a
              href={CONTACT.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="contact-link"
            >
              <FiLinkedin className="contact-link-icon" aria-hidden="true" />
              <span>LinkedIn</span>
              <span className="contact-link-arrow" aria-hidden="true">↗</span>
            </a>
            <a
              href={CONTACT.instagram}
              target="_blank"
              rel="noopener noreferrer"
              className="contact-link"
            >
              <FiInstagram className="contact-link-icon" aria-hidden="true" />
              <span>Instagram</span>
              <span className="contact-link-arrow" aria-hidden="true">↗</span>
            </a>
          </div>
        </div>

        <img
          src={CONTACT.avatarSticker}
          alt="Rafael Setyadin avatar"
          loading="lazy"
          className="slap-sticker contact-avatar"
        />
      </div>

      <div className="contact-meta">
        <span>{SITE.fullName}</span>
        <span>{SITE.location}</span>
      </div>
    </footer>
  );
}

export default Contact;
