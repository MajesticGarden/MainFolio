import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import ContactModal from '../components/ContactModal';
import { PROJECTS, GITHUB_PROFILE_URL } from '../data/projects';
import galleryImages from '../data/gallery';

const HERO_PHOTO =
  galleryImages.find((img) => /DSC_0124|Movahed-Street|DSC_1906/i.test(img.file))?.file ||
  galleryImages[0]?.file ||
  'DSC_0124.jpg';

export default function HomeGateway() {
  const navigate = useNavigate();
  const [hoveredPillar, setHoveredPillar] = useState(null);
  const [isContactOpen, setIsContactOpen] = useState(false);
  const [glasgowTime, setGlasgowTime] = useState('');

  useEffect(() => {
    const updateClock = () => {
      try {
        const formatted = new Intl.DateTimeFormat('en-GB', {
          timeZone: 'Europe/London',
          hour: '2-digit',
          minute: '2-digit',
          second: '2-digit',
          hour12: false,
        }).format(new Date());
        setGlasgowTime(formatted);
      } catch {
        setGlasgowTime('');
      }
    };
    updateClock();
    const id = setInterval(updateClock, 1000);
    return () => clearInterval(id);
  }, []);

  const featuredProjects = PROJECTS.slice(0, 4);

  return (
    <div className="gateway-root">
      {/* Top Architectural Bar */}
      <header className="gateway-header">
        <div className="gateway-brand">
          <span className="gateway-brand-name">Mo Movahed</span>
          <span className="gateway-brand-meta">
            <span className="gateway-live-dot" aria-hidden="true" />
            GLASGOW, UK {glasgowTime ? `· ${glasgowTime}` : ''}
          </span>
        </div>

        <nav className="gateway-nav" aria-label="Primary Gateway Navigation">
          <button type="button" className="gateway-nav-link" onClick={() => navigate('/portfolio')}>
            Portfolio
          </button>
          <button type="button" className="gateway-nav-link" onClick={() => navigate('/projects')}>
            Projects
          </button>
          <button type="button" className="gateway-nav-link" onClick={() => navigate('/work')}>
            Work
          </button>
          <button
            type="button"
            className="gateway-nav-cta"
            onClick={() => setIsContactOpen(true)}
          >
            Inquire →
          </button>
        </nav>
      </header>

      {/* Option A: Three-Pillar Triptych Gate */}
      <main className="triptych-stage" aria-label="Choose your path">
        {/* PILLAR 01 — PHOTOGRAPHER */}
        <section
          className={`triptych-pillar pillar-photo ${
            hoveredPillar === 'photo'
              ? 'is-expanded'
              : hoveredPillar
              ? 'is-compressed'
              : ''
          }`}
          onMouseEnter={() => setHoveredPillar('photo')}
          onMouseLeave={() => setHoveredPillar(null)}
          onClick={() => navigate('/portfolio')}
          role="link"
          tabIndex={0}
          onKeyDown={(e) => {
            if (e.key === 'Enter' || e.key === ' ') {
              e.preventDefault();
              navigate('/portfolio');
            }
          }}
        >
          <img
            src={`/thumbs/${encodeURIComponent(HERO_PHOTO)}`}
            alt="Mo Movahed photography preview"
            className="pillar-photo-bg"
            onError={(e) => {
              if (!e.currentTarget.dataset.retried) {
                e.currentTarget.dataset.retried = 'true';
                e.currentTarget.src = `/gallery/${encodeURIComponent(HERO_PHOTO)}`;
              }
            }}
          />
          <div className="pillar-photo-scrim" aria-hidden="true" />

          <div className="pillar-content">
            <div className="pillar-top">
              <span className="pillar-index">01 // PHOTOGRAPHER</span>
              <span className="pillar-tag">{galleryImages.length} PLATES</span>
            </div>

            <div className="pillar-body">
              <h1 className="pillar-title">
                Photography
                <br />
                <em>&amp; Cinema</em>
              </h1>
              <p className="pillar-copy">
                Documentary weddings, stark editorial portraits, and architectural street studies
                across Scotland and worldwide.
              </p>

              <div
                className="pillar-sublinks"
                onClick={(e) => e.stopPropagation()}
              >
                <button type="button" onClick={() => navigate('/weddings')}>
                  Weddings
                </button>
                <button type="button" onClick={() => navigate('/portraits')}>
                  Portraits
                </button>
                <button type="button" onClick={() => navigate('/street')}>
                  Street
                </button>
                <button type="button" onClick={() => navigate('/gallery')}>
                  Monograph
                </button>
              </div>
            </div>

            <div className="pillar-footer">
              <span className="pillar-cta">ENTER PORTFOLIO CANVAS</span>
              <span className="pillar-arrow" aria-hidden="true">→</span>
            </div>
          </div>
        </section>

        {/* PILLAR 02 — TECH HOBBYIST */}
        <section
          className={`triptych-pillar pillar-tech ${
            hoveredPillar === 'tech'
              ? 'is-expanded'
              : hoveredPillar
              ? 'is-compressed'
              : ''
          }`}
          onMouseEnter={() => setHoveredPillar('tech')}
          onMouseLeave={() => setHoveredPillar(null)}
          onClick={() => navigate('/projects')}
          role="link"
          tabIndex={0}
          onKeyDown={(e) => {
            if (e.key === 'Enter' || e.key === ' ') {
              e.preventDefault();
              navigate('/projects');
            }
          }}
        >
          <div className="pillar-tech-grid" aria-hidden="true" />

          <div className="pillar-content">
            <div className="pillar-top">
              <span className="pillar-index">02 // TECH HOBBYIST</span>
              <span className="pillar-tag">{PROJECTS.length} BUILDS</span>
            </div>

            <div className="pillar-body">
              <h2 className="pillar-title">
                Current
                <br />
                <em>Projects</em>
              </h2>
              <p className="pillar-copy">
                Native macOS photography tools built with Swift, Metal &amp; Vision AI, alongside a
                self-hosted Proxmox private cloud homelab.
              </p>

              <ul className="pillar-project-preview" aria-label="Featured builds">
                {featuredProjects.map((project) => (
                  <li key={project.id}>
                    <span className="preview-name">{project.title}</span>
                    <span className="preview-status">{project.status}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="pillar-footer">
              <span className="pillar-cta">EXPLORE WORKSHOP</span>
              <span className="pillar-arrow" aria-hidden="true">→</span>
            </div>
          </div>
        </section>

        {/* PILLAR 03 — ENTREPRENEUR / WORK */}
        <section
          className={`triptych-pillar pillar-work ${
            hoveredPillar === 'work'
              ? 'is-expanded'
              : hoveredPillar
              ? 'is-compressed'
              : ''
          }`}
          onMouseEnter={() => setHoveredPillar('work')}
          onMouseLeave={() => setHoveredPillar(null)}
          onClick={() => navigate('/work')}
          role="link"
          tabIndex={0}
          onKeyDown={(e) => {
            if (e.key === 'Enter' || e.key === ' ') {
              e.preventDefault();
              navigate('/work');
            }
          }}
        >
          <div className="pillar-content">
            <div className="pillar-top">
              <span className="pillar-index">03 // ENTREPRENEUR</span>
              <span className="pillar-tag">OPEN FOR 2026–27</span>
            </div>

            <div className="pillar-body">
              <h2 className="pillar-title">
                Work
                <br />
                <em>With Me</em>
              </h2>
              <p className="pillar-copy">
                Looking to collaborate on a venture, commission a shoot, or build a product
                together? Start a conversation directly.
              </p>

              <div className="pillar-work-pillars">
                <span>Ventures &amp; Product</span>
                <span>Commercial Direction</span>
                <span>Weddings &amp; Portraits</span>
              </div>

              <div
                className="pillar-direct-action"
                onClick={(e) => e.stopPropagation()}
              >
                <button
                  type="button"
                  className="pillar-paper-btn"
                  onClick={() => setIsContactOpen(true)}
                >
                  Open Quick Brief ↗
                </button>
              </div>
            </div>

            <div className="pillar-footer">
              <span className="pillar-cta">GET IN TOUCH</span>
              <span className="pillar-arrow" aria-hidden="true">→</span>
            </div>
          </div>
        </section>
      </main>

      {/* Bottom Telemetry Strip */}
      <footer className="gateway-footer">
        <div className="gateway-footer-left">
          <span>55.8642° N, 4.2518° W</span>
          <span className="gateway-sep">·</span>
          <span>PHOTOGRAPHER · TECH HOBBYIST · ENTREPRENEUR</span>
        </div>
        <div className="gateway-footer-right">
          <a href={GITHUB_PROFILE_URL} target="_blank" rel="noreferrer">
            GITHUB ↗
          </a>
          <span className="gateway-sep">·</span>
          <a href="mailto:hello@momovahed.com">HELLO@MOMOVAHED.COM</a>
        </div>
      </footer>

      <ContactModal
        isOpen={isContactOpen}
        onClose={() => setIsContactOpen(false)}
        defaultCategory="VENTURE"
      />
    </div>
  );
}
