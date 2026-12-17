export interface ImpactDelta {
  company: string;
  metric: string;
  before: string;
  after: string;
  delta: string;
  detail: string;
}

export interface Project {
  slug: string;
  name: string;
  status: string;
  period: string;
  tagline: string;
  summary: string;
  url: string;
  metrics: string[];
  highlights: string[];
  stack: string[];
}

export interface CareerEntry {
  hash: string;
  tag?: string;
  company: string;
  role: string;
  period: string;
  location: string;
  context: string;
  impact: string[];
  bullets: string[];
  stack: string[];
}

export interface CiCheck {
  name: string;
  duration: string;
  command: string;
  summary: string;
  logs: string[];
}

export interface StackCategory {
  name: string;
  items: string[];
}

export const PROFILE = {
  name: 'Dimitrije Dragašević',
  handle: 'DimitrijeDragasevic',
  title: 'Principal-Track Systems, Applied AI & Platform Architect · Rust · TypeScript · Python',
  summary:
    'Belgrade-based systems architect, product builder, and applied AI engineer with 9+ years designing Tier-0 cloud architectures, autonomous engineering harnesses, and category-defining products from zero to production—at Sysdig ($2.5B+), Terraform Labs, Daon, United Cloud, Andromeda Protocol, and Atum Labs. Creator of Makefast (17-crate Rust CoW fork/replay & autonomous remediation platform) and Founder of Reassistant.ai (disrupting Serbia’s fragmented real-estate market with source-attributed AI intelligence & publishing).',
  location: 'Belgrade, Serbia (CET)',
  availability: 'Remote via EOR or B2B · EU & US-morning overlap · no visa sponsorship needed · available within 2 weeks',
  email: 'dimitrije.dragasevic@gmail.com',
  phone: '+381 60 3732526',
  github: 'https://github.com/DimitrijeDragasevic',
  linkedin: 'https://www.linkedin.com/in/dimitrije-dragasevic-14962114b/',
  website: 'https://reassistant.ai',
  education: 'B.Sc. (Applied Studies) in Engineering — Belgrade Business and Arts Academy of Applied Studies',
  certification: 'Software Security Practitioner — Quality Assurance (Security Compass)',
};

export const IMPACT_DELTAS: ImpactDelta[] = [
  {
    company: 'Reassistant.ai',
    metric: 'Real-Estate Market Intelligence & Transparency (Product + Engineering)',
    before: 'Fragmented, opaque market across 27 portals with duplicate listings, hidden CGI renders & guesswork pricing',
    after: 'Unified source-attributed intelligence over ~120k+ listings: EUR/m2 benchmarks, rent/NOI underwriting, 95.4% vision eval (0 FP) & 1.3s analytical queries',
    delta: 'Category-defining product',
    detail: 'Solo-built 2 Next.js 16 apps + Rust tokio crawler + 93+ raw SQL migrations (60s -> 1.3s, 600 MB dead indexes pruned) + Reassistant Publish CMS + autonomous Claude Code repair agents.',
  },
  {
    company: 'Makefast',
    metric: 'Pre-Merge Verification & Autonomous Incident Remediation',
    before: 'Flaky staging environments, unverified PR blast radius & manual 3 AM incident reproduction',
    after: '17-crate Rust platform: CoW system/DB/microVM forks, sealed Tri-Fork replay, 3-role AI Review Council & OS-sandboxed self-healing fix PRs',
    delta: '17 crates · 258 modules',
    detail: 'APFS/Btrfs/ZFS/Firecracker/CRIU forks, HTTP 599 egress seal, pure-Rust PNG diff, 18-tool RFC 9728 MCP, Bazel REAPI v2 cache, OTLP/ClickHouse & 9-service local AWS emulator.',
  },
  {
    company: 'Atum Labs',
    metric: 'Tier-0 Multi-Chain Settlement Architecture & Platform Ownership',
    before: 'No production cloud architecture · 35m deploys · 23% failure rate · 45m manual MTTR',
    after: 'Architected & operated 32 microservices across 4 envs: 100% uptime, 8m deploys (-77%), 3% failures (-87%), 2m MTTR (-95%), -35% spend',
    delta: '100% uptime · sole architect',
    detail: 'Designed from scratch in modular Terraform (150+ GCP resources), HA PostgreSQL with sub-second failover, 15-day zero-downtime K8s migration, per-PR ephemeral envs & zero static keys.',
  },
  {
    company: 'Reassistant.ai',
    metric: 'Fail-Closed Vision & LLM Evaluation Engineering',
    before: 'Unverified LLM prompts & photo galleries mixing real flats with developer CGI renders',
    after: '95.4% per-photo accuracy · 0/197 false positives · 24/24 renders caught · SHA-256 prompt/schema CI locks',
    delta: '0 false positives',
    detail: 'Claude structured extraction with pg_try_advisory_lock claims, prompt caching, strict enum/range sanitizers, and 51 deterministic Playwright journeys backed by stub LLM servers.',
  },
  {
    company: 'Andromeda Protocol',
    metric: 'Rust CosmWasm OS Upgrade & Cross-Chain Velocity',
    before: 'CosmWasm 1.5.7 · 950 KB CW721 WASM exceeding chain limits · manual multi-chain releases',
    after: 'CosmWasm 2.2 · 750 KB CW721 (-21%) · +25% release frequency · Rust IBC harness & Astroport/Osmosis Socket ADOs',
    delta: '-21% WASM · +25% velocity',
    detail: 'Led cross-functional team of 7–8; shipped 23 merged PRs in andromedaprotocol/andromeda-core, Rust Deployer CI, Interchain AOS (cw-orch/MultiTest), and Armor Playwright E2E.',
  },
];

export const PROJECTS: Project[] = [
  {
    slug: 'reassistant',
    name: 'Reassistant.ai',
    status: 'LIVE PROD · FOUNDER',
    period: 'Jun 2026 – Present',
    tagline: 'Disrupting Serbian residential real estate with source-attributed AI market intelligence & publishing',
    summary:
      'Built solo from zero to production (2,300+ commits): transforms an opaque, fragmented housing market into verifiable, evidence-backed decisions for buyers, sellers, agents, and investors—combining a 27-portal Rust ingestion engine, predictive pricing & investor underwriting models, fail-closed Claude/OpenAI Vision pipelines, Reassistant Publish CMS, and self-healing worktree agents.',
    url: 'https://reassistant.ai',
    metrics: ['27 portals · ~120k+ listings', '2,300+ solo commits', '60s → 1.3s queries', '95.4% vision eval (0 FP)'],
    highlights: [
      'Market-changing product & predictive underwriting: evidence-attributed pricing benchmarks across Serbia (hierarchical EUR/m2 area medians, size-banded rent-estimation ladders, visual-condition adjustments, investor yield/NOI/break-even what-if scenarios) engineered to fail closed when comparable evidence is thin, paired with Reassistant Publish (agency/seller CMS with photo normalization & multi-portal syndication).',
      'Distributed Rust (tokio) ingestion engine: concurrent crawler across 27 sale, house, and rental feeds with per-host rate lanes, yielding in-process gallery drains, dual exponential throttle cooldowns, dynamic EUR/m2 slice partitioning past 100-page caps, cross-source deduplication with storey vetoes, and fail-closed per-scope aging via narrow UNNEST writes.',
      'Fail-closed LLM & Vision architecture: Claude structured attribute extraction (session-scoped pg_try_advisory_lock claims decoupled from planner scans, prompt caching, strict enum/range sanitizers, zero-redirect SDK hardening) + OpenAI Vision gallery scoring (24/24 developer CGI renders caught, 95.4% accuracy, 0/197 false positives) locked by SHA-256 prompt/schema drift guards in CI.',
      'Autonomous self-healing engineering & Postgres/CI depth: headless Claude Code triage & parser-repair agents in throwaway git worktrees (path-scoped Edit allowlists, scrubbed secrets, spend caps, cargo clippy/nextest gates); 93+ raw SQL migrations (zero ORM, 60s -> 1.3s analytical queries via generation-keyed filter projections & dropping 600 MB dead indexes); cross-domain HMAC-SHA256 auth + 60s SSO; AST/migration-aware affected_tests.py orchestrating Rust Postgres proofs, 3,500+ sharded Vitest tests, mypy --strict, and 51 stub-LLM Playwright journeys.',
    ],
    stack: ['Rust', 'Tokio', 'TypeScript', 'Next.js 16', 'React 19', 'Python', 'PostgreSQL (Raw SQL)', 'Claude API', 'OpenAI Vision', 'Playwright', 'Vitest'],
  },
  {
    slug: 'makefast',
    name: 'Makefast v1.0',
    status: 'APACHE-2.0 · CREATOR',
    period: 'Nov 2026 – Present',
    tagline: '17-crate Rust platform for CoW stateful system forks, deterministic replay, AI PR governance & autonomous remediation',
    summary:
      'Flagship systems-engineering platform (17 Rust crates, 258 Rust modules, 745 commits, Apache-2.0) + embedded air-gapped React 19/TypeScript Web Console (rust-embed + VAPID Web Push) & ratatui TUI. Unifies Copy-on-Write OS/DB/microVM forking, network-sealed Tri-Fork proof replay, asymmetric PR risk gating, OS-sandboxed self-healing agents, remote build caching, and full OTLP/ClickHouse observability in a single binary.',
    url: 'https://github.com/DimitrijeDragasevic/makefast',
    metrics: ['17 Rust crates · 258 modules', '745 commits', '18-tool MCP + 3-role AI Council', '9-service local AWS emulator'],
    highlights: [
      'Stateful CoW System, DB & microVM Forking (mf-fork): APFS/Btrfs/ZFS/XFS reflink cloning, PK/FK-preserving relational ShadowMasker, Firecracker & Cloud Hypervisor Unix-socket microVM snapshot restore, CRIU checkpoints, PreparedNetnsPool, LimaVmDriver, PostgresForkDaemon & Neon TLS v2 branching.',
      'Deterministic Tri-Fork Proof & Sealed Replay (mf-replay, mf-browser, mf-runner): HTTP/1.1 recorder with network-sealed HTTP 599 egress stubbing, Base-A/Base-B/Candidate noise-subtracting prover, #![forbid(unsafe_code)] pure-Rust PNG codec & heatmap diff, supervised Headless Chrome CDP + Twin-Fork DeFlaker, GitHub Actions ${{ }} evaluator with CoW mid-job resume, Bazel REAPI v2 CAS/ActionCache (untrusted PR 403 guard), and SLSA v1.0 provenance.',
      'OS-Sandboxed Autonomous Remediation & Incident Auto-Repro (mf-agent, mf-incident): macOS Seatbelt (sandbox-exec) & Linux bubblewrap network-denied multi-turn tool-calling agent, automatic diff-exploring dual-fork A/B benchmark synthesizer, AWS Bedrock SigV4 gateway, and PagerDuty/Datadog/OTel alert engine that forks pre-incident CoW snapshots, reproduces crashes, and opens proven-fix PRs.',
      'Governance, 18-Tool MCP & Full-Stack Telemetry (mf-gate, mf-forge-mcp, mf-rollout, mf-telemetry, mf-drift, mf-control, mf-worker, mf-cloud): OpenTofu plan.json blast-radius/SKU cost scorer, pgroll/gh-ost DB governance, live 3-role AI Review Council with Ed25519 DSSE (in-toto v1) receipts, 18-tool RFC 9728 OAuth MCP server + GitHub App RS256/GitLab/Slack ChatOps, Argo Rollouts + KEDA canary SLOs, flagd OFREP rollouts, FinOps FOCUS 1.2, binary OTLP Protobuf/gRPC -> ClickHouse + PromQL + 9-service local AWS emulator (KMS/S3/SQS/IAM/DynamoDB…), wasmtime 49 WASI policy runtime, OIDC/JWKS + Postgres SKIP LOCKED control plane, and TLS 1.3 dial-out VPC worker—verified via proptest stateful MBT.',
    ],
    stack: ['Rust', 'React 19', 'TypeScript', 'PostgreSQL', 'OpenTofu', 'Firecracker', 'CRIU', 'Wasmtime', 'ClickHouse', 'OTLP/gRPC', 'PromQL', 'MCP', 'proptest'],
  },
  {
    slug: 'ghac',
    name: 'GHAC (GitHub Actions Compiler)',
    status: 'OPEN SOURCE',
    period: 'Open Source',
    tagline: 'Modular folder-based TypeScript compiler for maintainable GitHub Actions YAML',
    summary:
      'Open-source TypeScript CLI that compiles nested, modular workflow folders with reusable partials (!include), parameterized templates (!template), and per-environment config (!env) into the flat YAML GitHub Actions requires.',
    url: 'https://github.com/DimitrijeDragasevic/ghac',
    metrics: ['!include / !template / !env', 'build · validate · lint · watch'],
    highlights: [
      'Eliminates copy-paste drift across 20+ workflow repositories while compiling to standard flat .github/workflows/*.yml with zero runtime overhead.',
      'Includes validate, lint, and watch commands for fast local iteration and strict CI verification.',
    ],
    stack: ['TypeScript', 'Node.js', 'GitHub Actions', 'YAML'],
  },
  {
    slug: 'terrashield',
    name: 'TerraShield',
    status: 'OPEN SOURCE',
    period: 'Aug 2023 – Sep 2024',
    tagline: 'First open-source E2E automation framework driving live Terra Station wallet extensions',
    summary:
      'Pioneered at Terraform Labs: Playwright + TypeScript framework driving the live browser wallet extension to test on-chain dApp signing and flows end to end across Terra Station Extension, Web App, and Enterprise DAO.',
    url: 'https://github.com/DimitrijeDragasevic/TerraShield',
    metrics: ['1st wallet-driven E2E', '3 core Terra products gated'],
    highlights: [
      'Automated live browser wallet-extension signing, transaction confirmation, and multi-tab dApp journeys.',
      'Restructured release quality gates across Terra Station Extension, Terra Station Web App, and Enterprise DAO.',
    ],
    stack: ['TypeScript', 'Playwright', 'Chrome Extensions', 'Web3', 'CI/CD'],
  },
];

export const CAREER: CareerEntry[] = [
  {
    hash: 'f4c9a12',
    tag: 'HEAD -> main',
    company: 'Makefast',
    role: 'Creator & Lead Systems Engineer (Apache-2.0 Open Source)',
    period: 'Nov 2026 – Present',
    location: 'Belgrade · Remote',
    context: '17-crate Rust + React 19/TypeScript platform for CoW system/DB/microVM forking, deterministic replay, AI PR governance & OS-sandboxed autonomous remediation (258 Rust modules, 745 commits)',
    impact: ['17 Rust crates · 258 modules', '745 commits', '18-tool MCP + AI Council', '9-service AWS emulator'],
    bullets: [
      'Architected CoW clone drivers (APFS, Btrfs, ZFS, XFS reflink), PK/FK ShadowMasker, Firecracker/CloudHypervisor/CRIU microVM snapshot restore, PostgresForkDaemon & Neon TLS branching (mf-fork), paired with network-sealed HTTP/1.1 + pure-Rust PNG diff + Headless Chrome CDP + GitHub Actions replay & Bazel REAPI v2 cache.',
      'Built OS-sandboxed (macOS Seatbelt / Linux bubblewrap) multi-turn remediation agent & dual-fork A/B benchmark synthesizer (mf-agent), plus self-healing incident engine (mf-incident) that ingests PagerDuty/Datadog/OTel alerts, forks pre-incident CoW snapshots, reproduces crashes, and opens proven-fix PRs.',
      'Engineered 18-tool RFC 9728 OAuth MCP server (mf-forge-mcp), live 3-role concurrent AI Review Council with Ed25519 DSSE (in-toto v1) receipts & pgroll/gh-ost DB gates (mf-gate), Argo Rollouts + KEDA canary SLOs, flagd OFREP, binary OTLP Protobuf/gRPC -> ClickHouse + PromQL + 9-service local AWS emulator, and OIDC/JWKS + Postgres control plane verified via proptest stateful MBT.',
    ],
    stack: ['Rust', 'React 19', 'TypeScript', 'PostgreSQL', 'OpenTofu', 'Firecracker', 'CRIU', 'Wasmtime', 'ClickHouse', 'OTLP', 'MCP'],
  },
  {
    hash: 'a9f2c1e',
    tag: 'tag: 2300-commits',
    company: 'Reassistant.ai',
    role: 'Founder & Sole Engineer',
    period: 'Jun 2026 – Present',
    location: 'Belgrade · Remote',
    context: 'Category-defining real-estate intelligence, predictive valuation/underwriting & agency-publishing platform for Serbia (2 Next.js 16 apps, Rust tokio engine, Python/Node workers, raw-SQL PostgreSQL · 2,300+ commits)',
    impact: ['27 portals · ~120k+ listings', '2,300+ solo commits', '60s → 1.3s queries', '95.4% vision eval (0 FP)'],
    bullets: [
      'Designed & shipped an end-to-end market intelligence and publishing ecosystem (Reassistant + Reassistant Publish CMS) that turns 27 fragmented Serbian portals into verifiable pricing benchmarks, size-banded rent-estimation ladders, visual-condition adjustments, and investor yield/NOI/break-even what-if underwriting designed to fail closed on thin evidence.',
      'Engineered a concurrent Rust (tokio) ingestion engine with per-host rate lanes, yielding gallery drains, dual exponential throttle cooldowns, dynamic EUR/m2 slice partitioning past 100-page caps, cross-source dedupe with storey vetoes, and headless Claude Code agents opening human-reviewed parser-repair PRs from isolated git worktrees.',
      'Built fail-closed Claude structured attribute extraction (pg_try_advisory_lock claims, prompt caching, strict enum/range sanitizers) and OpenAI Vision gallery scoring (24/24 CGI renders caught, 95.4% acc, 0/197 false positives) locked by SHA-256 prompt/schema drift guards, 51 stub-LLM Playwright journeys & 3,500+ unit tests.',
      'Owned PostgreSQL & security internals across 93+ raw SQL migrations (no ORM): cut analytical queries 60s -> 1.3s via generation-keyed filter projections & dropping 600 MB dead indexes, built cross-domain HMAC-SHA256 service auth & 60s SSO, and AST/migration-aware affected_tests.py CI.',
    ],
    stack: ['Rust', 'Tokio', 'Python', 'Next.js 16', 'React 19', 'TypeScript', 'PostgreSQL', 'Claude API', 'OpenAI Vision', 'Playwright'],
  },
  {
    hash: '7b4d80a',
    tag: 'tag: 100%-uptime',
    company: 'Atum Labs',
    role: 'Sole Systems & Platform Architect (Senior Software Engineer)',
    period: 'Sep 2025 – May 2026',
    location: 'Belgrade · Remote',
    context: 'Series A ($7.5M) Tier-0 real-time multi-chain payments settlement across Arbitrum, Optimism, Celo, Tron & Solana · designed the entire production architecture and kept all 32 services live',
    impact: ['Sole Architect · 32 services', '100% uptime · 0 incidents', 'MTTR 45 → 2 min (-95%)', 'Deploy 35 → 8 min (-77%)'],
    bullets: [
      'Sole architect who designed, built, and operated the entire production cloud & microservice architecture from scratch in modular Terraform (150+ GCP resources, 32 Cloud Run microservices across 4 isolated environments, HA PostgreSQL with read replicas, Cloud SQL Proxy & sub-second failover, Workload Identity Federation with zero static keys, least-privilege IAM, encryption & audit logging): 100% uptime and zero security incidents.',
      'Executed a full zero-downtime Kubernetes migration of production workloads in 15 days and architected on-demand per-PR ephemeral environments giving every pull request an isolated full-stack preview.',
      'Engineered 6 automated GitHub Actions release pipelines (canary, staged rollout, health-check auto-rollback, hotfix), cutting deploy time 77% (35 -> 8 min), deploy failure rate 87% (23% -> 3%), and MTTR 95% (45 -> 2 min).',
      'Reduced cloud spend 35% through autoscaling & right-sizing, saved 15+ engineering hours/week via CI optimization, instrumented Datadog SLOs across 5+ settlement chains, and cut internal support load 70% with a documented self-service platform.',
    ],
    stack: ['Terraform', 'GCP', 'Cloud Run', 'Kubernetes', 'PostgreSQL HA', 'GitHub Actions', 'Datadog', 'IAM / WIF'],
  },
  {
    hash: '3e81b9c',
    tag: 'tag: cosmwasm-2.2',
    company: 'Andromeda Protocol',
    role: 'Software Engineer & Product Lead',
    period: 'Apr 2024 – Sep 2025',
    location: 'Belgrade · Remote',
    context: 'Decentralized OS of composable Rust smart contracts across Cosmos chains (23 merged PRs in andromedaprotocol/andromeda-core)',
    impact: ['Team of 7–8', '+25% release freq', 'WASM 950 → 750 KB', 'CosmWasm 2.2'],
    bullets: [
      'Led cross-functional team of 7–8 engineers, PM and designer (+25% release frequency).',
      'Shipped production Rust Astroport/Osmosis liquidity-pool and TokenFactory Socket contracts with atomic execution, upgraded CosmWasm 1.5.7 → 2.2 (optimizing forked CW721 WASM ~950 KB → ~750 KB).',
      'Built Rust Andromeda Deployer CI pipeline, Interchain AOS IBC simulation harness (cw-orch, MultiTest), and Armor Playwright E2E suite.',
    ],
    stack: ['Rust', 'CosmWasm', 'IBC', 'cw-orch', 'TypeScript', 'Playwright', 'GitHub Actions'],
  },
  {
    hash: '9c12f4e',
    company: 'Terraform Labs',
    role: 'Senior Software Engineer in Test',
    period: 'Aug 2023 – Sep 2024',
    location: 'Remote',
    context: 'Creator of Terra L1 blockchain & Terra Station wallet ecosystem · sole SDET · overlapped with Andromeda during Terra wind-down',
    impact: ['Sole SDET', 'Pioneered TerraShield', '3 core products'],
    bullets: [
      'Pioneered TerraShield, the first open-source end-to-end automation framework for Terra Station dApps (Playwright, TypeScript) driving the live browser wallet extension.',
      'Restructured release quality gates across Terra Station Extension, Terra Station Web App, and Enterprise DAO.',
    ],
    stack: ['TypeScript', 'Playwright', 'Chrome Extensions', 'Web3', 'CI/CD'],
  },
  {
    hash: '5d67a0b',
    company: 'Sysdig',
    role: 'Senior Software Engineer in Test',
    period: 'Dec 2021 – Aug 2023',
    location: 'Belgrade / Remote',
    context: '$2.5B+ cloud-native Kubernetes security & Prometheus monitoring leader',
    impact: ['kops + kubemark', 'PromQL E2E', 'Large-cluster load'],
    bullets: [
      'Built Kubernetes-scale CI & load-testing infrastructure: automated on-demand multi-flavor cluster provisioning (kops), kubemark hollow-node large-cluster load simulations, and JSON-driven end-to-end PromQL metric ingestion verification pipelines (Python, Groovy, Bash).',
    ],
    stack: ['Kubernetes', 'kops', 'kubemark', 'Prometheus/PromQL', 'Python', 'Groovy', 'Bash', 'Jenkins'],
  },
  {
    hash: '2f90e1a',
    company: 'Daon',
    role: 'DevOps Engineer (Feb–Dec 2021) & Test Automation Engineer (Jul 2019–Feb 2021)',
    period: 'Jul 2019 – Dec 2021',
    location: 'Belgrade, Serbia',
    context: 'Tier-1 banking biometric authentication & identity SaaS powering banks, airlines & border control',
    impact: ['OpenShift & GCP', 'Terraform Cloud', 'Multi-tenant SDK'],
    bullets: [
      'Automated CI/CD and Kubernetes deployments across Red Hat OpenShift and GCP for IDX/DOBS microservices (Python, Groovy), generated per-customer Datadog dashboards via Terraform Cloud, and built a multi-tenant Java/TestNG IdentityX SDK framework in Docker, Kubernetes, and Jenkins.',
    ],
    stack: ['Python', 'Groovy', 'OpenShift', 'GCP', 'Terraform Cloud', 'Datadog', 'Java', 'TestNG', 'Docker'],
  },
  {
    hash: '8a34c7d',
    company: 'United Cloud',
    role: 'QA Automation Engineer',
    period: 'Nov 2018 – Jul 2019',
    location: 'Belgrade, Serbia',
    context: "R&D center behind EON TV — Southeastern Europe's largest OTT streaming platform serving millions of households",
    impact: ['Android TV · webOS · Tizen', 'Docker/Jenkins CI'],
    bullets: [
      'Engineered cross-platform E2E automation for EON smart-TV and Android STB apps across Android TV, LG webOS, and Samsung Tizen (JavaScript, WebdriverIO, Appium), integrated into Docker/Jenkins/Groovy CI pipelines.',
    ],
    stack: ['JavaScript', 'WebdriverIO', 'Appium', 'Docker', 'Jenkins', 'Groovy'],
  },
  {
    hash: '1c08d5f',
    company: 'GameCredits',
    role: 'QA Automation Engineer (Intern Jul–Sep 2017)',
    period: 'Jul 2017 – Nov 2018',
    location: 'Belgrade, Serbia',
    context: 'Blockchain gaming & GWallet payments startup',
    impact: ['Web · Desktop · Mobile', 'Node.js CLI tooling'],
    bullets: [
      'Built browser, desktop, and mobile test automation suites for GWallet (Ruby, Selenium, Cucumber), GClite (Node.js, Spectron), and GPlay (Appium, JavaScript), plus Node.js CLI and Google Sheets API tooling.',
    ],
    stack: ['JavaScript', 'Node.js', 'Ruby', 'Selenium', 'Cucumber', 'Spectron', 'Appium'],
  },
];

export const CI_CHECKS: CiCheck[] = [
  {
    name: 'rust / makefast-17-crate-workspace',
    duration: '14s',
    command: './scripts/cargo-safe.sh clippy --workspace --all-targets -- -D warnings && cargo test --workspace',
    summary: '17 Rust crates · 258 modules · 745 commits · proptest stateful MBT · Apache-2.0',
    logs: [
      'Checking mf-fork (APFS/Btrfs/ZFS/XFS reflink, Firecracker/CloudHypervisor/CRIU, PostgresForkDaemon) ... ok',
      'Checking mf-replay & mf-browser (Tri-Fork + HTTP 599 seal + #![forbid(unsafe_code)] PNG diff + CDP) ... ok',
      'Checking mf-agent & mf-incident (Seatbelt/bubblewrap sandboxed remediation + alert crash reproducer) ... ok',
      'Checking mf-gate & mf-forge-mcp (3-role AI Council, Ed25519 DSSE, 18-tool MCP RFC 9728 OAuth) ... ok',
      'Checking mf-rollout & mf-telemetry (Argo Rollouts + KEDA SLOs, OTLP Protobuf/gRPC -> ClickHouse) ... ok',
      'PASS: 17/17 crates compiled with 0 warnings · proptest stateful MBT green',
    ],
  },
  {
    name: 'ai-eval / reassistant-vision-and-prompt-guards',
    duration: '8s',
    command: 'uv run python -m evals.vision_harness --dataset real_197.jsonl --fail-closed',
    summary: '95.4% accuracy · 0 false positives (197 real photos) · 24/24 renders caught · SHA-256 locked',
    logs: [
      'Verifying SHA-256 prompt & JSON schema lockfiles ... MATCH',
      'Evaluating 197 ground-truth real photos + 24 developer render galleries ...',
      'Per-photo accuracy: 95.4% (threshold >= 92.0%) · PASS',
      'Real photos flagged as render/AI: 0 / 197 (threshold == 0) · PASS',
      'Stub Anthropic/OpenAI servers: 51/51 Playwright journeys & 3,500+ unit tests · PASS',
    ],
  },
  {
    name: 'postgres / 93-raw-sql-migrations-and-query-budget',
    duration: '6s',
    command: 'npm run db:migrate && npm run scraper:rust:verify',
    summary: '93+ raw SQL migrations · analytical query 1.3s (was 60s timeout) · 600 MB dead indexes pruned',
    logs: [
      'Applying 93 explicit raw SQL migrations (pg, zero ORM) ... ok',
      'Verifying generation-keyed filter projections (~120k+ active Serbian listings) ... ok',
      'Benchmarking core analytical query: 1.31s (budget < 2.0s) · PASS',
      'Testing cross-domain HMAC-SHA256 service auth & 60s SSO handoff ... PASS',
    ],
  },
  {
    name: 'infra / atum-labs-architecture-and-sla',
    duration: '11s',
    command: 'terraform plan -var-file=prod.tfvars -detailed-exitcode',
    summary: 'Sole architect · 150+ GCP resources · 32 Cloud Run services · 100% uptime · 0 static keys',
    logs: [
      'Validated 150+ modular GCP resources across 4 isolated environments ... ok',
      'Workload Identity Federation check: 0 static service-account keys · PASS',
      'Cloud SQL HA read-replica sub-second failover drill · PASS',
      'SLA: 100% uptime · MTTR 2 min (-95%) · Deploy 8 min (-77%) · Failures 3% (-87%) · Spend -35%',
    ],
  },
  {
    name: 'k8s / sysdig-kops-kubemark-promql',
    duration: '9s',
    command: 'python3 run_k8s_integration_suite.py --provider kops --kubemark-nodes 500',
    summary: 'kops multi-flavor provisioning + kubemark hollow-node scale + PromQL E2E',
    logs: [
      'Provisioned multi-flavor kops cluster & deployed Sysdig agent ... ok',
      'Simulated large-scale hollow nodes via kubemark ... ok',
      'JSON-driven PromQL end-to-end metric ingestion assertions: 100% green · PASS',
    ],
  },
  {
    name: 'web3 / andromeda-cosmwasm-2.2-ibc',
    duration: '7s',
    command: 'cargo test --package interchain-aos && ls -lh artifacts/cw721.wasm',
    summary: 'CosmWasm 2.2 · CW721 750 KB (-21%) · 23 merged PRs · cw-orch IBC green',
    logs: [
      'CW721 optimized WASM size: 750 KB (down from 950 KB) · fits all Cosmos chains',
      'Astroport & Osmosis liquidity-pool + TokenFactory Socket contracts ... PASS',
      'Interchain AOS (Juno <-> Osmosis <-> Andromeda) IBC tests ... PASS',
    ],
  },
];

export const STACK: StackCategory[] = [
  {
    name: 'Agentic Harnesses & Applied AI',
    items: [
      'Multi-turn tool-calling & self-healing remediation agents, MCP servers (RFC 9728 OAuth)',
      'OS-sandboxed execution (macOS Seatbelt, Linux bubblewrap), autonomous worktree coding agents (Claude Code, Codex)',
      'Claude / OpenAI / AWS Bedrock APIs (structured output, vision, prompt caching)',
      'Ground-truth eval harnesses, SHA-256 prompt/schema CI drift gates, statistical pricing & what-if underwriting models',
    ],
  },
  {
    name: 'Languages & Data Engines',
    items: [
      'Rust (tokio, proptest stateful MBT, CosmWasm), Python (uv, mypy --strict, pytest), TypeScript, SQL, Java, Groovy, Bash',
      'PostgreSQL (HA, 93+ raw SQL migrations, projections, advisory locks, CoW branching, Neon)',
      'ClickHouse, OTLP Protobuf/gRPC, PromQL · Next.js 16, React 19, Node.js, Vite',
    ],
  },
  {
    name: 'Tier-0 Infra, Serving & Rollouts',
    items: [
      'GCP (Cloud Run, Cloud SQL, Workload Identity), AWS, Azure',
      'Kubernetes (kops, kubemark, OpenShift, KEDA, Argo Rollouts canary SLO analysis)',
      'Terraform / OpenTofu, Firecracker / Cloud Hypervisor / CRIU microVM snapshots, Bazel REAPI v2 remote cache',
      'Docker, GitHub Actions, Jenkins, Datadog, Prometheus, Playwright, Vitest',
    ],
  },
];
