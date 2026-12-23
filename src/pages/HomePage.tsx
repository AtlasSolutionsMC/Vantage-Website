import { BookOpen, Download, GitBranch, MessageCircle } from 'lucide-react';
import { ECOSYSTEM_ITEMS, PHASES, PROJECT_GOALS, SITE } from '../data/site';

export function HomePage() {
  return (
    <>
      <section className="container landscape">
        <div>
          <h1>Vantage</h1>
          <h2>A Minecraft server written in Rust</h2>
          <p>
            Vantage builds on <a href={SITE.upstreamUrl}>Pumpkin</a> to bring redstone, raids,
            inventories, block physics, and entity AI closer to vanilla Minecraft Java Edition.
          </p>
          <div className="start-links">
            <a className="btn btn-primary" href="#/downloads">
              <Download size={18} />
              Downloads
            </a>
            <a className="btn btn-secondary" href="#/docs/overview">
              <BookOpen size={18} />
              Read docs
            </a>
            <a
              className="btn btn-secondary"
              href={SITE.discordUrl}
              target="_blank"
              rel="noreferrer"
            >
              <MessageCircle size={18} />
              Join Discord
            </a>
          </div>
          <small>
            <GitBranch size={15} />
            In development &middot; Java Edition {SITE.mcVersion} &middot; Folia-style regions in
            development
          </small>
        </div>
        <img
          src="./grove.png"
          width="1200"
          height="1180"
          alt="Floating block island with cherry trees and a waterfall"
        />
      </section>

      <section className="differences">
        <div className="container">
          <h2>What changes in Vantage?</h2>
          {PHASES.map((item) => (
            <article key={item.branch}>
              <div>
                <h3>
                  <a href={`#/docs/${item.docSlug}`}>{item.title}</a>
                </h3>
                <span className="phase-label">{item.phase}</span>
              </div>
              <div>
                <p>{item.summary}</p>
                <a href={`${SITE.githubUrl}/tree/${item.branch}`} target="_blank" rel="noreferrer">
                  {item.branch}
                </a>
              </div>
            </article>
          ))}
          <p className="differences-note">
            To try every fix so far, <a href="#/downloads">build the regionized branch</a>. Back up
            your world before testing.
          </p>
        </div>
      </section>

      <section className="goals">
        <div className="container">
          <h2>Project goals</h2>
          <div className="goals-grid">
            {PROJECT_GOALS.map((goal) => (
              <div key={goal.title} className="goal-item">
                <div className="goal-heading">
                  <h3>{goal.title}</h3>
                  {goal.status && <span className="goal-status">{goal.status}</span>}
                </div>
                <p>{goal.description}</p>
              </div>
            ))}
          </div>

          <div className="eco-strip" aria-label="Supported stack and platform details">
            {ECOSYSTEM_ITEMS.map((item) => (
              <div key={item.label} className="eco-item">
                <span>{item.label}</span>
                <strong>{item.value}</strong>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
