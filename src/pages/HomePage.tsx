import { BookOpen, Download, GitBranch } from 'lucide-react';
import { SITE } from '../data/site';

export function HomePage() {
  return (
    <>
      <section className="container landscape">
        <div>
          <h1>Vantage</h1>
          <h2>A Minecraft server written in Rust</h2>
          <p>Vantage builds on <a href={SITE.upstreamUrl}>Pumpkin</a> to bring redstone timing, raids and inventory handling closer to vanilla Minecraft Java Edition.</p>
          <div className="start-links">
            <a className="btn btn-primary" href="#/downloads"><Download size={18} />Downloads</a>
            <a className="btn btn-secondary" href="#/docs/overview"><BookOpen size={18} />Read docs</a>
          </div>
          <small><GitBranch size={15} />In development &middot; Java Edition {SITE.mcVersion}</small>
        </div>
        <img src="./grove.png" width="1200" height="1180" alt="Floating block island with cherry trees and a waterfall" />
      </section>
      <section className="differences">
        <div className="container">
          <h2>What changes in Vantage?</h2>
          <article>
            <h3><a href="#/docs/gameplay-parity">Vanilla gameplay</a></h3>
            <div>
              <p>The gameplay branch adjusts when observers and comparators update, how Bad Omen triggers raids and how many players need to sleep to skip the night.</p>
              <a href={SITE.githubUrl + '/tree/feature/vanilla-gameplay-parity'}>feature/vanilla-gameplay-parity</a>
            </div>
          </article>
          <article>
            <h3><a href="#/docs/inventory-integrity">Inventory integrity</a></h3>
            <div>
              <p>This branch includes the gameplay fixes and addresses item loss when players move stacks, fill a crafting grid, cook items or use dispensers.</p>
              <a href={SITE.githubUrl + '/tree/feature/inventory-integrity'}>feature/inventory-integrity</a>
            </div>
          </article>
          <p>To try both sets of fixes, <a href="#/downloads">build the inventory branch</a>. Back up your world before testing.</p>
        </div>
      </section>
    </>
  );
}
