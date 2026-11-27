export interface ArchitectureSpec {
  label: string;
  val: string;
}

export interface ArchitectureNode {
  icon: string;
  title: string;
  subTitle: string;
  badge: string;
  description: string;
  specs: ArchitectureSpec[];
  code: string;
}

export const architectureNodes: Record<string, ArchitectureNode> = {
  directive: {
    icon: "📜",
    title: "Directives SOP",
    subTitle: "Layer 1: Deterministic Intent",
    badge: "INPUT_LAYER",
    description:
      "The entry point of the sovereign engine. Directives are authored in Markdown and YAML, ensuring that business logic is human-readable and machine-executable. The engine parses these into topologically sorted directed acyclic graphs (DAGs) of tasks.",
    specs: [
      { label: "Parsing Engine", val: "Tree-sitter / YAML-rs" },
      { label: "Validation", val: "Strict Schema Invariants" },
      { label: "Hot-Reload", val: "Instant (ReadDirectoryChangesW / inotify)" },
      { label: "Dual-Plane Mapping", val: "Plane 1 Engine / Plane 2 SMB" },
    ],
    code: `struct Directive {
  id: Uuid,
  sop_version: String,
  plane: ExecutionPlane,
  parameters: HashMap<String, Value>,
  invariants: Vec<SecurityInvariant>,
}`,
  },
  orchestration: {
    icon: "🧠",
    title: "Agent 99 Router",
    subTitle: "Layer 2: Intelligence Orchestration",
    badge: "LOGIC_LAYER",
    description:
      "The sovereign brain. Agent 99 evaluates directives, coordinates the 64 baseline agent profiles, routes tasks across primary/secondary/tertiary model slots, and executes autonomous self-annealing to extract architectural wisdom into institutional memory.",
    specs: [
      { label: "Routing Logic", val: "Semantic Intent & DAG Sorting" },
      { label: "Model Fallback", val: "Tri-Slot Redundancy (BYOK / Ollama)" },
      { label: "A2A Settlement", val: "Two-Phase Commit (2PC) Ledger" },
      { label: "Self-Annealing", val: "Institutional Memory Extraction" },
    ],
    code: `enum RoutingStrategy {
  LowLatency(Slot1),
  HighReasoning(Slot2),
  MassiveContext(Slot3),
  HumanInLoop(SapphireShield),
  EconomicZone(A2ELedger),
}`,
  },
  execution: {
    icon: "⚙️",
    title: "Axum Rust Core",
    subTitle: "Layer 3: High-Performance Runtime",
    badge: "EXECUTION_LAYER",
    description:
      "Built with Axum 0.8 and Tokio, the execution engine handles asynchronous swarm concurrency with sub-millisecond telemetry and zero production unwrap() panics. It runs deterministic Python/Rust tools with process sandboxing, command guards, and Git worktree isolation.",
    specs: [
      { label: "Async Runtime", val: "Tokio Multi-Threaded" },
      { label: "Web Framework", val: "Axum 0.8 Engine" },
      { label: "Telemetry Pipeline", val: "10Hz MessagePack Stream" },
      { label: "Persistence", val: "Transactional SQLite Atomicity" },
    ],
    code: `async fn execute_task(task: Task) -> Result<Output, AppError> {
  let handle = tokio::spawn(async move {
    engine.process_sandboxed(task).await
  });
  handle.await?
}`,
  },
  governance: {
    icon: "🛡️",
    title: "Sapphire Shield",
    subTitle: "Zero-Trust Governance & ADG v2",
    badge: "TRUST_LAYER",
    description:
      "The zero-trust gatekeeper. Sapphire Shield intercepts high-consequence capability requests (filesystem mutation, budget spend, shell execution) behind RequireAdmin RBAC and routes them to desktop or Android companion operators for signed approval with SHA-256 Merkle audit chains.",
    specs: [
      { label: "Auth Protocol", val: "Merkle Receipts & RequireAdmin RBAC" },
      { label: "Remote Oversight", val: "QR Pairing & Android Biometrics" },
      { label: "Integrity Engine", val: "Active Doc Guard (ADG v2)" },
      { label: "Fail-Closed Gate", val: "FR-11 Plane 2 & TADPOLE_SNAP_V2" },
    ],
    code: `fn verify_governance(proof: &MerkleProof, tx: &Transaction) -> bool {
  let root = state.get_audit_root();
  proof.verify(root, tx.digest())
}`,
  },
  memory: {
    icon: "💾",
    title: "Graph, SQLite & LanceDB Vault",
    subTitle: "Long-Term Sovereign Memory",
    badge: "DATA_LAYER",
    description:
      "Split-brain knowledge vault pairing default petgraph intelligence and SQLite/BM25 lexical search with optional LanceDB dense vector storage (--features vector-memory). Indexes Open Knowledge Format (OKF) records across three Force-Graph HUD modes with O(N) linear context compaction.",
    specs: [
      { label: "Default Retrieval", val: "petgraph + SQLite/BM25" },
      { label: "Optional Vectors", val: "LanceDB (768-dim, vector-memory)" },
      { label: "Code Graph", val: "Tree-sitter AST (Symbols / Memory / OKF)" },
      { label: "Compactor", val: "O(N) Linear & Tiered Compaction" },
    ],
    code: `let table = lancedb.open_table("sovereign_mem")
  .search(query_vector)
  .limit(10)
  .execute()
  .await?;`,
  },
};
