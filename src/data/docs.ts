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
    lead: 'VantageMC is a fork of Pumpkin — a Minecraft server written from scratch in Rust — focused on vanilla Java Edition parity and inventory integrity.',
    sections: [
      {
        heading: 'What is VantageMC?',
        blocks: [
          {
            type: 'paragraph',
            text: 'Built on top of upstream Pumpkin (AtlasSolutionsMC/Vantage), VantageMC preserves Pumpkin’s multi-threaded Rust architecture while prioritizing bug fixes and behavioral alignment with the official Minecraft Java Edition server.',
          },
          {
            type: 'callout',
            variant: 'warning',
            title: 'Active Development',
            text: 'Both VantageMC and upstream Pumpkin are under heavy development. Always back up your worlds before running experimental feature branches.',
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
              ['Plugins', 'WASM (Wasmtime) & Native', 'Extensible plugin API dual-licensed under MIT / Apache-2.0'],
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
              'Java Edition target version: 26.4.1 (tracked in workspace version 0.3.0+26.4.1-26.70).',
              'Bedrock Edition support is inherited from Pumpkin and remains a work in progress.',
              'Bukkit, Spigot, Paper, and Fabric plugins are not supported; VantageMC uses Pumpkin’s native and WebAssembly plugin APIs.',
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
    lead: 'Compile VantageMC locally using Cargo and the repository’s pinned Rust toolchain.',
    sections: [
      {
        heading: 'Prerequisites',
        blocks: [
          {
            type: 'list',
            items: [
              'Rust toolchain matching rust-toolchain.toml (rust-version 1.97, edition 2024).',
              'Git for cloning the repository and switching between branches.',
              'A C/C++ linker (Visual Studio Build Tools on Windows, build-essential on Debian/Ubuntu, or Xcode CLI tools on macOS).',
            ],
          },
        ],
      },
      {
        heading: 'Clone & Build',
        blocks: [
          {
            type: 'code',
            title: 'Terminal',
            code: `git clone https://github.com/AtlasSolutionsMC/Vantage.git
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
        heading: 'Checking Out Feature Branches',
        blocks: [
          {
            type: 'code',
            title: 'Optional — Build the inventory integrity branch',
            code: `git clone -b feature/inventory-integrity https://github.com/AtlasSolutionsMC/Vantage.git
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
    lead: 'Start your compiled VantageMC binary, generate configuration files, and connect with a Minecraft client.',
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
            text: 'If you modify the source code, VantageMC inherits Pumpkin’s strict workspace lints (clippy all, nursery, pedantic, cargo denied, plus no unwrap/expect/panic).',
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
    lead: 'Changes in VantageMC that bring tick scheduling, raids, redstone, and block interactions closer to vanilla Java Edition.',
    sections: [
      {
        heading: 'Branch: feature/vanilla-gameplay-parity',
        blocks: [
          {
            type: 'paragraph',
            text: 'The vanilla gameplay parity work focuses on subtle behavioral mismatches between Pumpkin and the official Java Edition server:',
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
        heading: 'Scope of Changes',
        blocks: [
          {
            type: 'table',
            headers: ['Area', 'Key Modules'],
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
    lead: 'Hardening item handling across inventory clicks, crafting, furnace cooking, dispensers, recipe placement, and player death.',
    sections: [
      {
        heading: 'Branch: feature/inventory-integrity',
        blocks: [
          {
            type: 'paragraph',
            text: 'Stacked on top of feature/vanilla-gameplay-parity, this branch focuses on preventing item loss, duplication, or inconsistent state during common container operations.',
          },
          {
            type: 'list',
            items: [
              'Screen handler & crafting: preserves items correctly across clicks, crafting grids, and player inventory screen handlers.',
              'Cooking: guards furnace-like block entity fuel/smelt state transitions against item loss.',
              'Dispensers: protects dispenser item dispensing and callback execution from overwriting or dropping stacks unexpectedly.',
              'Recipe placement: safer Java Edition recipe placement helper logic for crafting grids.',
              'Death retention: improves item retention handling when a player dies.',
            ],
          },
        ],
      },
      {
        heading: 'Ongoing Work',
        blocks: [
          {
            type: 'callout',
            variant: 'info',
            title: 'Recipe Book & Advancements',
            text: 'Active development continues on full recipe book synchronization, ghost recipe packets, knowledge book unlocking, and container death regression tests.',
          },
        ],
      },
    ],
  },
  {
    slug: 'configuration',
    group: 'Server & Ecosystem',
    title: 'Server Configuration',
    lead: 'VantageMC uses TOML configuration files generated by Pumpkin’s pumpkin-config crate.',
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
              'In VantageMC’s parity branch, April Fools chat changes are disabled by default.',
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
    lead: 'Extend VantageMC using Pumpkin’s WebAssembly Component Model (WASI) and native Rust plugin APIs.',
    sections: [
      {
        heading: 'Dual-Licensed Plugin API',
        blocks: [
          {
            type: 'paragraph',
            text: 'While the VantageMC and Pumpkin server codebase is licensed under GPL-3.0, the plugin API crates (pumpkin-plugin-api and pumpkin-plugin-wit) are dual-licensed under MIT OR Apache-2.0 for maximum flexibility when developing plugins.',
          },
          {
            type: 'list',
            items: [
              'Powered by Wasmtime with Component Model and WASI P3 support.',
              'Sandboxed WASM execution isolates plugin faults from the core server.',
              'Native Rust plugin support is also available through the workspace runtime.',
            ],
          },
        ],
      },
      {
        heading: 'Important Note',
        blocks: [
          {
            type: 'callout',
            variant: 'warning',
            title: 'No Bukkit / Paper / Fabric Plugins',
            text: 'Because VantageMC is written entirely in Rust without a JVM, Java plugins (.jar) for Bukkit, Spigot, Paper, or Fabric cannot run on VantageMC.',
          },
        ],
      },
    ],
  },
  {
    slug: 'proxy',
    group: 'Server & Ecosystem',
    title: 'Proxy Setup',
    lead: 'Connect VantageMC behind Velocity, BungeeCord, or BungeeGuard proxies.',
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
