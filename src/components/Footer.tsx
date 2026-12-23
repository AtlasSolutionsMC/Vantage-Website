import { ExternalLink } from 'lucide-react';
import { Logo } from './Logo';
import { SITE } from '../data/site';

interface FooterProps {
  onNavigate: (hash: string) => void;
}

export function Footer({ onNavigate }: FooterProps) {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-grid">
          <div className="footer-brand">
            <a
              href="#/"
              className="brand-mark"
              aria-label={`${SITE.name} home`}
              onClick={(e) => {
                e.preventDefault();
                onNavigate('#/');
              }}
            >
              <Logo size={30} />
            </a>
            <p className="footer-brand-desc">
              A fork of{' '}
              <a href={SITE.upstreamUrl} target="_blank" rel="noreferrer">
                Pumpkin
              </a>{' '}
              focused on vanilla Java Edition gameplay parity, inventory integrity, and
              regionized Rust performance.
            </p>
            <span className="footer-meta-pill">
              MC {SITE.mcVersion} &middot; Rust {SITE.rustVersion} &middot; {SITE.license}
            </span>
          </div>

          <div className="footer-col">
            <h3>Documentation</h3>
            <div className="footer-col-links">
              <a
                href="#/docs/overview"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('#/docs/overview');
                }}
              >
                Overview
              </a>
              <a
                href="#/docs/building"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('#/docs/building');
                }}
              >
                Building from source
              </a>
              <a
                href="#/docs/roadmap"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('#/docs/roadmap');
                }}
              >
                Roadmap
              </a>
              <a
                href="#/docs/performance"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('#/docs/performance');
                }}
              >
                Performance
              </a>
            </div>
          </div>

          <div className="footer-col">
            <h3>Project</h3>
            <div className="footer-col-links">
              <a
                href="#/downloads"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('#/downloads');
                }}
              >
                Downloads
              </a>
              <a href={SITE.githubUrl} target="_blank" rel="noreferrer">
                GitHub
                <ExternalLink size={12} />
              </a>
              <a href={SITE.discordUrl} target="_blank" rel="noreferrer">
                Discord
                <ExternalLink size={12} />
              </a>
              <a href={SITE.upstreamUrl} target="_blank" rel="noreferrer">
                Upstream Pumpkin
                <ExternalLink size={12} />
              </a>
            </div>
          </div>
        </div>

        <div className="footer-bottom">
          <span>Licensed under {SITE.license}.</span>
          <span>Not affiliated with Mojang AB or Microsoft.</span>
        </div>
      </div>
    </footer>
  );
}
