export type DocBlock =
  | { type: 'paragraph'; text: string }
  | { type: 'list'; items: string[] }
  | { type: 'code'; title: string; code: string }
  | { type: 'callout'; variant: 'info' | 'warning'; title: string; text: string }
  | { type: 'table'; headers: string[]; rows: string[][] };

export interface DocSection {
  heading: string;
  blocks: DocBlock[];
}

export interface DocPage {
  slug: string;
  group: string;
  title: string;
  lead: string;
  sections: DocSection[];
}

export const DOC_GROUPS = [
  'Getting Started',
  'Vantage Improvements',
  'Server & Ecosystem',
] as const;

export const DOC_PAGES: DocPage[] = [
  {
    slug: 'overview',
    group: 'Getting Started',
    title: 'Overview',
    lead: 'Vantage is a fork of Pumpkin — a Minecraft server written from scratch in Rust — focused on vanilla Java Edition parity, efficiency, and reliability.',
    sections: [
      {
        heading: 'What is Vantage?',
        blocks: [
          {
            type: 'paragraph',
            text: 'Vantage builds on upstream Pumpkin (Pumpkin-MC/Pumpkin). It preserves Pumpkin’s multi-threaded Rust architecture while landing staged improvements across gameplay parity, inventory integrity, redstone/block physics, and entity AI & spawning.',
          },
          {
            type: 'paragraph',
            text: 'The newest work adds Folia-style regionized multithreading: instead of a single world tick, the server splits the world into regions that tick in parallel through a region task scheduler. Alongside it, the PatchBukkit bridge is being built to run Folia-style Java plugins (those declaring folia: true) on Vantage. Both are in active development and verification on the feature/folia-native-regions branch.',
          },
          {
            type: 'callout',
            variant: 'warning',
            title: 'Active Development',
            text: 'Both Vantage and upstream Pumpkin are under heavy development. Always back up your worlds before running experimental feature branches.',
          },
        ],
      },
      {
        heading: 'Architecture at a Glance',
        blocks: [
          {
            type: 'table',
            headers: ['Layer', 'Technology', 'Purpose'],
            rows: [
              ['Networking & I/O', 'Tokio (async)', 'Low-latency packet handling, disk I/O, and plugin events'],
              ['World & Lighting', 'Rayon (parallel)', 'CPU-bound chunk generation, lighting, and parallel work'],
              ['Game Logic', 'Synchronous tick', 'Blocks, items, entities, inventory, and AI run deterministically per tick'],
              ['Plugins', 'WASM (Wasmtime, WIT 0.2) & Native', 'Extensible plugin API dual-licensed under MIT / Apache-2.0'],
            ],
          },
        ],
      },
      {
        heading: 'Compatibility',
        blocks: [
          {
            type: 'list',
            items: [
              'Java Edition target version: 26.4.1 (workspace version 0.3.0+26.4.1-26.70).',
              'Bedrock Edition support is inherited from Pumpkin and remains a work in progress.',
              'Current plugins use Pumpkin’s native Rust and WebAssembly APIs.',
              'Folia-style Java plugin support via the PatchBukkit bridge is in development — see the Plugins page.',
            ],
          },
        ],
      },
    ],
  },
  {
    slug: 'building',
    group: 'Getting Started',
    title: 'Building from Source',
    lead: 'Compile Vantage locally using Cargo and the repository’s pinned Rust toolchain.',
    sections: [
      {
        heading: 'Prerequisites',
        blocks: [
          {
            type: 'list',
            items: [
              'Rust toolchain matching rust-toolchain.toml (rust-version 1.97, edition 2024).',
              'Git for cloning the repository and switching between phase branches.',
              'A C/C++ linker (Visual Studio Build Tools on Windows, build-essential on Debian/Ubuntu, or Xcode CLI tools on macOS).',
            ],
          },
        ],
      },
      {
        heading: 'Clone & Build (Latest Branch)',
        blocks: [
          {
            type: 'code',
            title: 'Terminal',
            code: `git clone -b feature/entity-ai-spawning https://github.com/AtlasSolutionsMC/Vantage.git
cd Vantage
cargo build --release`,
          },
          {
            type: 'paragraph',
            text: 'Release builds enable fat LTO and single codegen-unit linking for peak runtime performance. First builds take longer while LLVM optimizes large crates such as pumpkin-core, pumpkin-world, and pumpkin-data.',
          },
        ],
      },
      {
        heading: 'Base Branch (Upstream-Synced)',
        blocks: [
          {
            type: 'code',
            title: 'Build master',
            code: `git clone https://github.com/AtlasSolutionsMC/Vantage.git
cd Vantage
cargo build --release`,
          },
          {
            type: 'callout',
            variant: 'info',
            title: 'Binary Output',
            text: 'After the release build finishes, run the compiled binary located at target/release/pumpkin (or target\\release\\pumpkin.exe on Windows).',
          },
        ],
      },
    ],
  },
  {
    slug: 'running',
    group: 'Getting Started',
    title: 'Running the Server',
    lead: 'Start your compiled Vantage binary, generate configuration files, and connect with a Minecraft client.',
    sections: [
      {
        heading: 'First Launch',
        blocks: [
          {
            type: 'code',
            title: 'Linux / macOS',
            code: `mkdir vantage-server && cd vantage-server
/path/to/Vantage/target/release/pumpkin`,
          },
          {
            type: 'code',
            title: 'Windows (PowerShell)',
            code: `mkdir vantage-server; cd vantage-server
D:\\path\\to\\Vantage\\target\\release\\pumpkin.exe`,
          },
          {
            type: 'paragraph',
            text: 'On first startup, the server generates its default TOML configuration files and initializes the world directory automatically.',
          },
        ],
      },
      {
        heading: 'Running Verification Tests',
        blocks: [
          {
            type: 'paragraph',
            text: 'If you modify the source code, Vantage inherits Pumpkin’s strict workspace lints (clippy all, nursery, pedantic, cargo denied, plus no unwrap/expect/panic).',
          },
          {
            type: 'code',
            title: 'Checks',
            code: `cargo clippy --all-targets
cargo test`,
          },
        ],
      },
    ],
  },
  {
    slug: 'gameplay-parity',
    group: 'Vantage Improvements',
    title: 'Gameplay Parity',
    lead: 'Phase 1 changes that bring tick scheduling, raids, block interactions, and sleep rules closer to vanilla Java Edition.',
    sections: [
      {
        heading: 'Branch: feature/vanilla-gameplay-parity',
        blocks: [
          {
            type: 'paragraph',
            text: 'Phase 1 addresses subtle behavioral mismatches between Pumpkin and the official Java Edition server:',
          },
          {
            type: 'list',
            items: [
              'Tick scheduling: fixes freeze and sprint cancellation handling, enforces tick limits, and resolves stale fluid updates.',
              'Raids & Bad Omen: aligns raid lifecycle and Bad Omen status effect triggers with Java Edition.',
              'Block interactions: improves cake consumption, chest access checks, farmland trampling/moisture updates, and hopper transfers.',
              'Redstone timing: refines comparator and observer update scheduling.',
              'Sleep status: matches vanilla night-skip player threshold calculations.',
              'Clean chat defaults: disables April Fools chat modifications by default in pumpkin-config.',
            ],
          },
        ],
      },
      {
        heading: 'Key Modules',
        blocks: [
          {
            type: 'table',
            headers: ['Area', 'Modules'],
            rows: [
              ['Tick Rate', 'command/commands/tick.rs, server/tick_rate_manager.rs, pumpkin-world/src/level.rs'],
              ['Raids', 'world/raid.rs, entity/effect/bad_omen.rs, entity/living.rs'],
              ['Blocks & Redstone', 'cake.rs, chests.rs, farmland.rs, hopper.rs, comparator.rs, observer.rs'],
              ['World & Config', 'world/sleep_status.rs, world/mod.rs, pumpkin-config/src/fun.rs'],
            ],
          },
        ],
      },
    ],
  },
  {
    slug: 'inventory-integrity',
    group: 'Vantage Improvements',
    title: 'Inventory Integrity',
    lead: 'Phase 2 hardens item handling across clicks, crafting, cooking, dispensers, recipe unlocks, and player death.',
    sections: [
      {
        heading: 'Branch: feature/inventory-integrity',
        blocks: [
          {
            type: 'paragraph',
            text: 'Stacked on top of Phase 1, this branch focuses on preventing item loss, duplication, and stale container state:',
          },
          {
            type: 'list',
            items: [
              'Screen handlers & crafting: preserves items correctly across clicks, crafting grids, generic containers, and player inventory slots.',
              'Cooking: guards furnace-like block entity fuel/smelt state transitions against item loss.',
              'Dispensers: protects dispenser item dispensing and callback execution from overwriting or dropping stacks unexpectedly.',
              'Recipe book persistence: adds player recipe book storage, ghost recipe display packets, knowledge book handling, and /recipe command updates.',
              'Stale closes & death retention: safely handles stale Java/Bedrock container closes and improves item retention on death.',
              'Regression tests: adds container_death_tests.rs covering concurrent transfers and death handling, and bumps native plugin API to 16.',
            ],
          },
        ],
      },
      {
        heading: 'Key Modules',
        blocks: [
          {
            type: 'table',
            headers: ['Area', 'Modules'],
            rows: [
              ['Recipe Book', 'entity/player/recipe_book.rs, server/recipe.rs, command/commands/recipe.rs, recipe_book_add.rs'],
              ['Containers', 'screen_handler.rs, generic_container_screen_handler.rs, slot.rs, player_inventory.rs'],
              ['Tests', 'entity/player/container_death_tests.rs'],
            ],
          },
        ],
      },
    ],
  },
  {
    slug: 'redstone-physics',
    group: 'Vantage Improvements',
    title: 'Redstone & Block Physics',
    lead: 'Phase 3 aligns redstone circuits, pistons, falling blocks, TNT explosions, and fluid flow with Java Edition.',
    sections: [
      {
        heading: 'Branch: feature/redstone-block-physics',
        blocks: [
          {
            type: 'paragraph',
            text: 'Built on top of Phase 2 and merged with upstream Pumpkin security hardening (packet and plugin validation #5134):',
          },
          {
            type: 'list',
            items: [
              'Redstone circuits: updates redstone wire, torches, repeaters, observers, dispensers, and neighbor updater ordering.',
              'Pistons & moving blocks: refines piston extension/retraction, piston block entities, and moving block chunk tracking.',
              'Falling blocks & TNT: improves falling block physics, fire ignition sources, TNT priming, and explosion calculation.',
              'Fluids: expands fluid physics, lava flow, pathfinding, and bucket interactions.',
            ],
          },
        ],
      },
      {
        heading: 'Key Modules',
        blocks: [
          {
            type: 'table',
            headers: ['Area', 'Modules'],
            rows: [
              ['Redstone', 'redstone_wire.rs, redstone_torch.rs, repeater.rs, observer.rs, dispenser.rs'],
              ['Pistons', 'piston/mod.rs, piston/piston.rs, entities/piston.rs, moving_block_chunks.rs'],
              ['Explosions & Falling', 'falling.rs, entity/falling.rs, tnt.rs, entity/tnt.rs, world/explosion.rs'],
              ['Fluids', 'fluid/physics.rs, fluid/flowing_trait.rs, fluid/lava.rs, fluid/pathfinder.rs, bucket.rs'],
            ],
          },
        ],
      },
    ],
  },
  {
    slug: 'entity-ai-spawning',
    group: 'Vantage Improvements',
    title: 'Entity AI & Spawning',
    lead: 'Phase 4 improves mob spawners, natural spawning, pathfinding, villager brain/POI behaviors, and WIT 0.2 compatibility.',
    sections: [
      {
        heading: 'Branch: feature/entity-ai-spawning',
        blocks: [
          {
            type: 'paragraph',
            text: 'The current active branch builds on Phases 1–3 with extensive entity AI, spawning, lifecycle, and plugin-compatibility work:',
          },
          {
            type: 'list',
            items: [
              'Spawners: major improvements to mob spawners, trial spawners, minecart spawners, and natural world spawning rules.',
              'Villager & Brain AI: updates POI acquisition/validation, profession assignment, resting in beds, harvesting farmland, and working at composters.',
              'Goals & Pathfinding: refines goal selection, target tracking, amphibious/fly/walk node evaluators, and core pathfinding.',
              'Testing & Quality: adds entity_lifecycle_tests.rs, tests/ai_benchmark.rs, and Clippy helper refactors.',
              'WASM Compatibility: preserves recipe packet compatibility and ignition sources on WIT 0.2.',
            ],
          },
        ],
      },
      {
        heading: 'Key Modules',
        blocks: [
          {
            type: 'table',
            headers: ['Area', 'Modules'],
            rows: [
              ['Spawning', 'mob_spawner.rs, trial_spawner.rs, minecart/spawner.rs, world/natural_spawner.rs'],
              ['Brain & AI', 'entity/ai/brain/mod.rs, job_site/*.rs, work/*.rs, active_target.rs, goal_selector.rs'],
              ['Pathfinding', 'pathfinder/mod.rs, amphibious_node_evaluator.rs, fly_node_evaluator.rs, walk_node_evaluator.rs'],
              ['Tests & WASM', 'entity_lifecycle_tests.rs, tests/ai_benchmark.rs, pumpkin-wasm-host/src/recipe_packets.rs'],
            ],
          },
        ],
      },
    ],
  },
  {
    slug: 'roadmap',
    group: 'Vantage Improvements',
    title: 'Project Goals & Roadmap',
    lead: 'Long-term direction for Vantage beyond upstream Pumpkin parity.',
    sections: [
      {
        heading: 'Core Goals',
        blocks: [
          {
            type: 'list',
            items: [
              'Vanilla Java Gameplay: match Minecraft Java Edition mechanics closely with regression tests for behavior and timing.',
              'Efficiency: measure and improve CPU usage, memory consumption, tick latency, and world storage without altering gameplay behavior.',
              'Regionized Multithreading (In development): tick world regions in parallel Folia-style through the region task scheduler, raising capacity for crowded servers.',
              'Java Plugin Compatibility (In development): the PatchBukkit bridge explores running Folia-style Java plugins (folia: true) on Vantage.',
              'Built-in Anti-Cheat — AltasAC (Planned): plan to develop AltasAC as a bundled plugin based on Grim, focusing on reducing ESP/wallhack effectiveness and unnecessary exposure of other players’ info.',
            ],
          },
        ],
      },
      {
        heading: 'Note on Planned Features',
        blocks: [
          {
            type: 'callout',
            variant: 'info',
            title: 'Status',
            text: 'Regionized multithreading and Java plugin compatibility (PatchBukkit, folia: true) are in development, and AltasAC is planned. None are available in current builds.',
          },
        ],
      },
    ],
  },
  {
    slug: 'configuration',
    group: 'Server & Ecosystem',
    title: 'Server Configuration',
    lead: 'Vantage uses TOML configuration files generated by Pumpkin’s pumpkin-config crate.',
    sections: [
      {
        heading: 'Configuration Format',
        blocks: [
          {
            type: 'paragraph',
            text: 'Settings are stored in human-readable TOML files instead of legacy Java server.properties. You can toggle features such as compression, encryption, query, MSMP, proxy forwarding, and gameplay options directly from config.',
          },
          {
            type: 'list',
            items: [
              'Disable unnecessary features to reduce overhead on specialized servers.',
              'In Vantage’s parity branches, April Fools chat changes are disabled by default.',
              'Chunk storage formats supported by upstream Pumpkin include Vanilla, Linear, and Pump.',
            ],
          },
        ],
      },
    ],
  },
  {
    slug: 'plugins',
    group: 'Server & Ecosystem',
    title: 'Plugins (WASM & Native)',
    lead: 'Extend Vantage using Pumpkin’s WebAssembly Component Model (WIT 0.2 / WASI) and native Rust plugin APIs.',
    sections: [
      {
        heading: 'Dual-Licensed Plugin API',
        blocks: [
          {
            type: 'paragraph',
            text: 'While the Vantage and Pumpkin server codebase is licensed under GPL-3.0, the plugin API crates (pumpkin-plugin-api and pumpkin-plugin-wit) are dual-licensed under MIT OR Apache-2.0 for maximum flexibility when developing plugins.',
          },
          {
            type: 'list',
            items: [
              'Powered by Wasmtime with Component Model and WASI P3 support.',
              'Phase 4 preserves recipe packet compatibility and ignition sources on WIT 0.2.',
              'Native Rust plugin support is available (API version 16 in Phase 2+).',
            ],
          },
        ],
      },
      {
        heading: 'Java Plugins',
        blocks: [
          {
            type: 'callout',
            variant: 'info',
            title: 'In Development — PatchBukkit',
            text: 'Java plugins (.jar) cannot run on Vantage release builds yet. The PatchBukkit bridge, developed on feature/folia-native-regions, aims to run Folia-style plugins that declare folia: true. It is still in verification and is not ready for production worlds.',
          },
        ],
      },
    ],
  },
  {
    slug: 'proxy',
    group: 'Server & Ecosystem',
    title: 'Proxy Setup',
    lead: 'Connect Vantage behind Velocity, BungeeCord, or BungeeGuard proxies.',
    sections: [
      {
        heading: 'Supported Forwarding Modes',
        blocks: [
          {
            type: 'table',
            headers: ['Proxy', 'Status', 'Notes'],
            rows: [
              ['Velocity', 'Supported', 'Recommended modern forwarding for Java Edition networks'],
              ['BungeeCord', 'Supported', 'Legacy IP and UUID forwarding'],
              ['BungeeGuard', 'Supported', 'Token-authenticated BungeeCord forwarding'],
            ],
          },
          {
            type: 'callout',
            variant: 'warning',
            title: 'Security',
            text: 'Always firewall backend server ports so clients can only connect through your trusted proxy instance.',
          },
        ],
      },
    ],
  },
];

export function getDocBySlug(slug: string | undefined): DocPage {
  return DOC_PAGES.find((page) => page.slug === slug) ?? DOC_PAGES[0];
}
