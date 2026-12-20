import { useState } from 'react';
import {
  CheckCircle2,
  Cpu,
  ExternalLink,
  GitBranch,
  Package,
  Terminal,
} from 'lucide-react';
import { GitHubIcon } from '../components/GitHubIcon';
import { CodeBlock } from '../components/CodeBlock';
import { BRANCHES, SITE } from '../data/site';

interface DownloadsPageProps {
  onNavigate: (hash: string) => void;
}

export function DownloadsPage({ onNavigate }: DownloadsPageProps) {
  const [selectedId, setSelectedId] = useState(BRANCHES[0].id);
  const active = BRANCHES.find((branch) => branch.id === selectedId) ?? BRANCHES[0];

  return (
    <>
      <section className="page-header">
        <div className="container">
          <h1>Downloads</h1>
          <p>
            Choose a VantageMC branch to build from source. Prebuilt binaries can be tracked on
            GitHub Releases.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="branch-tabs" role="tablist" aria-label="Select branch">
            {BRANCHES.map((branch) => (
              <button
                key={branch.id}
                type="button"
                role="tab"
                aria-selected={branch.id === active.id}
                className={`branch-tab ${branch.id === active.id ? 'active' : ''}`}
                onClick={() => setSelectedId(branch.id)}
              >
                <GitBranch size={15} />
                <span>{branch.label}</span>
              </button>
            ))}
          </div>

          <div className="download-card">
            <div className="download-card-top">
              <div>
                <h2 style={{ margin: '0 0 6px', fontSize: '1.45rem', letterSpacing: '-0.02em' }}>
                  VantageMC <code>{active.label}</code>
                </h2>
                <p style={{ margin: 0, color: 'var(--text-secondary)', fontSize: '0.96rem' }}>
                  {active.description}
                </p>
              </div>
              <span className={`status-pill ${active.isDev ? 'dev' : ''}`}>
                {active.badge}
              </span>
            </div>

            <div className="download-meta">
              <span>
                <Package size={15} />
                Version {SITE.version}
              </span>
              <span>
                <Cpu size={15} />
                Rust {SITE.rustVersion}
              </span>
              <span>
                <Terminal size={15} />
                Minecraft {SITE.mcVersion}
              </span>
            </div>

            <CodeBlock title={`Build ${active.label}`} code={active.command} />

            <ul className="changes-list" style={{ marginTop: 20 }}>
              {active.highlights.map((item) => (
                <li key={item}>
                  <CheckCircle2 size={16} />
                  <span>{item}</span>
                </li>
              ))}
            </ul>

            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10, marginTop: 24 }}>
              <a
                href={`${SITE.githubUrl}/tree/${active.id}`}
                target="_blank"
                rel="noreferrer"
                className="btn btn-primary btn-sm"
              >
                <GitHubIcon size={15} />
                Browse Branch on GitHub
                <ExternalLink size={13} />
              </a>
              <a
                href={SITE.releasesUrl}
                target="_blank"
                rel="noreferrer"
                className="btn btn-secondary btn-sm"
              >
                GitHub Releases
                <ExternalLink size={13} />
              </a>
              <a
                href="#/docs/building"
                className="btn btn-ghost btn-sm"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('#/docs/building');
                }}
              >
                Build Guide
              </a>
            </div>
          </div>

          <div className="card">
            <h3 style={{ marginBottom: 6 }}>Need the upstream reference?</h3>
            <p>
              VantageMC is based on Pumpkin. You can inspect upstream commits, issues, and
              releases at{' '}
              <a
                href={SITE.upstreamUrl}
                target="_blank"
                rel="noreferrer"
                style={{ color: 'var(--accent)', textDecoration: 'underline', textUnderlineOffset: 3 }}
              >
                Pumpkin-MC/Pumpkin
              </a>
              .
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
