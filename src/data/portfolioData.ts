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
  title: 'Applied AI & Systems Infrastructure Engineer · Agentic Harnesses · Rust · Python · TypeScript',
  summary:
    'Belgrade-based software, AI-harness, and infrastructure engineer with 9+ years of experience building autonomous engineering harnesses, self-healing production AI/data pipelines, predictive pricing & decision systems, and Tier-0 cloud infrastructure at Sysdig ($2.5B+), Terraform Labs, Daon, United Cloud, Andromeda Protocol, and Atum Labs. Creator of Makefast (Apache-2.0, 17-crate Rust platform) and Reassistant.ai.',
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
    metric: 'Core Analytical Market Query Latency',
    before: '60s timeouts (600 MB of dead indexes)',
    after: '1.3s (generation-keyed filter projections)',
    delta: '46x faster',
    detail: '93+ raw SQL migrations (no ORM), custom node-postgres timeout & connection-abandonment tracking, advisory-locked cache warming.',
  },
  {
    company: 'Atum Labs',
    metric: 'Production Incident MTTR',
    before: '45 min manual triage & rollback',
    after: '2 min automated health-check rollback',
    delta: '-95% MTTR',
    detail: 'Automated incident recovery, dependency validation, and Datadog SLO gates across 32 Cloud Run microservices.',
  },
  {
    company: 'Atum Labs',
    metric: 'Production Deploy Time',
    before: '35 min',
    after: '8 min (6 GitHub Actions pipelines)',
    delta: '-77% time',
    detail: 'Canary, staged rollout, hotfix flows, parallel matrix builds, image caching, and change detection (15+ eng hrs/week saved).',
  },
  {
    company: 'Atum Labs',
    metric: 'Deploy Failure Rate & Cloud Efficiency',
    before: '23% deploy failures · baseline cloud spend',
    after: '3% failures · -35% cloud spend · -70% support load · 100% uptime',
    delta: '-87% fails',
    detail: '150+ modular Terraform GCP resources, 15-day zero-downtime K8s migration, per-PR ephemeral envs, zero static keys, zero security incidents.',
  },
  {
    company: 'Reassistant.ai',
    metric: 'OpenAI Vision Gallery Eval Harness',
    before: 'Unverified heuristics',
    after: '95.4% accuracy · 0 false positives (197 real photos)',
    delta: '0 FP',
    detail: 'Labelled ground-truth eval harness (24/24 renders caught), fenced optimistic leases, and SHA-256 prompt/schema CI drift guards.',
  },
  {
    company: 'Andromeda Protocol',
    metric: 'CW721 Smart Contract WASM & Release Cadence',
    before: '950 KB WASM (CosmWasm 1.5.7)',
    after: '750 KB WASM (CosmWasm 2.2) · +25% on-chain release frequency',
    delta: '-21% WASM',
    detail: 'Forked & optimized CW721 so NFTs deploy to every Cosmos chain; 23 merged PRs in andromedaprotocol/andromeda-core.',
  },
];

export const PROJECTS: Project[] = [
  {
    slug: 'makefast',
    name: 'Makefast',
    status: 'APACHE-2.0',
    period: 'Nov 2026 – Present',
    tagline: '17-crate Rust + React 19 agentic verification, CoW fork/replay & self-healing remediation platform',
    summary:
      'Creator & Lead Systems Engineer (258 Rust modules, 745 commits). Unified platform for OS-sandboxed autonomous remediation agents, Copy-on-Write system/DB forking, deterministic Tri-Fork replay, 18-tool MCP server, and canary SLO telemetry.',
    url: 'https://github.com/DimitrijeDragasevic/makefast',
    metrics: ['17 Rust crates', '258 Rust modules', '745 commits', '18 MCP tools'],
    highlights: [
      'mf-agent & mf-incident: OS-sandboxed (macOS Seatbelt / Linux bubblewrap) multi-turn tool-calling agent, dual-fork A/B benchmark synthesizer, and PagerDuty/Datadog/OTel alert crash reproducer generating proven-fix PRs.',
      'mf-fork, mf-replay, mf-browser & mf-runner: CoW clone drivers (APFS, Btrfs, ZFS, XFS reflink), PostgresForkDaemon & Neon branch TLS clients, Firecracker/CloudHypervisor/CRIU microVM restore, network-sealed HTTP/1.1 + Chrome CDP + GitHub Actions replay, and Bazel REAPI v2 cache.',
      'mf-forge-mcp, mf-gate, mf-rollout & mf-telemetry: 18-tool MCP server with RFC 9728 OAuth, live 3-role concurrent AI Review Council with Ed25519 DSSE (in-toto v1) receipts & pgroll/gh-ost gates, Argo Rollouts + KEDA canary SLO analyzers, and OTLP Protobuf/gRPC → ClickHouse + PromQL gateway verified via proptest stateful MBT.',
    ],
    stack: ['Rust', 'React 19', 'TypeScript', 'PostgreSQL', 'OpenTofu', 'Firecracker', 'CRIU', 'ClickHouse', 'OTLP', 'MCP', 'proptest'],
  },
  {
    slug: 'reassistant',
    name: 'Reassistant.ai',
    status: 'LIVE PROD',
    period: 'Jun 2026 – Present',
    tagline: 'Production market-pricing, predictive valuation/what-if decision assistant & publishing platform',
    summary:
      'Founder & Sole Engineer (2,300+ commits, 93+ raw SQL migrations). Two Next.js 16 / React 19 apps, concurrent Rust tokio crawler across 27 portals (~120k+ listings), fail-closed Claude & OpenAI Vision pipelines, and headless Claude Code parser-repair agents.',
    url: 'https://reassistant.ai',
    metrics: ['2,300+ commits', '120k+ listings', '60s → 1.3s queries', '95.4% vision eval (0 FP)'],
    highlights: [
      'Pricing benchmarks, rent modeling & what-if underwriting: hierarchical EUR/m2 area medians, size-banded rent-estimation ladders, visual-condition adjustments, and investor yield/NOI/break-even scenarios failing closed on thin evidence.',
      'Self-healing ingestion & autonomous worktree agents: concurrent Rust tokio crawler across 27 feeds (per-host rate lanes, dual exponential throttle ladders, fail-closed aging) paired with headless Claude Code agents opening human-reviewed parser-repair PRs from isolated git worktrees.',
      'Fail-closed LLM/vision pipelines & evals: Claude structured attribute extraction (pg_try_advisory_lock claims, prompt caching, zero-redirect SDK hardening) and OpenAI Vision scoring (95.4% acc, 0 FP on 197 real photos, SHA-256 prompt/schema CI drift guards, 51 stub-LLM Playwright journeys, 3,500+ unit tests).',
      'Postgres internals & security: cut analytical queries 60s → 1.3s via generation-keyed filter projections & dropping 600 MB dead indexes; cross-domain HMAC-SHA256 service auth & 60s SSO; AST/migration-aware affected_tests.py CI.',
    ],
    stack: ['Rust', 'Tokio', 'Python', 'TypeScript', 'Next.js 16', 'React 19', 'PostgreSQL', 'Claude API', 'OpenAI Vision', 'Playwright'],
  },
  {
    slug: 'ghac',
    name: 'GHAC (GitHub Actions Compiler)',
    status: 'OPEN SOURCE',
    period: 'Open Source',
    tagline: 'Modular folder-based TypeScript compiler for GitHub Actions YAML',
    summary:
      'Open-source TypeScript CLI that compiles nested, modular workflow folders with reusable partials (!include), parameterized templates (!template), and per-environment config (!env) into the flat YAML GitHub Actions requires.',
    url: 'https://github.com/DimitrijeDragasevic/ghac',
    metrics: ['!include / !template / !env', 'build · validate · lint · watch'],
    highlights: [
      'Eliminates copy-paste drift in 20+ workflow repositories while compiling to standard flat .github/workflows/*.yml with zero runtime overhead.',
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
    context: '17-crate Rust + React 19/TypeScript agentic verification, CoW fork/replay & self-healing remediation platform (258 Rust modules, 745 commits)',
    impact: ['17 Rust crates', '258 modules · 745 commits', '18-tool MCP server', 'Seatbelt/bubblewrap'],
    bullets: [
      'Built OS-sandboxed (macOS Seatbelt / Linux bubblewrap) multi-turn tool-calling remediation agent & dual-fork A/B benchmark synthesizer (mf-agent), plus incident engine (mf-incident) ingesting PagerDuty/Datadog/OTel alerts to reproduce crashes on pre-incident CoW snapshots and open proven-fix PRs.',
      'Engineered CoW clone drivers (APFS, Btrfs, ZFS, XFS reflink), PostgresForkDaemon & Neon branch TLS clients, Firecracker/CloudHypervisor/CRIU microVM snapshot restore (mf-fork), network-sealed HTTP/1.1 + Chrome CDP + GitHub Actions replay, and Bazel REAPI v2 CAS/ActionCache.',
      'Built 18-tool MCP server (RFC 9728 OAuth), live 3-role AI Review Council with Ed25519 DSSE receipts & pgroll/gh-ost gates, Argo Rollouts + KEDA canary SLO analyzers, and binary OTLP Protobuf/gRPC → ClickHouse + PromQL gateway verified via proptest stateful MBT.',
    ],
    stack: ['Rust', 'React 19', 'TypeScript', 'PostgreSQL', 'OpenTofu', 'Firecracker', 'ClickHouse', 'OTLP', 'MCP'],
  },
  {
    hash: 'a9f2c1e',
    tag: 'tag: 2300-commits',
    company: 'Reassistant.ai',
    role: 'Founder & Sole Engineer',
    period: 'Jun 2026 – Present',
    location: 'Belgrade · Remote',
    context: 'Production market-pricing, predictive valuation/what-if decision assistant & publishing platform (Rust, Python, Next.js 16/TS, PostgreSQL)',
    impact: ['2,300+ commits', '120k+ listings', '60s → 1.3s queries', '95.4% vision eval (0 FP)'],
    bullets: [
      'Built evidence-attributed pricing & predictive decision models over ~120k+ active Serbian sale/rental listings (hierarchical EUR/m2 area medians, rent-estimation ladders, visual-condition adjustments, yield/NOI/break-even what-if scenarios) failing closed on thin samples.',
      'Built concurrent Rust tokio crawler across 27 portal feeds paired with headless Claude Code agents that triage nightly logs and open human-reviewed parser-repair PRs from isolated git worktrees under strict path allowlists, scrubbed secrets, spend caps & cargo clippy/nextest gates.',
      'Shipped fail-closed Claude structured extraction (pg_try_advisory_lock claims, prompt caching, zero-redirect SDK hardening) & OpenAI Vision gallery scoring (95.4% acc, 0 FP on 197 real photos), SHA-256 prompt/schema CI drift guards, 51 Playwright journeys & 3,500+ unit tests.',
      'Cut core analytical queries 60s → 1.3s across 93+ raw SQL migrations (dropping 600 MB dead indexes), built HMAC-SHA256 service auth & 60s SSO, and AST/migration-aware affected_tests.py CI.',
    ],
    stack: ['Rust', 'Tokio', 'Python', 'Next.js 16', 'TypeScript', 'PostgreSQL', 'Claude API', 'OpenAI Vision', 'Playwright'],
  },
  {
    hash: '7b4d80a',
    tag: 'tag: 100%-uptime',
    company: 'Atum Labs',
    role: 'Senior Software Engineer (Infrastructure & Platform)',
    period: 'Sep 2025 – May 2026',
    location: 'Belgrade · Remote',
    context: 'Series A ($7.5M) Tier-0 real-time multi-chain payments settlement across Arbitrum, Optimism, Celo, Tron & Solana · sole infrastructure architect',
    impact: ['100% uptime', 'MTTR 45 → 2 min', 'Deploy 35 → 8 min', 'Spend -35%'],
    bullets: [
      'Designed and owned all production GCP infrastructure & CI/CD from scratch via modular Terraform (150+ GCP resources, 32 Cloud Run microservices across 4 isolated envs, 15-day zero-downtime Kubernetes migration, per-PR ephemeral envs, Workload Identity Federation, HA PostgreSQL with sub-second failover): 100% uptime & zero security incidents.',
      'Built 6 GitHub Actions pipelines (canary, staged rollout, automated health-check rollback, hotfix), cutting deploy time 77% (35 → 8 min), deploy failure rate 87% (23% → 3%), and MTTR 95% (45 → 2 min).',
      'Reduced cloud spend 35% via autoscaling/right-sizing, saved 15+ eng hrs/week, added Datadog SLOs on critical settlement flows, and cut internal support load 70% via a self-service platform.',
    ],
    stack: ['Terraform', 'GCP', 'Cloud Run', 'Kubernetes', 'PostgreSQL HA', 'GitHub Actions', 'Datadog'],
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
      'Shipped production Rust Astroport/Osmosis liquidity-pool and TokenFactory contracts, upgraded CosmWasm 1.5.7 → 2.2 (optimizing forked CW721 WASM ~950 KB → ~750 KB).',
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
    name: 'infra / atum-labs-gcp-terraform-and-sla',
    duration: '11s',
    command: 'terraform plan -var-file=prod.tfvars -detailed-exitcode',
    summary: '150+ GCP resources · 32 Cloud Run services · 100% uptime · 0 static keys · -35% spend',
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
