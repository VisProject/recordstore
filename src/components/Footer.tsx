import { useState, type FormEvent } from 'react';

export type FooterInfoTab = 'support' | 'faqs' | 'contact' | 'terms' | 'privacy';

interface FooterProps {
  onOpenInfo: (tab: FooterInfoTab) => void;
}

export function Footer({ onOpenInfo }: FooterProps) {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (event: FormEvent) => {
    event.preventDefault();
    if (!email.trim()) return;
    setSubscribed(true);
    setEmail('');
  };

  const socialLinks = [
    { name: 'TikTok', href: 'https://www.tiktok.com/@universalmusicindonesia', icon: '♪' },
    { name: 'Instagram', href: 'https://www.instagram.com/universalmusicindonesia/', icon: '◎' },
    { name: 'YouTube', href: 'https://www.youtube.com/@UniversalMusicIndonesia', icon: '▶' },
    { name: 'X', href: 'https://x.com/umusicindonesia', icon: '𝕏' },
    { name: 'Facebook', href: 'https://www.facebook.com/UniversalMusicIndonesia', icon: 'f' },
    { name: 'WhatsApp', href: '#support', icon: '✆', infoTab: 'contact' as FooterInfoTab },
  ];

  return (
    <footer className="site-footer">
      <div className="site-footer-inner">
        <div className="footer-top-grid">
          <div className="footer-newsletter">
            <h2 className="footer-heading">JOIN OUR LIST</h2>
            <p className="footer-subheading">
              SUBSCRIBE TO RECEIVE THE LATEST NEWS AND UPDATES
            </p>

            <form className="newsletter-form" onSubmit={handleSubscribe}>
              <label htmlFor="newsletter-email" className="visually-hidden">
                Email address
              </label>
              <input
                id="newsletter-email"
                type="email"
                inputMode="email"
                autoComplete="email"
                placeholder="Enter your email address"
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value);
                  if (subscribed) setSubscribed(false);
                }}
                required
              />
              <button type="submit">SUBSCRIBE</button>
            </form>
            {subscribed && (
              <p className="newsletter-confirm" role="status">
                Thank you for subscribing to Universal Music Indonesia Store updates.
              </p>
            )}

            <ul className="social-row" aria-label="Social media channels">
              {socialLinks.map((social) => (
                <li key={social.name}>
                  {social.infoTab ? (
                    <button
                      type="button"
                      className="social-circle-btn"
                      aria-label={social.name}
                      onClick={() => onOpenInfo(social.infoTab!)}
                    >
                      <span aria-hidden="true">{social.icon}</span>
                    </button>
                  ) : (
                    <a
                      href={social.href}
                      target="_blank"
                      rel="noreferrer"
                      className="social-circle-btn"
                      aria-label={social.name}
                    >
                      <span aria-hidden="true">{social.icon}</span>
                    </a>
                  )}
                </li>
              ))}
            </ul>
          </div>

          <nav className="footer-support-links" aria-label="Customer support">
            <ul>
              <li>
                <button type="button" onClick={() => onOpenInfo('support')}>
                  Support
                </button>
              </li>
              <li>
                <button type="button" onClick={() => onOpenInfo('faqs')}>
                  FAQs
                </button>
              </li>
              <li>
                <button type="button" onClick={() => onOpenInfo('contact')}>
                  Contact
                </button>
              </li>
            </ul>
          </nav>
        </div>

        <div className="footer-bottom-bar">
          <div className="footer-legal">
            <span>© Copyright 2026 Universal Music Group. All rights reserved.</span>
            <button type="button" onClick={() => onOpenInfo('terms')}>
              Terms of Service
            </button>
            <button type="button" onClick={() => onOpenInfo('privacy')}>
              Privacy Policy
            </button>
          </div>

          <div className="footer-umg-mark" aria-label="Universal Music Group">
            <svg viewBox="0 0 40 40" className="footer-globe-svg" aria-hidden="true">
              <circle cx="20" cy="18" r="12" fill="none" stroke="currentColor" strokeWidth="1.3" />
              <ellipse cx="20" cy="18" rx="5.5" ry="12" fill="none" stroke="currentColor" strokeWidth="1.2" />
              <line x1="8" y1="18" x2="32" y2="18" stroke="currentColor" strokeWidth="1.2" />
              <path d="M10,12 Q20,14.5 30,12" fill="none" stroke="currentColor" strokeWidth="1" />
              <path d="M10,24 Q20,21.5 30,24" fill="none" stroke="currentColor" strokeWidth="1" />
            </svg>
            <span>UNIVERSAL MUSIC GROUP</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
