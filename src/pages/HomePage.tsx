import {
  ArrowRight,
  BookOpen,
  Cpu,
  Download,
  Gauge,
  MessageCircle,
  Plug,
  Radar,
  ShieldCheck,
} from 'lucide-react';
import { CodeBlock } from '../components/CodeBlock';
import { Logo } from '../components/Logo';
import { ECOSYSTEM_ITEMS, COMPARISON, PROJECT_GOALS, SITE } from '../data/site';

const GOAL_ICONS = [ShieldCheck, Gauge, Cpu, Plug, Radar];

export function HomePage() {
  return (
    <>
      <section className="hero">
        <div className="hero-bg" aria-hidden="true" />
        <div className="container hero-inner">
          <div className="hero-top">
            <div className="hero-header">
            <div className="hero-status-pill">
              <span className="status-dot" aria-hidden="true" />
              <span>In development</span>
              <span className="hero-status-sep" aria-hidden="true">
                /
              </span>
              <span>Java Edition {SITE.mcVersion}</span>
              <span className="hero-status-sep" aria-hidden="true">
                /
              </span>
              <span>Rust {SITE.rustVersion}</span>
            </div>

            <h1 className="hero-title">
              A Minecraft server
              <br />
              engineered in <span className="hero-title-accent">Rust.</span>
            </h1>

            <p className="hero-lead">
              Built on{' '}
              <a href={SITE.upstreamUrl} target="_blank" rel="noreferrer">
                Pumpkin
              </a>{' '}
             : vanilla-faithful Java gameplay, Folia-style regions in development.
            </p>

            <div className="hero-actions">
              <a className="btn btn-primary" href="#/downloads">
                <Download size={16} />
                Downloads
              </a>
              <a className="btn btn-secondary" href="#/docs/overview">
                <BookOpen size={16} />
                Read docs
              </a>
              <a
                className="btn btn-ghost"
                href={SITE.discordUrl}
                target="_blank"
                rel="noreferrer"
              >
                <MessageCircle size={16} />
                Join Discord
              </a>
            </div>
            </div>

            <div className="hero-specs" aria-label="Platform and runtime specifications">
              {ECOSYSTEM_ITEMS.map((item) => (
                <div key={item.label} className="hero-spec">
                  <span className="hero-spec-label">{item.label}</span>
                  <span className="hero-spec-value">{item.value}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="hero-showcase">
            <div className="hero-terminal-pane">
              <div className="hero-terminal-meta">
                <span>Build from source with Cargo</span>
                <a href="#/docs/building">
                  Full build guide
                  <ArrowRight size={13} />
                </a>
              </div>
              <CodeBlock title="Shell · master" code={SITE.buildCommand} />
            </div>

            <div className="hero-mark-pane">
              <div className="hero-mark-frame">
                <Logo size={64} />
              </div>
              <div className="hero-mark-facts">
                <span className="hero-mark-caption">Current target</span>
                <span className="hero-mark-version">v{SITE.version}</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="phases-section">
        <div className="container">
          <div className="section-head-split">
            <div className="section-head-copy">
              <span className="eyebrow">Comparison</span>
              <h2>Vantage vs Paper</h2>
              <p>
                How Vantage differs from the most widely used Minecraft server implementation:
                written in Rust, chasing vanilla parity, with Folia-style regions in development.
              </p>
            </div>
            <div className="section-side-note">
              <a href="#/docs/comparison" className="inline-arrow-link">
                Full comparison
                <ArrowRight size={15} />
              </a>
              <p>Vantage, Paper, Folia, Purpur, Leaf and Vanilla side by side.</p>
            </div>
          </div>

          <div className="docs-table-wrap compare-table-wrap">
            <table className="docs-table compare-table">
              <thead>
                <tr>
                  <th>Feature</th>
                  <th className="compare-col-vantage">Vantage</th>
                  <th>Paper</th>
                </tr>
              </thead>
              <tbody>
                {COMPARISON.map((row) => (
                  <tr key={row.feature}>
                    <td className="compare-feature">{row.feature}</td>
                    <td className="compare-col-vantage">{row.vantage}</td>
                    <td>{row.paper}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <section className="goals-section">
        <div className="container">
          <div className="section-head">
            <span className="eyebrow">Roadmap</span>
            <h2>Project goals</h2>
            <p>
              Core principles guiding Vantage today alongside larger architectural work currently
              in development or planned.
            </p>
          </div>

          <div className="goals-bento">
            {PROJECT_GOALS.map((goal, index) => {
              const Icon = GOAL_ICONS[index] ?? Cpu;
              const isCore = !goal.status;
              const isPlanned = goal.status?.toLowerCase() === 'planned';

              return (
                <article
                  key={goal.title}
                  className={`goal-card ${isCore ? 'goal-card-core' : 'goal-card-upcoming'}`}
                >
                  <div className="goal-card-top">
                    <span className="goal-icon" aria-hidden="true">
                      <Icon size={18} />
                    </span>
                    {goal.status && (
                      <span className={`status-pill ${isPlanned ? 'neutral' : 'ember'}`}>
                        {goal.status}
                      </span>
                    )}
                  </div>
                  <h3>{goal.title}</h3>
                  <p>{goal.description}</p>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <section className="cta-section">
        <div className="container">
          <div className="cta-panel">
            <div>
              <h2>Ready to test a branch?</h2>
              <p>
                Pick a development phase on the downloads page to grab the exact clone and build
                command, or browse the docs for setup and benchmark notes.
              </p>
            </div>
            <div className="cta-actions">
              <a href="#/downloads" className="btn btn-primary">
                <Download size={16} />
                View downloads
              </a>
              <a href="#/docs/building" className="btn btn-secondary">
                Build guide
                <ArrowRight size={15} />
              </a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
