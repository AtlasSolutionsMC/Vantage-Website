import { useState } from 'react';
import { BookOpen, Download, ExternalLink, Menu, MessageCircle, X } from 'lucide-react';
import { GitHubIcon } from './GitHubIcon';
import { Logo } from './Logo';
import { SITE } from '../data/site';

export type Route = 'home' | 'docs' | 'downloads';

interface NavbarProps {
  route: Route;
  onNavigate: (hash: string) => void;
}

export function Navbar({ route, onNavigate }: NavbarProps) {
  const [menuOpen, setMenuOpen] = useState(false);

  const go = (hash: string) => {
    setMenuOpen(false);
    onNavigate(hash);
  };

  return (
    <header className="navbar">
      <div className="container navbar-inner">
        <a
          href="#/"
          className="brand"
          onClick={(e) => {
            e.preventDefault();
            go('#/');
          }}
        >
          <Logo size={34} />
          <span>{SITE.name}</span>
        </a>

        <nav className="nav-links" aria-label="Main navigation">
          <a
            href="#/"
            className={`nav-link ${route === 'home' ? 'active' : ''}`}
            onClick={(e) => {
              e.preventDefault();
              go('#/');
            }}
          >
            Home
          </a>
          <a
            href="#/docs/overview"
            className={`nav-link ${route === 'docs' ? 'active' : ''}`}
            onClick={(e) => {
              e.preventDefault();
              go('#/docs/overview');
            }}
          >
            <BookOpen size={15} />
            Docs
          </a>
          <a
            href="#/downloads"
            className={`nav-link ${route === 'downloads' ? 'active' : ''}`}
            onClick={(e) => {
              e.preventDefault();
              go('#/downloads');
            }}
          >
            <Download size={15} />
            Downloads
          </a>
          <a
            href={SITE.githubUrl}
            target="_blank"
            rel="noreferrer"
            className="nav-link"
          >
            <GitHubIcon size={15} />
            GitHub
            <ExternalLink size={12} />
          </a>
          <a
            href={SITE.discordUrl}
            target="_blank"
            rel="noreferrer"
            className="nav-link"
          >
            <MessageCircle size={15} />
            Discord
          </a>
        </nav>

        <div className="nav-actions">
          <button
            type="button"
            className="icon-btn mobile-menu-btn"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-expanded={menuOpen}
            aria-label="Toggle navigation menu"
          >
            {menuOpen ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
      </div>

      <div className={`mobile-drawer ${menuOpen ? 'open' : ''}`}>
        <a
          href="#/"
          className={`nav-link ${route === 'home' ? 'active' : ''}`}
          onClick={(e) => {
            e.preventDefault();
            go('#/');
          }}
        >
          Home
        </a>
        <a
          href="#/docs/overview"
          className={`nav-link ${route === 'docs' ? 'active' : ''}`}
          onClick={(e) => {
            e.preventDefault();
            go('#/docs/overview');
          }}
        >
          <BookOpen size={15} />
          Docs
        </a>
        <a
          href="#/downloads"
          className={`nav-link ${route === 'downloads' ? 'active' : ''}`}
          onClick={(e) => {
            e.preventDefault();
            go('#/downloads');
          }}
        >
          <Download size={15} />
          Downloads
        </a>
        <a
          href={SITE.githubUrl}
          target="_blank"
          rel="noreferrer"
          className="nav-link"
        >
          <GitHubIcon size={15} />
          GitHub
          <ExternalLink size={12} />
        </a>
        <a
          href={SITE.discordUrl}
          target="_blank"
          rel="noreferrer"
          className="nav-link"
        >
          <MessageCircle size={15} />
          Discord
        </a>
      </div>
    </header>
  );
}
