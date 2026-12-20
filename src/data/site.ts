export const SITE = {
  name: 'VantageMC',
  tagline: 'A fork of Pumpkin built in Rust',
  version: '0.3.0+26.4.1-26.70',
  mcVersion: '26.4.1',
  rustVersion: '1.97+',
  license: 'GPL-3.0',
  githubUrl: 'https://github.com/AtlasSolutionsMC/Vantage',
  releasesUrl: 'https://github.com/AtlasSolutionsMC/Vantage/releases',
  issuesUrl: 'https://github.com/AtlasSolutionsMC/Vantage/issues',
  upstreamUrl: 'https://github.com/Pumpkin-MC/Pumpkin',
  cloneCommand: 'git clone https://github.com/AtlasSolutionsMC/Vantage.git',
  buildCommand: `git clone https://github.com/AtlasSolutionsMC/Vantage.git
cd Vantage
cargo build --release`,
};

export interface BranchInfo {
  id: 'master' | 'feature/inventory-integrity' | 'feature/vanilla-gameplay-parity';
  label: string;
  badge: string;
  isDev: boolean;
  description: string;
  highlights: string[];
  command: string;
}

export const BRANCHES: BranchInfo[] = [
  {
    id: 'master',
    label: 'master',
    badge: 'Base',
    isDev: false,
    description:
      'Main branch synced with upstream Pumpkin, including Vantage branding and cleaned documentation.',
    highlights: [
      'Matches upstream Pumpkin commit baseline (MC 26.4.1)',
      'Updated Vantage README and project documentation',
      'Cleanest starting point for building upstream-compatible binaries',
    ],
    command: `git clone https://github.com/AtlasSolutionsMC/Vantage.git
cd Vantage
cargo build --release`,
  },
  {
    id: 'feature/inventory-integrity',
    label: 'feature/inventory-integrity',
    badge: 'Active',
    isDev: true,
    description:
      'Includes vanilla gameplay parity fixes plus inventory, crafting, cooking, dispenser, and death retention hardening.',
    highlights: [
      'Includes everything from feature/vanilla-gameplay-parity',
      'Preserves items across clicks, crafting, cooking, and dispensing',
      'Protects dispenser callbacks, recipe placement, and death item retention',
    ],
    command: `git clone -b feature/inventory-integrity https://github.com/AtlasSolutionsMC/Vantage.git
cd Vantage
cargo build --release`,
  },
  {
    id: 'feature/vanilla-gameplay-parity',
    label: 'feature/vanilla-gameplay-parity',
    badge: 'Parity',
    isDev: true,
    description:
      'Focused branch aligning tick scheduling, raids, redstone timing, block interactions, and sleep thresholds with Java Edition.',
    highlights: [
      'Tick freeze/sprint cancellation, tick limits, and stale fluid updates',
      'Raid and Bad Omen behavior aligned with Java Edition',
      'Cake, chest access, farmland, hopper, comparator, and observer fixes',
      'April Fools chat changes disabled by default',
    ],
    command: `git clone -b feature/vanilla-gameplay-parity https://github.com/AtlasSolutionsMC/Vantage.git
cd Vantage
cargo build --release`,
  },
];

export const PROTOCOL_PILLS = [
  { label: 'Java Edition', value: '26.4.1' },
  { label: 'Bedrock Edition', value: 'W.I.P' },
  { label: 'Runtime', value: 'Rust + Tokio + Rayon' },
  { label: 'Plugins', value: 'WASM & Native' },
  { label: 'Proxies', value: 'Velocity / BungeeCord' },
  { label: 'Protocol', value: 'MSMP' },
];

export const PARITY_CHANGES = [
  'Tick scheduling, freeze/sprint cancellation, tick limits, and stale fluid updates',
  'Raid and Bad Omen status effect alignment with Java Edition',
  'Block interactions for cake, chest access, farmland, and hoppers',
  'Redstone timing fixes for comparators and observers',
  'Vanilla sleep threshold calculation',
  'April Fools chat modifications disabled by default',
];

export const INVENTORY_CHANGES = [
  'Prevents item loss across inventory clicks, crafting, and furnace cooking',
  'Hardened dispenser behavior and callback protection',
  'Safer recipe placement logic for Java Edition crafting grids',
  'Improved item retention handling on player death',
  'Active work on full recipe book and advancement synchronization',
];
