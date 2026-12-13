import React, { useState, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import ContactModal from '../components/ContactModal';
import {
  PROJECTS,
  PROJECT_CATEGORIES,
  GITHUB_PROFILE_URL,
} from '../data/projects';

export default function ProjectsPage() {
  const navigate = useNavigate();
  const [category, setCategory] = useState('ALL');
  const [isContactOpen, setIsContactOpen] = useState(false);

  const filteredProjects = useMemo(() => {
    if (category === 'ALL') return PROJECTS;
    return PROJECTS.filter((p) => p.category === category);
  }, [category]);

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
              className="pill-control is-active"
              onClick={() => navigate('/projects')}
            >
              Projects
            </button>
            <button
              type="button"
              className="pill-control"
              onClick={() => navigate('/work')}
            >
              Work
            </button>
            <a
              href={GITHUB_PROFILE_URL}
              target="_blank"
              rel="noreferrer"
              className="pill-control is-accent"
              style={{ textDecoration: 'none' }}
            >
              GitHub ↗
            </a>
          </div>
        </header>

        {/* Hero */}
        <section className="subpage-hero">
          <div className="subpage-hero-copy">
            <div className="subpage-kicker">02 // TECH HOBBYIST &amp; WORKSHOP</div>
            <h1 className="editorial-serif subpage-title">
              Native macOS tools, on-device AI, and self-hosted infrastructure.
            </h1>
            <p className="subpage-lead">
              A live index of what I am building on GitHub—mostly Apple Silicon photography software
              in Swift &amp; Metal, paired with a Proxmox private cloud homelab and custom web tools.
            </p>
          </div>

          <div className="subpage-filters" role="tablist" aria-label="Filter projects">
            {PROJECT_CATEGORIES.map((cat) => {
              const count =
                cat.id === 'ALL'
                  ? PROJECTS.length
                  : PROJECTS.filter((p) => p.category === cat.id).length;
              return (
                <button
                  key={cat.id}
                  type="button"
                  role="tab"
                  aria-selected={category === cat.id}
                  className={`pill-control ${category === cat.id ? 'is-active' : ''}`}
                  onClick={() => setCategory(cat.id)}
                >
                  {cat.label} [{count}]
                </button>
              );
            })}
          </div>
        </section>

        {/* Projects Architectural Grid */}
        <section className="projects-grid" aria-label="Current projects">
          {filteredProjects.map((project) => (
            <article key={project.id} className="project-card">
              <div className="project-card-top">
                <span className="project-number">{project.number} // {project.year}</span>
                <span
                  className={`project-status ${
                    project.statusTone === 'accent' ? 'is-accent' : ''
                  }`}
                >
                  {project.status}
                </span>
              </div>

              <h2 className="editorial-serif project-card-title">{project.title}</h2>
              <p className="project-card-summary">{project.summary}</p>

              <ul className="project-highlights">
                {project.highlights.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>

              <div className="project-stack">
                {project.stack.map((tech) => (
                  <span key={tech} className="stack-chip">
                    {tech}
                  </span>
                ))}
              </div>

              <div className="project-card-footer">
                {project.links.length > 0 && (
                  <div className="project-links">
                    {project.links.map((link) =>
                      link.to ? (
                        <button
                          key={link.label}
                          type="button"
                          className="project-link-btn"
                          onClick={() => navigate(link.to)}
                        >
                          {link.label}
                        </button>
                      ) : (
                        <a
                          key={link.label}
                          href={link.href}
                          target="_blank"
                          rel="noreferrer"
                          className="project-link-btn"
                        >
                          {link.label}
                        </a>
                      )
                    )}
                  </div>
                )}

                {project.visibilityNote && (
                  <span className="project-visibility">{project.visibilityNote}</span>
                )}
              </div>
            </article>
          ))}
        </section>

        {/* Collaboration Strip */}
        <section className="subpage-cta-strip">
          <div>
            <div className="subpage-kicker">TECHNICAL COLLABORATION</div>
            <h2 className="editorial-serif" style={{ fontSize: 'clamp(28px, 3.6vw, 44px)' }}>
              Want to collaborate on a build or test an early macOS beta?
            </h2>
          </div>
          <div className="subpage-cta-actions">
            <button
              type="button"
              className="portfolio-link-btn"
              onClick={() => setIsContactOpen(true)}
            >
              Get In Touch →
            </button>
            <button
              type="button"
              className="pill-control"
              onClick={() => navigate('/work')}
            >
              See Work Tracks
            </button>
          </div>
        </section>
      </div>

      <ContactModal
        isOpen={isContactOpen}
        onClose={() => setIsContactOpen(false)}
        defaultCategory="VENTURE"
      />
    </div>
  );
}
