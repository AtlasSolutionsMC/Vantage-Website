export const SITE = {
  name: 'Vantage',
  tagline: 'A fork of Pumpkin built in Rust',
  version: '0.3.0+26.4.1-26.70',
  mcVersion: '26.4.1',
  rustVersion: '1.97+',
  license: 'GPL-3.0',
  githubUrl: 'https://github.com/AtlasSolutionsMC/Vantage',
  releasesUrl: 'https://github.com/AtlasSolutionsMC/Vantage/releases',
  issuesUrl: 'https://github.com/AtlasSolutionsMC/Vantage/issues',
  discordUrl: 'https://dsc.gg/atlaslauncher',
  upstreamUrl: 'https://github.com/Pumpkin-MC/Pumpkin',
  cloneCommand: 'git clone https://github.com/AtlasSolutionsMC/Vantage.git',
  buildCommand: `git clone https://github.com/AtlasSolutionsMC/Vantage.git
cd Vantage
cargo build --release`,
};

export interface BranchInfo {
  id:
    | 'feature/folia-native-regions'
    | 'feature/entity-ai-spawning'
    | 'feature/redstone-block-physics'
    | 'feature/inventory-integrity'
    | 'feature/vanilla-gameplay-parity'
    | 'master';
  label: string;
  badge: string;
  isDev: boolean;
  description: string;
  highlights: string[];
  command: string;
}

export const BRANCHES: BranchInfo[] = [
  {
    id: 'feature/folia-native-regions',
    label: 'feature/folia-native-regions',
    badge: 'Latest · In development',
    isDev: true,
    description:
      'The most advanced branch: all gameplay parity phases plus Folia-style regionized multithreading and the PatchBukkit Java plugin bridge, currently in verification.',
    highlights: [
      'Includes Phases 1–4 gameplay, inventory, redstone, and entity AI work',
      'Region task scheduler: world ticking split into parallel regions, Folia-style',
      'PatchBukkit bridge bringing Folia-style Java plugin support (in development)',
      'WIT 0.2 plugin scheduler API for WASM plugins',
    ],
    command: `git clone -b feature/folia-native-regions https://github.com/AtlasSolutionsMC/Vantage.git
cd Vantage
cargo build --release`,
  },
  {
    id: 'feature/entity-ai-spawning',
    label: 'feature/entity-ai-spawning',
    badge: 'Phase 4',
    isDev: true,
    description:
      'Latest stacked branch including all gameplay, inventory, and redstone/physics fixes plus entity AI, pathfinding, spawning, and lifecycle work.',
    highlights: [
      'Includes Phases 1–3 and upstream security hardening (#5134)',
      'Refined mob spawners, trial spawners, natural spawning, and minecart spawners',
      'Expanded villager brain/POI behaviors, pathfinding evaluators, and AI goals',
      'Added entity lifecycle tests, AI benchmarks, and WIT 0.2 recipe packet compatibility',
    ],
    command: `git clone -b feature/entity-ai-spawning https://github.com/AtlasSolutionsMC/Vantage.git
cd Vantage
cargo build --release`,
  },
  {
    id: 'feature/redstone-block-physics',
    label: 'feature/redstone-block-physics',
    badge: 'Phase 3',
    isDev: true,
    description:
      'Aligns redstone circuits, pistons, falling blocks, TNT explosions, and fluid flow with Java Edition, merged with upstream security fixes.',
    highlights: [
      'Includes upstream security hardening (packet and plugin validation #5134)',
      'Redstone wire, torch, repeater, observer, and dispenser refinements',
      'Piston and moving block chunk handling aligned with Java behavior',
      'Updated falling blocks, TNT/explosions, fire, bucket, and fluid physics',
    ],
    command: `git clone -b feature/redstone-block-physics https://github.com/AtlasSolutionsMC/Vantage.git
cd Vantage
cargo build --release`,
  },
  {
    id: 'feature/inventory-integrity',
    label: 'feature/inventory-integrity',
    badge: 'Phase 2',
    isDev: true,
    description:
      'Hardens item handling across clicks, crafting, cooking, dispensers, recipe unlocks, and death retention.',
    highlights: [
      'Includes everything from feature/vanilla-gameplay-parity',
      'Persists recipe book unlocks and sends ghost recipe displays',
      'Handles stale container closes and tests concurrent transfers and death retention',
      'Bumps the native plugin API to version 16',
    ],
    command: `git clone -b feature/inventory-integrity https://github.com/AtlasSolutionsMC/Vantage.git
cd Vantage
cargo build --release`,
  },
  {
    id: 'feature/vanilla-gameplay-parity',
    label: 'feature/vanilla-gameplay-parity',
    badge: 'Phase 1',
    isDev: true,
    description:
      'Aligns tick scheduling, raids, block interactions, comparator/observer timing, and sleep thresholds with Java Edition.',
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
  {
    id: 'master',
    label: 'master',
    badge: 'Base',
    isDev: false,
    description:
      'Clean base branch synced with upstream Pumpkin, including Vantage branding and project documentation.',
    highlights: [
      'Matches upstream Pumpkin baseline for Minecraft Java 26.4.1',
      'Updated Vantage README and cleaned community docs',
      'Starting point before applying Vantage feature phases',
    ],
    command: `git clone https://github.com/AtlasSolutionsMC/Vantage.git
cd Vantage
cargo build --release`,
  },
];

export interface PhaseSummary {
  title: string;
  phase: string;
  docSlug: string;
  branch: string;
  summary: string;
}

export const PHASES: PhaseSummary[] = [
  {
    title: 'Vanilla gameplay',
    phase: 'Phase 1',
    docSlug: 'gameplay-parity',
    branch: 'feature/vanilla-gameplay-parity',
    summary:
      'Adjusts tick scheduling, freeze and sprint cancellation, observer and comparator timing, Bad Omen raids, cake/chest/farmland/hopper interactions, and sleep thresholds. Disables April Fools chat changes by default.',
  },
  {
    title: 'Inventory integrity',
    phase: 'Phase 2',
    docSlug: 'inventory-integrity',
    branch: 'feature/inventory-integrity',
    summary:
      'Prevents item loss across clicks, crafting grids, cooking, and dispensers. Persists recipe unlocks, sends ghost recipe displays, handles stale container closes, and adds concurrent transfer and death retention tests.',
  },
  {
    title: 'Redstone & block physics',
    phase: 'Phase 3',
    docSlug: 'redstone-physics',
    branch: 'feature/redstone-block-physics',
    summary:
      'Merges upstream security hardening (#5134) and aligns redstone wire, torches, repeaters, pistons, moving blocks, falling blocks, TNT explosions, and fluid flow with Java Edition.',
  },
  {
    title: 'Entity AI & spawning',
    phase: 'Phase 4',
    docSlug: 'entity-ai-spawning',
    branch: 'feature/entity-ai-spawning',
    summary:
      'Improves mob spawners, trial spawners, natural spawning, pathfinding, and villager brain/POI behaviors. Adds entity lifecycle tests, AI benchmarks, Clippy cleanups, and WIT 0.2 recipe packet compatibility.',
  },
  {
    title: 'Regionized multithreading',
    phase: 'Phase 4.7',
    docSlug: 'regions',
    branch: 'feature/folia-native-regions',
    summary:
      'Folia-style parallel region ticking through a region task scheduler, a WIT 0.2 scheduler API for WASM plugins, and the PatchBukkit bridge for Folia-style Java plugins. In active development and verification.',
  },
];

export interface ComparisonRow {
  feature: string;
  vantage: string;
  paper: string;
}

export const COMPARISON: ComparisonRow[] = [
  {
    feature: 'Implementation',
    vantage: 'Rust: Tokio async + Rayon parallelism',
    paper: 'Java: single main-thread tick loop',
  },
  {
    feature: 'World ticking',
    vantage: 'Regionized, Folia-style parallel regions: in development',
    paper: 'Single global tick on the main thread',
  },
  {
    feature: 'Plugin APIs',
    vantage: 'WASM components (WIT 0.2, WASI) + native Rust plugins',
    paper: 'Java plugins on the Bukkit/Spigot/Paper API',
  },
  {
    feature: 'Java plugin compatibility',
    vantage: 'In development: PatchBukkit bridge for folia: true plugins',
    paper: 'Native .jar plugin support',
  },
  {
    feature: 'Minecraft versions',
    vantage: 'Java Edition 26.4.1 only',
    paper: 'Multiple versions per release cycle',
  },
  {
    feature: 'Gameplay parity work',
    vantage: 'Dedicated phases: redstone/physics, inventory integrity, entity AI, spawning',
    paper: 'Selective upstream fixes; gameplay via plugins',
  },
  {
    feature: 'Built-in anti-cheat',
    vantage: 'AltasAC: planned, bundled plugin based on Grim',
    paper: 'Via third-party plugins (e.g. GrimAC)',
  },
];

export interface ProjectGoal {
  title: string;
  status?: string;
  description: string;
}

export const PROJECT_GOALS: ProjectGoal[] = [
  {
    title: 'Vanilla Java gameplay',
    description:
      'Match Minecraft Java Edition mechanics as closely as possible, backed by regression tests for behavior and timing.',
  },
  {
    title: 'Efficiency',
    description:
      'Measure and improve CPU usage, memory consumption, tick latency, and world storage without changing gameplay behavior.',
  },
  {
    title: 'Regionized multithreading',
    status: 'In development',
    description:
      'Tick world regions in parallel Folia-style through the region task scheduler, raising capacity for crowded servers.',
  },
  {
    title: 'Java plugin compatibility',
    status: 'In development',
    description:
      'The PatchBukkit bridge explores running Folia-style Java plugins (folia: true) on Vantage.',
  },
  {
    title: 'Built-in anti-cheat (AltasAC)',
    status: 'Planned',
    description:
      'Plan to develop AltasAC as a bundled plugin based on Grim, focused on reducing ESP and wallhack effectiveness and limiting unnecessary player info exposure.',
  },
];

export const ECOSYSTEM_ITEMS = [
  { label: 'Java Edition', value: '26.4.1' },
  { label: 'Bedrock Edition', value: 'W.I.P' },
  { label: 'Runtime', value: 'Rust · Tokio · Rayon' },
  { label: 'Threading', value: 'Regionized (Folia-style)' },
  { label: 'Plugins', value: 'WASM (WIT 0.2) & Native' },
  { label: 'Proxies', value: 'Velocity · BungeeCord · BungeeGuard' },
  { label: 'License', value: 'GPL-3.0' },
];
