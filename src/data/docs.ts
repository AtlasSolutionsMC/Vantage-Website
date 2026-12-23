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
  'Reference',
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
              'Java Edition: exactly one protocol version — 26.4.1 (CURRENT_MC_VERSION and LOWEST_SUPPORTED_MC_VERSION are identical). Older or newer clients cannot join directly.',
              'Bedrock Edition support is inherited from Pumpkin and remains a work in progress.',
              'Current plugins use Pumpkin’s native Rust and WebAssembly APIs.',
              'Folia-style Java plugin support via the PatchBukkit bridge is in development — see the Plugins page.',
              'For older Java clients, community proxies and protocol-translation layers are the usual workaround; none are bundled with Vantage.',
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
            text: 'Settings are stored in human-readable TOML files instead of legacy Java server.properties. On first launch the server generates the full set of files next to the binary. The complete option reference lives in the pumpkin-config crate in the repository — this page covers the areas you will touch most.',
          },
          {
            type: 'list',
            items: [
              'Files are grouped by domain: networking/proxy, world, gameplay, logging, plugins, whitelist, op list, resource pack, server links, telemetry, and update checker.',
              'Toggle features such as compression, encryption, query, MSMP, and proxy forwarding directly from config.',
              'Disable unnecessary features to reduce overhead on specialized servers.',
              'In Vantage’s parity branches, April Fools chat changes are disabled by default.',
              'Chunk storage formats supported by upstream Pumpkin include Vanilla, Linear, and Pump.',
            ],
          },
        ],
      },
      {
        heading: 'Common Settings',
        blocks: [
          {
            type: 'table',
            headers: ['Area', 'What it controls'],
            rows: [
              ['Server basics', 'Server name, MOTD, max players, view distance, online-mode authentication'],
              ['Networking', 'Bind address/port, compression, encryption, query, proxy forwarding (HAProxy, Velocity, BungeeCord, BungeeGuard)'],
              ['World', 'Level name, seed, game mode defaults, difficulty, gamerules-facing options'],
              ['Gameplay', 'PVP, hunger, damage, fun toggles such as April Fools chat'],
              ['Logging', 'Log levels and destinations for server diagnostics'],
              ['Plugins', 'Plugin directory, admission policy, and which plugins may load'],
            ],
          },
          {
            type: 'callout',
            variant: 'info',
            title: 'After editing',
            text: 'Restart the server (or use the reload command where supported) after changing TOML files. Keep backups of your config and world before upgrading branches.',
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
              ['HAProxy', 'Supported', 'TCP-level forwarding via the networking.proxy.haproxy config section'],
            ],
          },
          {
            type: 'paragraph',
            text: 'Proxy settings live under the networking.proxy section of the generated TOML configuration. Each supported proxy has its own enabled flag and forwarding options — enable exactly one mode per backend and match the secret/token on both sides.',
          },
          {
            type: 'callout',
            variant: 'warning',
            title: 'Security',
            text: 'Always firewall backend server ports so clients can only connect through your trusted proxy instance. Never expose a proxy-forwarding backend directly to the internet.',
          },
        ],
      },
    ],
  },
  {
    slug: 'regions',
    group: 'Vantage Improvements',
    title: 'Regionized Multithreading & PatchBukkit',
    lead: 'The newest Vantage work: Folia-style parallel region ticking and a bridge for Folia-style Java plugins — in development on feature/folia-native-regions.',
    sections: [
      {
        heading: 'What changes for players',
        blocks: [
          {
            type: 'paragraph',
            text: 'Classic Minecraft servers tick the entire world on one thread. Folia-style regionization splits the world into regions that tick in parallel, so crowded areas no longer stall the whole server. Vantage is bringing the same idea to its Rust codebase through a region task scheduler.',
          },
          {
            type: 'list',
            items: [
              'World work is dispatched per-region instead of one global tick queue.',
              'Entity jobs track live instance identity and transfer correctly across dimension changes.',
              'A WIT 0.2 scheduler API lets WASM plugins schedule work on regions.',
              'An opt-in Java region bridge connects the scheduler to JVM plugin callbacks.',
            ],
          },
        ],
      },
      {
        heading: 'PatchBukkit (Java plugins)',
        blocks: [
          {
            type: 'paragraph',
            text: 'PatchBukkit is the companion bridge that aims to run Folia-style Java plugins — plugins that declare folia: true — on Vantage. It pairs a Rust native library with a Java runtime layer (region task bridge, plugin admission filtering, virtual channel pipeline).',
          },
          {
            type: 'callout',
            variant: 'warning',
            title: 'Status',
            text: 'Both features are in active development and verification. They are not ready for production worlds — always test on a copy of your world first.',
          },
        ],
      },
    ],
  },
  {
    slug: 'changelog',
    group: 'Vantage Improvements',
    title: 'Changelog',
    lead: 'What each Vantage phase changed, newest first.',
    sections: [
      {
        heading: 'In development — Phase 4.7',
        blocks: [
          {
            type: 'list',
            items: [
              'Chunk delivery and plugin compatibility hardening on feature/folia-native-regions.',
              'Folia-style region task scheduling and PatchBukkit Java plugin bridge.',
              'Upstream Pumpkin integration through master 782b55bc5.',
            ],
          },
        ],
      },
      {
        heading: 'Phase 4 — Entity AI & Spawning (feature/entity-ai-spawning)',
        blocks: [
          {
            type: 'list',
            items: [
              'Mob, trial, and minecart spawners; natural spawning rules.',
              'Villager brain/POI behaviors: jobs, beds, farming, composters.',
              'Pathfinding evaluators (walk, fly, amphibious) and goal selection.',
              'Entity lifecycle tests, AI benchmarks, WIT 0.2 recipe packet compatibility.',
            ],
          },
        ],
      },
      {
        heading: 'Phase 3 — Redstone & Block Physics (feature/redstone-block-physics)',
        blocks: [
          {
            type: 'list',
            items: [
              'Redstone wire, torches, repeaters, observers, dispensers aligned with Java.',
              'Pistons, moving blocks, falling blocks, TNT explosions, fluid flow.',
              'Merged upstream security hardening (packet and plugin validation).',
            ],
          },
        ],
      },
      {
        heading: 'Phase 2 — Inventory Integrity (feature/inventory-integrity)',
        blocks: [
          {
            type: 'list',
            items: [
              'Item loss/duplication fixes across clicks, crafting, cooking, dispensers.',
              'Recipe book persistence and ghost recipe displays.',
              'Stale container close handling and death item retention.',
              'Native plugin API bumped to version 16.',
            ],
          },
        ],
      },
      {
        heading: 'Phase 1 — Vanilla Gameplay Parity (feature/vanilla-gameplay-parity)',
        blocks: [
          {
            type: 'list',
            items: [
              'Tick scheduling, freeze and sprint cancellation, tick limits.',
              'Raid and Bad Omen behavior aligned with Java Edition.',
              'Cake, chest, farmland, hopper, comparator, and observer fixes.',
              'Sleep threshold and April Fools chat defaults.',
            ],
          },
        ],
      },
    ],
  },
  {
    slug: 'plugin-development',
    group: 'Server & Ecosystem',
    title: 'Writing Plugins',
    lead: 'How to extend Vantage with WASM (WIT 0.2) or native Rust plugins.',
    sections: [
      {
        heading: 'Two plugin runtimes',
        blocks: [
          {
            type: 'table',
            headers: ['Runtime', 'Technology', 'License', 'Best for'],
            rows: [
              ['WASM', 'WebAssembly Component Model, WIT 0.2, WASI, Wasmtime', 'MIT OR Apache-2.0 (plugin API crates)', 'Sandboxed plugins, multi-language SDKs'],
              ['Native', 'Rust plugin API (versioned, currently 16+)', 'MIT OR Apache-2.0 (plugin API crates)', 'Maximum performance, deep server access'],
            ],
          },
          {
            type: 'paragraph',
            text: 'The server itself is GPL-3.0, but the plugin API crates (pumpkin-plugin-api, pumpkin-plugin-wit, pumpkin-plugin-utils) are dual-licensed MIT OR Apache-2.0 so plugin authors keep flexibility.',
          },
        ],
      },
      {
        heading: 'Getting started',
        blocks: [
          {
            type: 'list',
            items: [
              'Clone the repository and read crates/pumpkin-plugin-api for the SDK surface and crates/pumpkin-plugin-wit for the component interfaces.',
              'Drop built plugin artifacts into the plugins/ directory next to the server binary.',
              'Use the /plugins command in-game to list loaded plugins and /plugin for plugin management.',
              'Plugin admission is policy-controlled: undeclared or unsigned plugins may be rejected — check the plugin config section and server logs.',
            ],
          },
          {
            type: 'callout',
            variant: 'info',
            title: 'Scheduling on regions',
            text: 'On feature/folia-native-regions builds, plugins can schedule work through the WIT scheduler API onto world regions — the same model Folia-style Java plugins will use.',
          },
        ],
      },
      {
        heading: 'Java plugins',
        blocks: [
          {
            type: 'paragraph',
            text: 'Java .jar plugins (Bukkit/Spigot/Paper/Fabric) do not run on release builds today. The PatchBukkit bridge targeting Folia-style plugins (folia: true) is in development — see Regionized Multithreading & PatchBukkit.',
          },
        ],
      },
    ],
  },
  {
    slug: 'commands',
    group: 'Reference',
    title: 'Commands',
    lead: 'The built-in command set, grouped by purpose. Names follow Minecraft conventions; some commands have aliases.',
    sections: [
      {
        heading: 'Server & administration',
        blocks: [
          {
            type: 'list',
            items: [
              'stop — shut down the server; save-all / save-off / save-on — world saving control',
              'reload — reload configuration and datapacks where supported',
              'op, deop — manage server operators; whitelist — manage the whitelist',
              'ban, ban-ip, banlist, pardon, pardon-ip — player bans',
              'kick — disconnect a player; plugins, plugin — plugin management',
              'tps, perf, tick — performance and tick diagnostics; seed — world seed',
              'pumpkin — Pumpkin-specific utilities; help — command help',
            ],
          },
        ],
      },
      {
        heading: 'Players & teleportation',
        blocks: [
          {
            type: 'list',
            items: [
              'teleport — move players/entities; spreadplayers — scatter players across an area',
              'waypoint — navigation waypoints; transfer — transfer players between servers',
              'spectate — spectate another entity; ride — mount/dismount; return — return to previous location',
              'me, msg, tellraw, teammsg, say — chat and messaging',
              'list — online players; setidletimeout — AFK kick timer',
            ],
          },
        ],
      },
      {
        heading: 'World & blocks',
        blocks: [
          {
            type: 'list',
            items: [
              'setblock, fill, fillbiome, place, clone, rotate — block manipulation',
              'forceload — keep chunks loaded; locate — find structures/biomes',
              'setworldspawn, spawnpoint — spawn management; worldborder — world border',
              'time, weather, difficulty, defaultgamemode, gamemode, gamerule — world rules',
              'datapack, function, schedule, execute, test — datapack and automation tools',
            ],
          },
        ],
      },
      {
        heading: 'Items, entities & effects',
        blocks: [
          {
            type: 'list',
            items: [
              'give, clear, item — inventory control; enchant, damage — item modification',
              'effect, attribute, experience — status and stats; loot — loot generation',
              'summon, kill — entity control; raid — raid control',
            ],
          },
        ],
      },
      {
        heading: 'Scoreboard, data & visuals',
        blocks: [
          {
            type: 'list',
            items: [
              'scoreboard, team, tag — scoreboard and teams; bossbar — boss bars',
              'advancement, recipe — unlock tracking; data — NBT inspection',
              'particle, playsound, stopsound, posteffect, title — client effects',
              'compute, dialog, trigger, random, swing, debug — utility commands',
            ],
          },
        ],
      },
    ],
  },
  {
    slug: 'faq',
    group: 'Getting Started',
    title: 'FAQ & Troubleshooting',
    lead: 'Common questions when running a Vantage server.',
    sections: [
      {
        heading: 'Getting started',
        blocks: [
          {
            type: 'list',
            items: [
              'Which Minecraft version do I need? Java Edition 26.4.1 exactly — Vantage supports a single protocol version today.',
              'Where are my config files? Generated as TOML files next to the server binary on first launch.',
              'Where is my world? In the world directory next to the binary (level name configurable).',
              'Can Bedrock players join? Bedrock support is inherited from Pumpkin and still a work in progress.',
              'Do I need to accept the EULA? Vantage is a community project, not affiliated with Mojang or Microsoft. You are responsible for complying with Minecraft’s EULA when running a server.',
            ],
          },
        ],
      },
      {
        heading: 'Operations',
        blocks: [
          {
            type: 'list',
            items: [
              'How do I back up? Stop the server (or run save-all), then copy the world folder and your config files.',
              'How do I update? git pull on your branch, cargo build --release, restart. World formats include Vanilla, Linear, and Pump.',
              'How do I let friends join? Forward TCP port 25565 on your router, or run behind a proxy (Velocity recommended).',
              'Why can’t my plugin load? Check the plugins config section for admission policy, verify the artifact format (WASM component or native Rust), and read the server log.',
              'Why can’t older clients join? Only protocol 26.4.1 is supported. Protocol-translation proxies are a community workaround, not bundled.',
              'Is it safe for production? Feature branches are experimental — always back up worlds and test on copies first.',
            ],
          },
        ],
      },
    ],
  },
  {
    slug: 'performance',
    group: 'Reference',
    title: 'Performance',
    lead: 'Measured results from Vantage benchmark runs. All figures are from synthetic test fixtures — they are not production guarantees.',
    sections: [
      {
        heading: 'Entity AI benchmark (Phase 4)',
        blocks: [
          {
            type: 'paragraph',
            text: 'Release build, Intel Core i5-14400F, Rust 1.100.1, LTO enabled, 6 Rayon threads. Persistent cows spaced four blocks apart, 20 warmup + 50 measured ticks, one warmup path pass + three measured passes per cow.',
          },
          {
            type: 'table',
            headers: ['Mobs', 'Mean ms/tick', 'P95 ms/tick', 'Max ms/tick', 'CPU ms/tick', 'Working set MiB', 'ms/path pass'],
            rows: [
              ['100', '0.49', '0.75', '1.2', '3.85', '23.33', '2.67'],
              ['500', '1.66', '2.51', '4.02', '17.71', '30.52', '17.31'],
              ['1,000', '3.67', '6.61', '11.13', '26.15', '38.86', '24.04'],
              ['5,000', '17.32', '23.37', '32.26', '83.33', '102.26', '119.67'],
            ],
          },
          {
            type: 'paragraph',
            text: 'No tick exceeded the 50 ms budget across 600 samples in release runs. At 5,000 mobs the batch pathfinding pass exceeded 50 ms in every run — simultaneous path requests are the scaling limit to watch.',
          },
        ],
      },
      {
        heading: 'Region task queue (Phase 4.6.6)',
        blocks: [
          {
            type: 'paragraph',
            text: '51 samples per case; times are median / P95 in ms for one batch including scheduling, 25% cancellation, two drains and cleanup.',
          },
          {
            type: 'table',
            headers: ['Tasks', 'Dispersed', 'Single chunk', 'Single chunk, 8 workers'],
            rows: [
              ['100', '0.114 / 0.142', '0.044 / 0.050', '0.593 / 1.249'],
              ['1,000', '0.592 / 0.995', '0.289 / 0.302', '1.888 / 2.836'],
              ['10,000', '6.905 / 10.145', '13.676 / 14.960', '23.294 / 34.421'],
            ],
          },
          {
            type: 'paragraph',
            text: 'Peak process RSS was 23,660 KiB. Results exclude world ticks, chunk pins and plugin execution — they cannot establish TPS or a speedup over Paper.',
          },
        ],
      },
    ],
  },
  {
    slug: 'comparison',
    group: 'Reference',
    title: 'How Vantage Compares',
    lead: 'Where Vantage sits among Minecraft server implementations.',
    sections: [
      {
        heading: 'Server implementations',
        blocks: [
          {
            type: 'table',
            headers: ['Server', 'Language', 'World ticking', 'Plugin API', 'MC versions'],
            rows: [
              ['Vantage', 'Rust', 'Regionized (Folia-style, in development)', 'WASM (WIT 0.2) + native Rust; Java bridge in development', 'Java 26.4.1'],
              ['Paper', 'Java', 'Single main thread', 'Bukkit/Spigot/Paper API', 'Multiple'],
              ['Folia', 'Java', 'Regionized regions', 'Bukkit API with folia: true requirement', 'Multiple'],
              ['Purpur', 'Java', 'Single main thread', 'Bukkit/Spigot/Paper API + extras', 'Multiple'],
              ['Leaf', 'Java', 'Regionized (Folia fork)', 'Folia-compatible Bukkit API', 'Multiple'],
              ['Vanilla', 'Java', 'Single main thread', 'None', 'Single per jar'],
            ],
          },
          {
            type: 'paragraph',
            text: 'Vantage differs from the Java servers in language and plugin model: it is a Rust server with WASM and native plugins, chasing vanilla behavior parity plus Folia-style parallel ticking. It currently supports one Minecraft protocol version, where the Java servers track many.',
          },
          {
            type: 'callout',
            variant: 'info',
            title: 'Choose Vantage if',
            text: 'You want a Rust server, vanilla-faithful gameplay fixes, WASM/native plugins, and are comfortable building from source while the project is in active development.',
          },
        ],
      },
    ],
  },
];

export function getDocBySlug(slug: string | undefined): DocPage {
  return DOC_PAGES.find((page) => page.slug === slug) ?? DOC_PAGES[0];
}
