export interface GalleryItem {
  id: string;
  title: string;
  subtitle: string;
  route: string;
  category:
    | "core-ops"
    | "governance"
    | "intelligence"
    | "comms-workspace"
    | "engine-system";
  image: string;
  width: number;
  height: number;
  badge: string;
  description: string;
  details: string;
  keyFeatures: string[];
  techStack: string[];
}

export const GALLERY_CATEGORIES = [
  { id: "all", label: "All Screens", countLabel: "26" },
  { id: "core-ops", label: "Core Operations", countLabel: "6" },
  { id: "governance", label: "Governance & Security", countLabel: "2" },
  { id: "intelligence", label: "Intelligence & Store", countLabel: "8" },
  { id: "comms-workspace", label: "Comms & Workspaces", countLabel: "2" },
  { id: "engine-system", label: "Engine & System", countLabel: "8" },
] as const;

export const GALLERY_ITEMS: GalleryItem[] = [
  // ── Core Operations ──────────────────────────────────────────
  {
    id: "dashboard",
    title: "Operations Command Center",
    subtitle:
      "Real-time telemetry, 62 swarm nodes, and multi-slot model dispatching",
    route: "/dashboard",
    category: "core-ops",
    image: "/assets/gallery/gallery_dashboard.webp",
    width: 1662,
    height: 905,
    badge: "Operations Hub",
    description:
      "Central command-and-control surface monitoring 62 registered nodes, active agent states, budget burn rate, and live token throughput.",
    details:
      "Supports multi-slot LLM routing (Slot 1: Fast/Small, Slot 2: Mid-tier Reasoning, Slot 3: Deep Socratic Auditor). Includes detachable portal windows to mirror execution panels onto external monitors.",
    keyFeatures: [
      "62 registered swarm nodes with 10Hz live pulse stream",
      "Multi-slot dynamic routing per agent (Flash, Pro, Claude, Local)",
      "Departmental budget utilization & token metrics",
      "Detachable native portal windows for multi-monitor setups",
    ],
    techStack: [
      "React 19",
      "Zustand",
      "Axum Rust Engine",
      "WebSockets",
      "Tauri 2.0",
    ],
  },
  {
    id: "org-chart",
    title: "Swarm Agent Hierarchy Org Chart",
    subtitle:
      "Topological leadership tree, strategic command, and subagent recruitment",
    route: "/org-chart",
    category: "core-ops",
    image: "/assets/gallery/gallery_org_chart.webp",
    width: 1662,
    height: 905,
    badge: "Organizational Tree",
    description:
      "Hierarchical visual organization chart mapping the sovereign swarm structure from Executive Command down to tactical specialists.",
    details:
      "Visualizes the Strategic CEO node, Alpha Field Commanders, Domain Department Leads (Engineering, Research, Governance), and dynamic ephemeral task workers with visual recursion bounds.",
    keyFeatures: [
      "Topological command hierarchy with strict delegation chains",
      "Alpha Commander auto-orchestration for parallel work streams",
      "Ephemeral worker recruitment with depth boundary enforcement",
      "Real-time status indicators (Active, Idle, Awaiting HITL Approval)",
    ],
    techStack: [
      "React Flow / D3 SVG",
      "Zustand Role Store",
      "Recursive Tree Walker",
    ],
  },
  {
    id: "missions-live",
    title: "Missions Live Operations Board",
    subtitle:
      "Topological Kahn DAG scheduler, cluster objectives, and agent coordination",
    route: "/missions",
    category: "core-ops",
    image: "/assets/gallery/gallery_missions_live.webp",
    width: 1662,
    height: 905,
    badge: "Mission Control",
    description:
      "Interactive mission orchestration board where user objectives are decomposed into topologically sorted Directed Acyclic Graphs (DAGs).",
    details:
      "Implements Kahn algorithm DAG dependency ordering, parallel agent task allocation, live token expenditure telemetry, and real-time Socratic feedback prompts.",
    keyFeatures: [
      "Kahn DAG dependency topological sorting",
      "Dynamic agent cluster assignment with dedicated budgets",
      "Live Socratic dialogue for human-assisted problem solving",
      "Real-time token cost and execution time telemetry",
    ],
    techStack: [
      "Kahn DAG Engine",
      "EventBus Telemetry",
      "Zustand Workspace Store",
    ],
  },
  {
    id: "missions-history",
    title: "Missions Flight Recorder & Run History",
    subtitle:
      "Forensic master-detail audit records, replayable traces, and step outcomes",
    route: "/missions?view=history",
    category: "core-ops",
    image: "/assets/gallery/gallery_missions_history.webp",
    width: 1662,
    height: 905,
    badge: "Flight Recorder",
    description:
      "Master-detail mission history log providing full forensic replayability for all autonomous swarm operations.",
    details:
      "Captures step-by-step tool invocations, agent thoughts, cryptographic hashes, model token usage, and outcome certificates for total operational accountability.",
    keyFeatures: [
      "Master-detail audit inspection with millisecond step timing",
      "Full input/output transcript capture with token attribution",
      "Filterable by completion status (Success, Failed, Halted, Aborted)",
      "One-click mission cloning and parameter re-execution",
    ],
    techStack: ["IndexedDB History", "LanceDB Vector Store", "SQLite Storage"],
  },
  {
    id: "smb-practice",
    title: "SMB Practice Scenario Sandbox",
    subtitle:
      "Isolated mock business twins, fact-based workflows, and safe operator training",
    route: "/smb-practice",
    category: "core-ops",
    image: "/assets/gallery/gallery_smb_practice.webp",
    width: 1662,
    height: 905,
    badge: "Sandbox Twin",
    description:
      "Plane 2 isolated digital twin sandbox simulating real-world small and medium business environments for risk-free operator verification.",
    details:
      "Provides Mock-1-Product and Mock-2-Service pre-configured company environments with local fact-based workflows, simulated inventory, invoices, and strict server verification.",
    keyFeatures: [
      "Isolated practice companies (Mock Product & Service twins)",
      "Server-verified business decision approval cycles",
      "Pre-run validation ensuring zero data egress outside the sandbox",
      "Downloadable audit reports with cryptographic integrity checks",
    ],
    techStack: ["Plane 2 Sandbox", "Business API Engine", "Axum Rust Service"],
  },
  {
    id: "scheduled-jobs",
    title: "Scheduled Jobs Cron Automation",
    subtitle:
      "Autonomous UNIX cron scheduling, budget guards, and repetitive task triggers",
    route: "/scheduled-jobs",
    category: "core-ops",
    image: "/assets/gallery/gallery_scheduled_jobs.webp",
    width: 1662,
    height: 905,
    badge: "Job Scheduler",
    description:
      "Background scheduler providing standard UNIX cron expression orchestration for autonomous periodic agent workflows.",
    details:
      "Enforces hard per-job token and dollar budgets, backoff policies on failure, and real-time execution result tracking across swarm members.",
    keyFeatures: [
      "5-part UNIX cron syntax parser with human-readable previews",
      "Per-job hard budget guards preventing runaway execution loops",
      "Direct mapping to agent roles or reusable multi-step workflows",
      "Execution run history with error diagnostics and logs",
    ],
    techStack: [
      "Croner / Tokio Cron",
      "Zustand Scheduler Store",
      "Axum Rust Kernel",
    ],
  },

  // ── Governance & Security ─────────────────────────────────────
  {
    id: "oversight",
    title: "Sapphire Shield Oversight & Action Ledger",
    subtitle:
      "Human-in-the-loop verification gates, Merkle audit log, and emergency kill switches",
    route: "/oversight",
    category: "governance",
    image: "/assets/gallery/gallery_oversight.webp",
    width: 1662,
    height: 905,
    badge: "HITL Governance",
    description:
      "The core governance nexus of Tadpole OS, establishing uncompromising human oversight over autonomous agent capabilities.",
    details:
      "Every tool invocation requiring system modifications, external communications, or high resource expenditure pauses at a cryptographic HITL gate pending human approval.",
    keyFeatures: [
      "Human-in-the-loop approval gates with full parameter inspection",
      "Immutable cryptographic Merkle ledger of all governance decisions",
      "Global kill switch and emergency engine freeze protocols",
      "Swarm intelligence optimization traces with alpha proposal review",
    ],
    techStack: [
      "Sapphire Shield Engine",
      "Merkle Tree Auditing",
      "Ed25519 Signing",
    ],
  },
  {
    id: "security",
    title: "Security & Privacy Shield Dashboard",
    subtitle:
      "Zero-trust resource quotas, Ed25519 operator signing keys, and boundary controls",
    route: "/security",
    category: "governance",
    image: "/assets/gallery/gallery_security.webp",
    width: 1662,
    height: 905,
    badge: "Zero-Trust Shield",
    description:
      "Defense-in-depth dashboard for RequireAdmin RBAC, Privacy Shield local provider routing, Ed25519 operator signing, and cryptographic session authorization.",
    details:
      "Allows operators to import ephemeral in-memory Ed25519 signing keys, monitor agent memory quotas, inspect Merkle chain integrity, and configure Privacy Shield local routing plus TADPOLE_SNAP_V2 encrypted backups.",
    keyFeatures: [
      "Operator Ed25519 signing key import (memory-only retention)",
      "Deterministic Merkle integrity scoring for system states",
      "Resource quota allocation per agent cluster (CPU, memory, tokens)",
      "Automated defense matrix with real-time anomaly detection",
    ],
    techStack: [
      "Web Crypto API",
      "Ed25519 Cryptography",
      "Zustand Security Store",
    ],
  },

  // ── Intelligence & Store ──────────────────────────────────────
  {
    id: "models",
    title: "Model Providers & Vault Manager",
    subtitle:
      "Multi-slot local GGUF and cloud API keys with PBKDF2 vault encryption",
    route: "/models",
    category: "intelligence",
    image: "/assets/gallery/gallery_models.webp",
    width: 1662,
    height: 905,
    badge: "Model Vault",
    description:
      "Provider management interface managing local engines (Ollama, LM Studio, vLLM) and sovereign cloud connections (Gemini, Anthropic, OpenAI, Groq).",
    details:
      "Protected by an AES-GCM encrypted vault requiring operator password unlocking, with automated inactivity lock timers and cross-tab session synchronization.",
    keyFeatures: [
      "AES-GCM client-side vault with PBKDF2 password derivation",
      "Support for local models (GGUF, Ollama) and cloud APIs",
      "Active model slot mapping (Slot 1: Fast, Slot 2: Mid, Slot 3: Reasoning)",
      "Inactivity auto-lock timer with cross-tab BroadcastChannel sync",
    ],
    techStack: ["AES-GCM Web Crypto", "PBKDF2", "Zustand Vault Store"],
  },
  {
    id: "model-store",
    title: "Intelligence Model Store Weights",
    subtitle:
      "Direct local pulling of quantized open-source weights (Gemma, Llama, Qwen)",
    route: "/infra/model-store",
    category: "intelligence",
    image: "/assets/gallery/gallery_model_store.webp",
    width: 1662,
    height: 905,
    badge: "Model Weights",
    description:
      "In-app local weights catalog enabling one-click discovery, downloading, and verification of open-weight neural models.",
    details:
      "Features curated models optimized for agent tool execution, code generation, vision, and reasoning with memory footprint recommendations.",
    keyFeatures: [
      "Curated open-weight catalog (Gemma 2, Llama 3.3, Qwen 2.5 Coder)",
      "Quantization tags (Q4_K_M, Q8_0, FP16) and RAM footprint guidance",
      "One-click pull directly to local Ollama / vLLM runtime",
      "Offline execution verification without cloud connectivity",
    ],
    techStack: [
      "Ollama Engine API",
      "HuggingFace Hub Registry",
      "Axum Rust Backend",
    ],
  },
  {
    id: "store",
    title: "Industry Templates Marketplace",
    subtitle:
      "81 swarm templates (12 verified flagships, 69 starters) across 38 canonical industries",
    route: "/store",
    category: "intelligence",
    image: "/assets/gallery/gallery_store.webp",
    width: 1662,
    height: 905,
    badge: "Template Store",
    description:
      "Contract-validated marketplace covering 38 industries, 246 installable agent profiles, 342 Swarm Architect personas, and 13 declarative eval suites.",
    details:
      "Supports one-click catalog installs or custom .zip imports from the Guided and Advanced Swarm Architect with canonical content_sha256 digests, Dual-Plane FR-11 permission checks, and Open Knowledge Format (OKF) playbooks.",
    keyFeatures: [
      "81 public swarms (12 verified flagships + 69 starters) across 38 industries",
      "Dual-Experience Swarm Architect with Guided and Advanced modes plus draft recovery",
      "Multi-slot defaults pairing ollama-cloud (gemma4:31b-cloud) with ollama (gemma4:e4b)",
      "Pre-export capability disclosure, Dual-Plane FR-11 firewall, and SHA-256 digests",
    ],
    techStack: [
      "Template Registry API",
      "JSON Schema v1 Contracts",
      "Zustand Store",
    ],
  },
  {
    id: "mcp-store",
    title: "MCP Connectors Registry Hub",
    subtitle:
      "MCP 2026-07-28 streamable HTTP and stdio servers with reviewed blueprint locks",
    route: "/mcp-store",
    category: "intelligence",
    image: "/assets/gallery/gallery_mcp_store.webp",
    width: 1662,
    height: 905,
    badge: "MCP Protocol",
    description:
      "Reviewed Model Context Protocol (MCP) connector registry pairing runtime secret placeholders with exact server:tool capability grants.",
    details:
      "Includes 4 reviewed Python MCP blueprints (generic-crm, smb-accounting, hardware-edge, local-log-scanner) with connector-lock.json SHA-256 dependency provenance and transport-owned HTTP header guards.",
    keyFeatures: [
      "MCP 2026-07-28 streamable HTTP and stdio transports with reserved header guards",
      "Exact server:tool authorization filtering (wildcards and ENGINE_PRIVATE_ENV_VARS blocked)",
      "4 reviewed Python blueprints with SHA-256 connector-lock.json provenance",
      "Runtime secret placeholder wizard keeping API credentials out of blueprints",
    ],
    techStack: ["Model Context Protocol", "JSON-RPC 2.0", "Connector Lockfile"],
  },
  {
    id: "customer-catalog",
    title: "Customer Catalog & Outward A2A Gateway",
    subtitle:
      "Agent-to-Agent card publishing, company information compilation, and product search",
    route: "/customer-catalog",
    category: "intelligence",
    image: "/assets/gallery/gallery_customer_catalog.webp",
    width: 1662,
    height: 905,
    badge: "A2A Gateway",
    description:
      "External-facing agent gateway for publishing structured company agent cards and enabling Agent-to-Agent (A2A) e-commerce protocols.",
    details:
      "Compiles business info cards, CSV product catalogs, and supported skills into machine-readable JSON schemas consumed by external partner agents.",
    keyFeatures: [
      "Automatic compilation of info cards into callable agent skills",
      "CSV product and services catalog ingestion with vector indexing",
      "Live preview of outward `/a2a/v1/company-agent-card.json` schema",
      "Interactive catalog search tester for semantic query verification",
    ],
    techStack: [
      "A2A Standard Protocol",
      "CSV Parser",
      "Vector Embedding Search",
    ],
  },
  {
    id: "neural-map",
    title: "Neural Knowledge Map & Symbol Graph",
    subtitle:
      "AST dependency graph with 7,205 symbols, 43,517 edges, and BFS Pathfinder",
    route: "/intelligence/map",
    category: "intelligence",
    image: "/assets/gallery/gallery_neural_map.webp",
    width: 1662,
    height: 905,
    badge: "AST Knowledge",
    description:
      "Real-time interactive symbol and dependency visualization mapping the entire codebase AST into memory.",
    details:
      "Renders thousands of functions, classes, and modules with BFS dependency pathfinding, Open Knowledge Format (OKF) memory, and cycle detection.",
    keyFeatures: [
      "7,205 indexed symbols and 43,517 relationship edges",
      "Interactive BFS shortest-path dependency pathfinder",
      "Three view modes: Symbolic AST, Memory Graph, and OKF Knowledge Concepts",
      "Anomaly and dependency circularity detection panel",
    ],
    techStack: [
      "Canvas 2D / WebGL Graph Engine",
      "OKF Memory",
      "Tree-Sitter AST",
    ],
  },
  {
    id: "agents",
    title: "Swarm Agent Directory & Roster",
    subtitle:
      "Comprehensive worker roster, dynamic role assignments, and token quotas",
    route: "/agents",
    category: "intelligence",
    image: "/assets/gallery/gallery_agents.webp",
    width: 1662,
    height: 905,
    badge: "Agent Roster",
    description:
      "Dedicated directory for inspecting and managing every active and standby autonomous agent in the operating system.",
    details:
      "Displays agent operational status, assigned department, allocated model slots, accumulated token expenditure, and active tool capabilities.",
    keyFeatures: [
      "Filterable by department (Operations, Engineering, Research, Governance)",
      "Fine-grained tool and workflow assignment per agent",
      "Per-agent token budget caps and spend tracking",
      "Quick-edit drawer for prompt directives and temperature parameters",
    ],
    techStack: ["Zustand Agent Store", "Role Taxonomy Engine", "React 19"],
  },
  {
    id: "skills",
    title: "Swarm Skills & Tools Matrix",
    subtitle:
      "Deterministic Python execution scripts, workflows, and event hooks registry",
    route: "/skills",
    category: "intelligence",
    image: "/assets/gallery/gallery_skills.webp",
    width: 1662,
    height: 905,
    badge: "Skills & Tools",
    description:
      "Central registry for all deterministic execution tools, composable multi-step workflows, and automated event hooks.",
    details:
      "Contains validated Layer 3 Python tools adhering to the 3-layer architecture, with schema parameter validation, execution sandboxing, and test runners.",
    keyFeatures: [
      "Deterministic Python tool manifests with JSON Schema verification",
      "Multi-step workflow chaining with output-to-input parameter piping",
      "Pre-execution and post-execution security event hooks",
      "MCP Lab interactive tester for verifying tool responses",
    ],
    techStack: [
      "JSON Schema Validator",
      "Python 3 Runtime",
      "Zustand Skill Store",
    ],
  },

  // ── Comms & Workspaces ────────────────────────────────────────
  {
    id: "standups",
    title: "Voice Interface & Agent Standups Hub",
    subtitle:
      "Real-time WebRTC audio hub, live speech synthesis, and mission transcripts",
    route: "/standups",
    category: "comms-workspace",
    image: "/assets/gallery/gallery_standups.webp",
    width: 1662,
    height: 905,
    badge: "Voice Hub",
    description:
      "Voice communication and synchronized meeting area where operators converse directly with agent cluster commanders.",
    details:
      "Provides real-time speech-to-text input, low-latency synthesized audio playback, speaker attribution, and timestamped transcripts of all mission briefings.",
    keyFeatures: [
      "Real-time voice interface with Web Speech / Whisper integration",
      "Live synchronized meeting transcript with speaker turn tracking",
      "Speaker visualizer reflecting agent reasoning and voice activity",
      "Direct voice command dispatching to active mission clusters",
    ],
    techStack: ["Web Audio API", "Whisper STT", "Kokoro / ElevenLabs TTS"],
  },
  {
    id: "workspaces",
    title: "Workspaces & Cluster Storage",
    subtitle:
      "Sandboxed branch management, file system trees, and cluster sync status",
    route: "/workspaces",
    category: "comms-workspace",
    image: "/assets/gallery/gallery_workspaces.webp",
    width: 1662,
    height: 905,
    badge: "Workspaces",
    description:
      "Cluster-isolated file system and workspace management environment maintaining strict execution boundaries between swarms.",
    details:
      "Enables independent git worktree-style branch creation, sandboxed artifact storage, branch merge approvals, and disk utilization telemetry.",
    keyFeatures: [
      "Isolated cluster sandboxes preventing cross-swarm file contamination",
      "Git branch management with operator approval for code merges",
      "Real-time disk quota utilization and file size tracking",
      "Synchronized multi-window file change broadcast notifications",
    ],
    techStack: ["Tauri FS API", "Git Worktrees", "Zustand Workspace Store"],
  },

  // ── Engine & System ───────────────────────────────────────────
  {
    id: "engine",
    title: "Sovereign Axum Engine Telemetry",
    subtitle:
      "Real-time CPU/memory hardware load, connection state, and 10Hz event stream",
    route: "/engine",
    category: "engine-system",
    image: "/assets/gallery/gallery_engine.webp",
    width: 1662,
    height: 905,
    badge: "Axum Engine",
    description:
      "Low-level performance monitor tracking the sovereign Rust Axum engine kernel backing Tadpole OS.",
    details:
      "Displays real-time hardware telemetry: CPU utilization, RSS memory footprint, WebSocket latency, active worker threads, and recruitment velocities.",
    keyFeatures: [
      "Real-time CPU and resident memory usage meters",
      "WebSocket connection health with microsecond latency ping",
      "High-frequency Neural Pulse telemetry stream graph",
      "Kernel version string and compilation profile verification",
    ],
    techStack: [
      "Rust Axum Kernel",
      "Tokio Async Runtime",
      "Canvas Telemetry Graph",
    ],
  },
  {
    id: "benchmarks",
    title: "Performance & Token Benchmarks",
    subtitle:
      "Mean latency, P95 metrics, backtest speedups, and token efficiency runs",
    route: "/benchmarks",
    category: "engine-system",
    image: "/assets/gallery/gallery_benchmarks.webp",
    width: 1662,
    height: 905,
    badge: "Benchmarks",
    description:
      "Comprehensive benchmarking suite measuring swarm execution speed, token utilization, and state-machine optimizations.",
    details:
      "Tracks historical test runs, mean latency, 95th percentile response times, and compares linear unoptimized pipelines against compiled DAG execution.",
    keyFeatures: [
      "Mean execution time and P95 latency distribution tracking",
      "Swarm speedup metrics comparing baseline vs state-machine modes",
      "Historical run telemetry with pass/fail regression charts",
      "Exportable benchmark reports for performance certification",
    ],
    techStack: [
      "Benchmark Suite",
      "Chart.js / SVG Charts",
      "Axum Rust Telemetry",
    ],
  },
  {
    id: "analytics",
    title: "Swarm Dual-Trace Playback & Analytics",
    subtitle:
      "Step-by-step hypothesis verification, probe execution, and optimization traces",
    route: "/analytics",
    category: "engine-system",
    image: "/assets/gallery/gallery_analytics.webp",
    width: 1662,
    height: 905,
    badge: "Dual-Trace",
    description:
      "Advanced dual-trace comparative analytics comparing baseline reasoning paths against synthesized programmatic state models.",
    details:
      "Allows operators to step through execution traces side-by-side, inspecting discriminative probes, model revisions, and verified backtest parity.",
    keyFeatures: [
      "Side-by-side dual-trace playback (Baseline vs Optimized Model)",
      "Step-by-step hypothesis and probe code snippet examination",
      "100% backtest parity verification indicator",
      "Time-scrubbing playback controls for forensic post-mortems",
    ],
    techStack: ["Dual-Trace Engine", "Monaco Code View", "Zustand Store"],
  },
  {
    id: "docs",
    title: "System Documentation & Field Manual",
    subtitle:
      "Modular Markdown-driven CMS, architecture invariants, and developer guide",
    route: "/docs",
    category: "engine-system",
    image: "/assets/gallery/gallery_docs.webp",
    width: 1662,
    height: 905,
    badge: "Documentation",
    description:
      "In-app documentation and knowledge base detailing architectural invariants, API contracts, and operator guidelines.",
    details:
      "Powered by a modular Markdown CMS with live category filtering, table of contents navigation, and searchable developer specifications.",
    keyFeatures: [
      "Searchable architectural documentation with deep link headers",
      "3-Layer Architecture principles (Directives, Orchestration, Execution)",
      "API endpoint specifications and JSON payload schemas",
      "Offline documentation access without external web dependencies",
    ],
    techStack: ["React Markdown", "TOC Generator", "Static CMS Service"],
  },
  {
    id: "settings",
    title: "OS Settings & System Configuration",
    subtitle:
      "Axum kernel connection URLs, governance thresholds, themes, and backups",
    route: "/settings",
    category: "engine-system",
    image: "/assets/gallery/gallery_settings.webp",
    width: 1662,
    height: 905,
    badge: "Settings",
    description:
      "Central system configuration dashboard for fine-tuning operating system parameters, connection strings, and security policies.",
    details:
      "Configures Tadpole OS backend endpoints, remote oversight server synchronization, visual theme density (Zinc, Slate, Cyberpunk), and automated snapshot backups.",
    keyFeatures: [
      "Backend URL and WebSocket endpoints configuration",
      "Governance sensitivity thresholds and automatic failover rules",
      "Theme customization (Theme palette, interface density, reduced motion)",
      "Database snapshot backup and restoration utilities",
    ],
    techStack: [
      "Zustand Settings Store",
      "LocalStorage Persistence",
      "CSS Variables",
    ],
  },
  {
    id: "swarm-pulse",
    title: "Detached Swarm Pulse Real-Time Stream",
    subtitle:
      "High-frequency telemetry window running in an independent native viewport",
    route: "/detached/swarm-pulse",
    category: "engine-system",
    image: "/assets/gallery/gallery_swarm_pulse.webp",
    width: 1662,
    height: 905,
    badge: "Detached Window",
    description:
      "Independent high-frequency telemetry window designed to be detached and placed on secondary operational monitors.",
    details:
      "Renders the live pulse wave stream, CPU/memory gauges, active agent counts, and recruiting velocity with zero overhead on the main application viewport.",
    keyFeatures: [
      "Detachable multi-window architecture powered by Tauri / Web APIs",
      "Zero layout overhead for continuous secondary screen monitoring",
      "Direct WebSocket subscription to kernel telemetry events",
      "High-contrast telemetry graphing optimized for wall-mount displays",
    ],
    techStack: ["Tauri WebviewWindow", "Canvas Grapher", "Tokio Stream"],
  },
  {
    id: "detached-chat",
    title: "Detached Sovereign Chat Dialog Terminal",
    subtitle:
      "Dedicated operator terminal for direct conversational guidance and execution logs",
    route: "/detached/chat",
    category: "engine-system",
    image: "/assets/gallery/gallery_detached_chat.webp",
    width: 1662,
    height: 905,
    badge: "Detached Terminal",
    description:
      "Standalone conversational interface allowing operators to communicate with the swarm without switching away from other operational views.",
    details:
      "Supports multi-turn socratic queries, streaming token generation, slash command shortcuts, and direct execution of Layer 3 deterministic scripts.",
    keyFeatures: [
      "Dedicated pop-out window with full keyboard accessibility",
      "Markdown rendering with syntax-highlighted code blocks",
      "Direct slash-command routing (/goal, /schedule, /plan, /browser)",
      "Cross-window message synchronization via BroadcastChannel",
    ],
    techStack: [
      "BroadcastChannel API",
      "Markdown Renderer",
      "Streaming LLM Client",
    ],
  },
  {
    id: "engine-health",
    title: "Axum Rust Kernel Health API Endpoint",
    subtitle:
      "Microsecond-latency JSON health probe verifying node counts, uptime, and state",
    route: "/v1/engine/health",
    category: "engine-system",
    image: "/assets/gallery/gallery_engine_health.webp",
    width: 1662,
    height: 905,
    badge: "Kernel API",
    description:
      "Raw Axum Rust kernel `/v1/engine/health` REST endpoint providing programmatic observability into the underlying runtime state.",
    details:
      "Responds in sub-millisecond time with engine status (e.g. tadpole_warming_rust / active), registered node counts, kernel uptime, and cryptographic build hashes.",
    keyFeatures: [
      "Sub-millisecond REST JSON response from native Rust kernel",
      "Exposes registered nodes count (62 active nodes)",
      "Kernel build version and compilation timestamp verification",
      "Essential probe for Kubernetes, Docker, and systemd health monitors",
    ],
    techStack: ["Rust Axum", "Serde JSON", "Tokio Async Network Stack"],
  },
];
