import { Logo } from './Logo';
import { SITE } from '../data/site';

interface FooterProps {
  onNavigate: (hash: string) => void;
}

export function Footer({ onNavigate }: FooterProps) {
  return (
    <footer className="footer">
      <div className="container footer-inner">
        <div className="footer-left">
          <div className="brand">
            <Logo size={24} />
            <span>{SITE.name}</span>
          </div>
          <p className="footer-note" style={{ margin: 0 }}>
            A fork of{' '}
            <a href={SITE.upstreamUrl} target="_blank" rel="noreferrer">
              Pumpkin
            </a>{' '}
            • Licensed under {SITE.license}. Not affiliated with Mojang AB or Microsoft.
          </p>
        </div>

        <div className="footer-links">
          <a
            href="#/docs/overview"
            onClick={(e) => {
              e.preventDefault();
              onNavigate('#/docs/overview');
            }}
          >
            Docs
          </a>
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
          </a>
          <a href={SITE.discordUrl} target="_blank" rel="noreferrer">
            Discord
          </a>
          <a href={SITE.upstreamUrl} target="_blank" rel="noreferrer">
            Upstream Pumpkin
          </a>
        </div>
      </div>
    </footer>
  );
}
