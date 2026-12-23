import { useState } from 'react';
import { BookOpen, Download, ExternalLink, Home, Menu, MessageCircle, X } from 'lucide-react';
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
          className="brand-mark"
          aria-label={`${SITE.name} home`}
          onClick={(e) => {
            e.preventDefault();
            go('#/');
          }}
        >
          <Logo size={30} />
        </a>

        <nav className="nav-pill-group" aria-label="Main navigation">
          <a
            href="#/"
            className={`nav-pill ${route === 'home' ? 'active' : ''}`}
            onClick={(e) => {
              e.preventDefault();
              go('#/');
            }}
          >
            <Home size={14} />
            Home
          </a>
          <a
            href="#/docs/overview"
            className={`nav-pill ${route === 'docs' ? 'active' : ''}`}
            onClick={(e) => {
              e.preventDefault();
              go('#/docs/overview');
            }}
          >
            <BookOpen size={14} />
            Docs
          </a>
          <a
            href="#/downloads"
            className={`nav-pill ${route === 'downloads' ? 'active' : ''}`}
            onClick={(e) => {
              e.preventDefault();
              go('#/downloads');
            }}
          >
            <Download size={14} />
            Downloads
          </a>
        </nav>

        <div className="nav-right">
          <a
            href={SITE.githubUrl}
            target="_blank"
            rel="noreferrer"
            className="nav-external"
          >
            <GitHubIcon size={14} />
            GitHub
            <ExternalLink size={11} />
          </a>
          <a
            href={SITE.discordUrl}
            target="_blank"
            rel="noreferrer"
            className="nav-external"
          >
            <MessageCircle size={14} />
            Discord
          </a>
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
          className={`mobile-drawer-link ${route === 'home' ? 'active' : ''}`}
          onClick={(e) => {
            e.preventDefault();
            go('#/');
          }}
        >
          <Home size={16} />
          Home
        </a>
        <a
          href="#/docs/overview"
          className={`mobile-drawer-link ${route === 'docs' ? 'active' : ''}`}
          onClick={(e) => {
            e.preventDefault();
            go('#/docs/overview');
          }}
        >
          <BookOpen size={16} />
          Docs
        </a>
        <a
          href="#/downloads"
          className={`mobile-drawer-link ${route === 'downloads' ? 'active' : ''}`}
          onClick={(e) => {
            e.preventDefault();
            go('#/downloads');
          }}
        >
          <Download size={16} />
          Downloads
        </a>

        <div className="mobile-drawer-divider" />

        <a
          href={SITE.githubUrl}
          target="_blank"
          rel="noreferrer"
          className="mobile-drawer-link"
        >
          <GitHubIcon size={16} />
          GitHub
          <ExternalLink size={12} />
        </a>
        <a
          href={SITE.discordUrl}
          target="_blank"
          rel="noreferrer"
          className="mobile-drawer-link"
        >
          <MessageCircle size={16} />
          Discord
        </a>
      </div>
    </header>
  );
}
