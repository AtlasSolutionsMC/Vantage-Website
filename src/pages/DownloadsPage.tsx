import { useState } from 'react';
import {
  ArrowRight,
  CheckCircle2,
  ChevronRight,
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
          <span className="eyebrow">Source Builds</span>
          <h1>Downloads</h1>
          <p>
            Choose a Vantage branch to build from source. Prebuilt binaries can be tracked on
            GitHub Releases.
          </p>
        </div>
      </section>

      <section className="downloads-section">
        <div className="container">
          <div className="downloads-workbench">
            <aside className="branch-rail" role="tablist" aria-label="Select branch">
              <span className="branch-rail-label">Select branch</span>
              {BRANCHES.map((branch) => {
                const isActive = branch.id === active.id;
                return (
                  <button
                    key={branch.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    className={`branch-option ${isActive ? 'active' : ''}`}
                    onClick={() => setSelectedId(branch.id)}
                  >
                    <div className="branch-option-top">
                      <span className="branch-option-badge">{branch.badge}</span>
                      <ChevronRight size={14} className="branch-option-arrow" aria-hidden="true" />
                    </div>
                    <span className="branch-option-name">
                      <GitBranch size={13} />
                      <span>{branch.label}</span>
                    </span>
                  </button>
                );
              })}
            </aside>

            <div className="download-panel" role="tabpanel">
              <div className="download-panel-header">
                <div className="download-panel-title-row">
                  <h2>{active.label}</h2>
                  <span className={`status-pill ${active.isDev ? 'dev' : ''}`}>
                    {active.badge}
                  </span>
                </div>
                <p>{active.description}</p>
              </div>

              <div className="download-stats">
                <div className="download-stat">
                  <span className="download-stat-label">
                    <Package size={12} />
                    Version
                  </span>
                  <span className="download-stat-value">{SITE.version}</span>
                </div>
                <div className="download-stat">
                  <span className="download-stat-label">
                    <Cpu size={12} />
                    Rust toolchain
                  </span>
                  <span className="download-stat-value">Rust {SITE.rustVersion}</span>
                </div>
                <div className="download-stat">
                  <span className="download-stat-label">
                    <Terminal size={12} />
                    Minecraft
                  </span>
                  <span className="download-stat-value">Java {SITE.mcVersion}</span>
                </div>
              </div>

              <div className="download-panel-body">
                <CodeBlock title={`Build ${active.label}`} code={active.command} />

                <div className="highlights-box">
                  <h3>Included in this branch</h3>
                  <ul className="changes-list">
                    {active.highlights.map((item) => (
                      <li key={item}>
                        <CheckCircle2 size={15} />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="download-panel-foot">
                <div className="download-panel-actions">
                  <a
                    href={`${SITE.githubUrl}/tree/${active.id}`}
                    target="_blank"
                    rel="noreferrer"
                    className="btn btn-primary btn-sm"
                  >
                    <GitHubIcon size={14} />
                    Browse Branch on GitHub
                    <ExternalLink size={12} />
                  </a>
                  <a
                    href={SITE.releasesUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="btn btn-secondary btn-sm"
                  >
                    GitHub Releases
                    <ExternalLink size={12} />
                  </a>
                </div>

                <a
                  href="#/docs/building"
                  className="inline-arrow-link"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate('#/docs/building');
                  }}
                >
                  Build Guide
                  <ArrowRight size={14} />
                </a>
              </div>
            </div>
          </div>

          <div className="upstream-strip">
            <div>
              <strong>Need the upstream reference?</strong> Vantage is based on Pumpkin. Inspect
              upstream commits, issues, and releases on GitHub.
            </div>
            <a href={SITE.upstreamUrl} target="_blank" rel="noreferrer">
              Pumpkin-MC/Pumpkin
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
