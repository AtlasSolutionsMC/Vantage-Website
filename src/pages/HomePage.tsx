import {
  ArrowRight,
  BookOpen,
  CheckCircle2,
  Cpu,
  Download,
  Layers,
  ShieldCheck,
} from 'lucide-react';
import { GitHubIcon } from '../components/GitHubIcon';
import { CodeBlock } from '../components/CodeBlock';
import { INVENTORY_CHANGES, PARITY_CHANGES, PROTOCOL_PILLS, SITE } from '../data/site';

interface HomePageProps {
  onNavigate: (hash: string) => void;
}

export function HomePage({ onNavigate }: HomePageProps) {
  return (
    <>
      <section className="hero">
        <div className="hero-grid-bg" />
        <div className="hero-glow" />
        <div className="container hero-inner">
          <div className="hero-badge">
            <span className="hero-badge-dot" />
            <span>Fork of Pumpkin • Minecraft {SITE.mcVersion}</span>
          </div>

          <h1>
            The vanilla-faithful <span className="hero-accent">Rust</span> Minecraft server
          </h1>

          <p className="hero-subtitle">
            VantageMC builds on Pumpkin’s fast, multi-threaded Rust architecture with targeted
            improvements to Java Edition gameplay parity and inventory integrity.
          </p>

          <div className="hero-actions">
            <a
              href="#/docs/overview"
              className="btn btn-primary"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('#/docs/overview');
              }}
            >
              <BookOpen size={17} />
              Read the Docs
            </a>
            <a
              href="#/downloads"
              className="btn btn-secondary"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('#/downloads');
              }}
            >
              <Download size={17} />
              Downloads
            </a>
            <a
              href={SITE.githubUrl}
              target="_blank"
              rel="noreferrer"
              className="btn btn-ghost"
            >
              <GitHubIcon size={17} />
              GitHub
              <ArrowRight size={15} />
            </a>
          </div>

          <div className="hero-terminal">
            <CodeBlock title="Build from source" code={SITE.buildCommand} />
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="section-header">
            <div className="section-eyebrow">Why VantageMC</div>
            <h2>Built for speed, tuned for vanilla behavior</h2>
            <p>
              Keep the efficiency of a native Rust server without sacrificing gameplay accuracy or
              item safety.
            </p>
          </div>

          <div className="card-grid-3">
            <div className="card">
              <div className="card-icon">
                <Cpu size={20} />
              </div>
              <h3>Multi-Threaded Core</h3>
              <p>
                Powered by Tokio for async networking and Rayon for parallel chunk generation and
                lighting, while keeping gameplay ticks deterministic.
              </p>
            </div>

            <div className="card">
              <div className="card-icon">
                <Layers size={20} />
              </div>
              <h3>Vanilla Gameplay Parity</h3>
              <p>
                Focused fixes for tick scheduling, raids, redstone timing, block interactions, and
                sleep rules to match Java Edition more closely.
              </p>
            </div>

            <div className="card">
              <div className="card-icon">
                <ShieldCheck size={20} />
              </div>
              <h3>Inventory Integrity</h3>
              <p>
                Hardened item handling across clicks, crafting, cooking, dispensers, recipe
                placement, and player death retention.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="section section-alt">
        <div className="container">
          <div className="section-header">
            <div className="section-eyebrow">What Changes from Pumpkin</div>
            <h2>Focused improvements on top of upstream</h2>
            <p>
              VantageMC tracks upstream Pumpkin and organizes its own changes into clean,
              reviewable feature branches.
            </p>
          </div>

          <div className="card-grid-2">
            <div className="card">
              <h3>Vanilla Gameplay Parity</h3>
              <p>Branch: <code>feature/vanilla-gameplay-parity</code></p>
              <ul className="changes-list">
                {PARITY_CHANGES.map((item) => (
                  <li key={item}>
                    <CheckCircle2 size={16} />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="card">
              <h3>Inventory Integrity</h3>
              <p>Branch: <code>feature/inventory-integrity</code></p>
              <ul className="changes-list">
                {INVENTORY_CHANGES.map((item) => (
                  <li key={item}>
                    <CheckCircle2 size={16} />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="section-header">
            <div className="section-eyebrow">Ecosystem</div>
            <h2>Designed to fit modern server setups</h2>
          </div>

          <div className="pill-row">
            {PROTOCOL_PILLS.map((pill) => (
              <div key={pill.label} className="pill">
                <span>{pill.label}</span>
                <strong>{pill.value}</strong>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section" style={{ paddingTop: 0 }}>
        <div className="container">
          <div className="cta-box">
            <div>
              <h2>Ready to try VantageMC?</h2>
              <p>Explore the documentation to build from source, configure your server, and follow progress on GitHub.</p>
            </div>
            <div className="cta-actions">
              <a
                href="#/docs/building"
                className="btn btn-primary"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('#/docs/building');
                }}
              >
                Get Started
              </a>
              <a
                href={SITE.githubUrl}
                target="_blank"
                rel="noreferrer"
                className="btn btn-secondary"
              >
                <GitHubIcon size={16} />
                View Repository
              </a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
