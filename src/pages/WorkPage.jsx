import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import ContactModal from '../components/ContactModal';
import { WORK_TRACKS, WORK_PROCESS } from '../data/work';
import { GITHUB_PROFILE_URL } from '../data/projects';

export default function WorkPage() {
  const navigate = useNavigate();
  const [isContactOpen, setIsContactOpen] = useState(false);
  const [modalCategory, setModalCategory] = useState('VENTURE');

  const openBriefFor = (categoryId) => {
    setModalCategory(categoryId);
    setIsContactOpen(true);
  };

  return (
    <div className="subpage-root">
      <div className="editorial-shell">
        {/* Sticky Top Bar */}
        <header className="subpage-header">
          <div className="subpage-header-left">
            <button
              type="button"
              className="pill-control"
              onClick={() => navigate('/')}
            >
              ← HOME
            </button>
            <button
              type="button"
              className="subpage-brand-btn"
              onClick={() => navigate('/')}
            >
              Mo Movahed
            </button>
          </div>

          <div className="subpage-header-right">
            <button
              type="button"
              className="pill-control"
              onClick={() => navigate('/portfolio')}
            >
              Portfolio
            </button>
            <button
              type="button"
              className="pill-control"
              onClick={() => navigate('/projects')}
            >
              Projects
            </button>
            <button
              type="button"
              className="pill-control is-active"
              onClick={() => navigate('/work')}
            >
              Work
            </button>
            <button
              type="button"
              className="pill-control is-accent"
              onClick={() => openBriefFor('VENTURE')}
            >
              Open Brief →
            </button>
          </div>
        </header>

        {/* Warm Editorial Paper Hero */}
        <section className="work-hero-paper">
          <div className="work-hero-inner">
            <div className="work-hero-kicker">
              03 // ENTREPRENEUR &amp; COMMISSIONS · GLASGOW &amp; WORLDWIDE
            </div>
            <h1 className="editorial-serif work-hero-title">
              Let&apos;s build something worth remembering.
            </h1>
            <p className="work-hero-lead">
              Whether you are commissioning a wedding or commercial shoot, launching a new venture,
              or looking for a creative-technical partner, pick the track that fits and send a
              direct brief.
            </p>
            <div className="work-hero-actions">
              <button
                type="button"
                className="work-primary-btn"
                onClick={() => openBriefFor('VENTURE')}
              >
                Start a Project Brief →
              </button>
              <a href="mailto:hello@momovahed.com" className="work-secondary-link">
                hello@momovahed.com
              </a>
            </div>
          </div>
        </section>

        {/* Three Collaboration Tracks */}
        <section className="work-tracks-grid" aria-label="Ways to work together">
          {WORK_TRACKS.map((track) => (
            <article
              key={track.id}
              className={`work-track-card ${track.featured ? 'is-featured' : ''}`}
            >
              <div className="work-track-top">
                <span className="project-number">
                  {track.number} // {track.kicker}
                </span>
              </div>

              <h2 className="editorial-serif work-track-title">{track.title}</h2>
              <p className="work-track-desc">{track.description}</p>

              <ul className="project-highlights">
                {track.deliverables.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>

              <div className="work-track-footer">
                <button
                  type="button"
                  className={track.featured ? 'pill-control is-accent' : 'pill-control'}
                  onClick={() => openBriefFor(track.id)}
                >
                  {track.ctaLabel}
                </button>
              </div>
            </article>
          ))}
        </section>

        {/* Simple 3-Step Working Process */}
        <section className="work-process-section">
          <div className="subpage-kicker" style={{ marginBottom: '18px' }}>
            HOW WE WORK TOGETHER
          </div>
          <div className="work-process-grid">
            {WORK_PROCESS.map((item) => (
              <div key={item.step} className="work-process-step">
                <div className="work-step-num">{item.step}</div>
                <h3 className="editorial-serif work-step-title">{item.title}</h3>
                <p className="work-step-detail">{item.detail}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Direct Contact Strip */}
        <section className="subpage-cta-strip">
          <div>
            <div className="subpage-kicker">DIRECT CHANNELS</div>
            <div className="work-direct-links">
              <a href="mailto:hello@momovahed.com">HELLO@MOMOVAHED.COM</a>
              <span>·</span>
              <a href={GITHUB_PROFILE_URL} target="_blank" rel="noreferrer">
                GITHUB.COM/MAJESTICGARDEN ↗
              </a>
              <span>·</span>
              <span>GLASGOW, SCOTLAND</span>
            </div>
          </div>

          <div className="subpage-cta-actions">
            <button
              type="button"
              className="portfolio-link-btn"
              onClick={() => openBriefFor('VENTURE')}
            >
              Send Direct Brief →
            </button>
          </div>
        </section>
      </div>

      <ContactModal
        isOpen={isContactOpen}
        onClose={() => setIsContactOpen(false)}
        defaultCategory={modalCategory}
      />
    </div>
  );
}
