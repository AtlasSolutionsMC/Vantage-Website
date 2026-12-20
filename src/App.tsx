import { useEffect, useState } from 'react';
import { Navbar, type Route } from './components/Navbar';
import { Footer } from './components/Footer';
import { HomePage } from './pages/HomePage';
import { DocsPage } from './pages/DocsPage';
import { DownloadsPage } from './pages/DownloadsPage';

interface ParsedRoute {
  route: Route;
  docSlug: string;
}

function parseHash(rawHash: string): ParsedRoute {
  const clean = rawHash.replace(/^#\/?/, '').trim();
  if (clean.startsWith('docs')) {
    const slug = clean.split('/')[1] || 'overview';
    return { route: 'docs', docSlug: slug };
  }
  if (clean.startsWith('downloads')) {
    return { route: 'downloads', docSlug: 'overview' };
  }
  return { route: 'home', docSlug: 'overview' };
}

function getInitialTheme(): 'dark' | 'light' {
  try {
    const saved = window.localStorage.getItem('vantage-theme');
    if (saved === 'light' || saved === 'dark') return saved;
  } catch {
    // Ignore storage errors
  }
  return 'dark';
}

export function App() {
  const [parsed, setParsed] = useState<ParsedRoute>(() => parseHash(window.location.hash));
  const [theme, setTheme] = useState<'dark' | 'light'>(getInitialTheme);

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    try {
      window.localStorage.setItem('vantage-theme', theme);
    } catch {
      // Ignore storage errors
    }
  }, [theme]);

  useEffect(() => {
    const onHashChange = () => {
      setParsed(parseHash(window.location.hash));
      window.scrollTo({ top: 0, behavior: 'auto' });
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  const handleNavigate = (hash: string) => {
    if (window.location.hash === hash) {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
    window.location.hash = hash;
  };

  return (
    <div className="app-shell">
      <Navbar
        route={parsed.route}
        theme={theme}
        onToggleTheme={() => setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'))}
        onNavigate={handleNavigate}
      />

      <main className="main-content">
        {parsed.route === 'home' && <HomePage onNavigate={handleNavigate} />}
        {parsed.route === 'docs' && (
          <DocsPage slug={parsed.docSlug} onNavigate={handleNavigate} />
        )}
        {parsed.route === 'downloads' && <DownloadsPage onNavigate={handleNavigate} />}
      </main>

      <Footer onNavigate={handleNavigate} />
    </div>
  );
}

export default App;
