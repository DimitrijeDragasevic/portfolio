import { CAREER, CI_CHECKS, IMPACT_DELTAS, PROFILE, PROJECTS, STACK } from '../data/portfolioData';

export type LineTone = 'normal' | 'accent' | 'green' | 'red' | 'cyan' | 'muted' | 'bold';

export interface TermLine {
  text: string;
  tone?: LineTone;
  url?: string;
}

export interface CommandContext {
  cwd: string; // '~', '~/projects', '~/experience', '~/metrics'
  history: string[];
}

export interface CommandOutcome {
  lines: TermLine[];
  clear?: boolean;
  copyEmail?: boolean;
  openUrl?: string;
  newCwd?: string;
}

export const AUTOCOMPLETE_COMMANDS = [
  'dimitrije help',
  'dimitrije whoami',
  'dimitrije impact',
  'dimitrije impact --json',
  'dimitrije projects',
  'dimitrije projects makefast',
  'dimitrije projects reassistant',
  'dimitrije projects ghac',
  'dimitrije projects terrashield',
  'dimitrije career',
  'dimitrije career --company makefast',
  'dimitrije career --company atum',
  'dimitrije career --company sysdig',
  'dimitrije career --company andromeda',
  'dimitrije checks',
  'dimitrije stack',
  'dimitrije contact',
  'dimitrije contact --copy',
  'dimitrije open github',
  'dimitrije open linkedin',
  'dimitrije open reassistant',
  'dimitrije open makefast',
  'ls',
  'ls -la',
  'cd projects',
  'cd experience',
  'cd metrics',
  'cd ~',
  'cd ..',
  'pwd',
  'cat README.md',
  'cat CV.txt',
  'cat contact.json',
  'cat skills.yaml',
  'cat projects/makefast.md',
  'cat projects/reassistant.md',
  'cat metrics/production-impact.diff',
  'tree',
  'grep rust',
  'grep kubernetes',
  'grep postgres',
  'neofetch',
  'uname -a',
  'uptime',
  'date',
  'env',
  'id',
  'ps aux',
  'git log',
  'git status',
  'history',
  'which dimitrije',
  'man dimitrije',
  'help',
  'clear',
];

interface VFile {
  name: string;
  size: string;
  perm: string;
  content: () => string[];
}

interface VDir {
  dirs: string[];
  files: VFile[];
}

function buildVfs(): Record<string, VDir> {
  const projectFiles: VFile[] = PROJECTS.map((p) => ({
    name: `${p.slug}.md`,
    size: '2.4K',
    perm: '-rw-r--r--',
    content: () => [
      `# ${p.name} [${p.status}] (${p.period})`,
      p.tagline,
      p.url,
      '',
      p.summary,
      '',
      `Metrics: ${p.metrics.join(' · ')}`,
      '',
      'Highlights:',
      ...p.highlights.map((h) => `- ${h}`),
      '',
      `Stack: ${p.stack.join(', ')}`,
    ],
  }));

  const careerFiles: VFile[] = CAREER.map((c) => {
    const slug = c.company.toLowerCase().replace(/[^a-z0-9]+/g, '-');
    return {
      name: `${slug}.log`,
      size: '1.8K',
      perm: '-rw-r--r--',
      content: () => [
        `commit ${c.hash}${c.tag ? ` (${c.tag})` : ''}`,
        `Company:  ${c.company}`,
        `Role:     ${c.role}`,
        `Period:   ${c.period} (${c.location})`,
        `Context:  ${c.context}`,
        `Impact:   ${c.impact.join(' · ')}`,
        '',
        ...c.bullets.map((b) => `  • ${b}`),
        '',
        `Stack: ${c.stack.join(', ')}`,
      ],
    };
  });

  return {
    '~': {
      dirs: ['projects', 'experience', 'metrics'],
      files: [
        {
          name: 'README.md',
          size: '1.2K',
          perm: '-rw-r--r--',
          content: () => [
            `# ${PROFILE.name} (@${PROFILE.handle})`,
            PROFILE.title,
            '',
            PROFILE.summary,
            '',
            `Location:     ${PROFILE.location}`,
            `Availability: ${PROFILE.availability}`,
            `Email:        ${PROFILE.email}`,
            `Phone:        ${PROFILE.phone}`,
            `GitHub:       ${PROFILE.github}`,
            `LinkedIn:     ${PROFILE.linkedin}`,
            `Website:      ${PROFILE.website}`,
          ],
        },
        {
          name: 'CV.txt',
          size: '4.6K',
          perm: '-rw-r--r--',
          content: () => [
            `${PROFILE.name.toUpperCase()} — ${PROFILE.title}`,
            `${PROFILE.location} | ${PROFILE.email} | ${PROFILE.phone}`,
            '',
            'EXPERIENCE:',
            ...CAREER.map((c) => `  ${c.period.padEnd(20)} ${c.company} — ${c.role}`),
            '',
            `EDUCATION: ${PROFILE.education}`,
            `CERT:      ${PROFILE.certification}`,
          ],
        },
        {
          name: 'contact.json',
          size: '340B',
          perm: '-rw-r--r--',
          content: () =>
            JSON.stringify(
              {
                name: PROFILE.name,
                email: PROFILE.email,
                phone: PROFILE.phone,
                github: PROFILE.github,
                linkedin: PROFILE.linkedin,
                website: PROFILE.website,
                location: PROFILE.location,
                availability: PROFILE.availability,
              },
              null,
              2
            ).split('\n'),
        },
        {
          name: 'skills.yaml',
          size: '1.1K',
          perm: '-rw-r--r--',
          content: () =>
            STACK.flatMap((cat) => [
              `${cat.name.toLowerCase().replace(/[^a-z0-9]+/g, '_')}:`,
              ...cat.items.map((item) => `  - "${item}"`),
              '',
            ]),
        },
      ],
    },
    '~/projects': { dirs: [], files: projectFiles },
    '~/experience': { dirs: [], files: careerFiles },
    '~/metrics': {
      dirs: [],
      files: [
        {
          name: 'production-impact.diff',
          size: '2.1K',
          perm: '-rw-r--r--',
          content: () =>
            IMPACT_DELTAS.flatMap((d) => [
              `@@ ${d.metric} (${d.company}) [${d.delta}] @@`,
              `- ${d.before}`,
              `+ ${d.after}`,
              `  ${d.detail}`,
              '',
            ]),
        },
      ],
    },
  };
}

const VFS = buildVfs();

function resolveDir(cwd: string, target?: string): string | null {
  if (!target || target === '~' || target === '/home/dimitrije') return '~';
  if (target === '.') return cwd;
  if (target === '..' || target === '../') return '~';
  if (target === '/') return '~';

  const clean = target.replace(/\/+$/, '');
  if (clean.startsWith('~/')) {
    return VFS[clean] ? clean : null;
  }
  const joined = cwd === '~' ? `~/${clean}` : `${cwd}/${clean}`;
  return VFS[joined] ? joined : null;
}

function resolveFile(cwd: string, rawPath: string): { path: string; file: VFile } | null {
  const clean = rawPath.replace(/^\/home\/dimitrije\/?/, '~/').replace(/^\.\//, '');
  let dir = cwd;
  let filename = clean;

  if (clean.includes('/')) {
    const parts = clean.split('/');
    filename = parts.pop()!;
    const dirPart = parts.join('/');
    const resolved = resolveDir(cwd, dirPart || '~');
    if (!resolved) return null;
    dir = resolved;
  }

  const vdir = VFS[dir];
  if (!vdir) return null;
  const found = vdir.files.find((f) => f.name.toLowerCase() === filename.toLowerCase());
  if (!found) return null;
  return { path: dir === '~' ? found.name : `${dir}/${found.name}`, file: found };
}

function jsonLines(data: unknown): TermLine[] {
  return JSON.stringify(data, null, 2)
    .split('\n')
    .map((line) => ({ text: line, tone: 'cyan' }));
}

function colorizeFileLine(line: string): TermLine {
  if (line.startsWith('+ ')) return { text: line, tone: 'green' };
  if (line.startsWith('- ')) return { text: line, tone: 'red' };
  if (line.startsWith('@@') || line.startsWith('# ')) return { text: line, tone: 'accent' };
  if (line.startsWith('commit ')) return { text: line, tone: 'cyan' };
  return { text: line };
}

export function runCommand(rawInput: string, ctx: CommandContext = { cwd: '~', history: [] }): CommandOutcome {
  const trimmed = rawInput.trim();
  if (!trimmed) return { lines: [] };

  const tokens = trimmed.split(/\s+/);
  const hasJson = tokens.includes('--json');
  const cleanTokens = tokens.filter((t) => t !== '--json');
  const first = cleanTokens[0]?.toLowerCase();

  // --- BASIC LINUX / UNIX COMMANDS ---
  if (first === 'clear' || first === 'cls') {
    return { lines: [], clear: true };
  }

  if (first === 'pwd') {
    const abs = ctx.cwd === '~' ? '/home/dimitrije' : `/home/dimitrije/${ctx.cwd.slice(2)}`;
    return { lines: [{ text: abs, tone: 'cyan' }] };
  }

  if (first === 'cd') {
    const target = cleanTokens[1];
    const next = resolveDir(ctx.cwd, target);
    if (!next) {
      return { lines: [{ text: `cd: no such file or directory: ${target}`, tone: 'red' }] };
    }
    return { lines: [], newCwd: next };
  }

  if (first === 'ls' || first === 'll') {
    const longFlag = first === 'll' || cleanTokens.some((t) => t.startsWith('-') && (t.includes('l') || t.includes('a')));
    const pathArg = cleanTokens.slice(1).find((t) => !t.startsWith('-'));
    const dirKey = resolveDir(ctx.cwd, pathArg ?? '.');
    if (!dirKey) {
      return { lines: [{ text: `ls: cannot access '${pathArg}': No such file or directory`, tone: 'red' }] };
    }
    const dir = VFS[dirKey];
    if (longFlag) {
      const lines: TermLine[] = [
        { text: `total ${dir.dirs.length + dir.files.length}`, tone: 'muted' },
      ];
      for (const d of dir.dirs) {
        lines.push({ text: `drwxr-xr-x  dimitrije  staff   4.0K  Dec 14  ${d}/`, tone: 'cyan' });
      }
      for (const f of dir.files) {
        lines.push({ text: `${f.perm}  dimitrije  staff  ${f.size.padStart(5)}  Dec 14  ${f.name}` });
      }
      return { lines };
    }
    const entries = [...dir.dirs.map((d) => `${d}/`), ...dir.files.map((f) => f.name)];
    return { lines: [{ text: entries.join('   '), tone: 'cyan' }] };
  }

  if (first === 'cat' || first === 'head' || first === 'tail') {
    let limit: number | null = null;
    let fileArg: string | undefined;
    for (let i = 1; i < cleanTokens.length; i++) {
      if (cleanTokens[i] === '-n' && cleanTokens[i + 1]) {
        limit = Number(cleanTokens[i + 1]) || 10;
        i++;
      } else if (!cleanTokens[i].startsWith('-')) {
        fileArg = cleanTokens[i];
      }
    }
    if (!fileArg) {
      return { lines: [{ text: `${first}: missing file operand (try \`cat README.md\`)`, tone: 'red' }] };
    }
    const resolved = resolveFile(ctx.cwd, fileArg);
    if (!resolved) {
      return { lines: [{ text: `${first}: ${fileArg}: No such file or directory`, tone: 'red' }] };
    }
    let rawLines = resolved.file.content();
    if (first === 'head') rawLines = rawLines.slice(0, limit ?? 10);
    if (first === 'tail') rawLines = rawLines.slice(-(limit ?? 10));
    return { lines: rawLines.map(colorizeFileLine) };
  }

  if (first === 'tree') {
    const lines: TermLine[] = [{ text: '/home/dimitrije', tone: 'cyan' }];
    const root = VFS['~'];
    root.files.forEach((f) => lines.push({ text: `├── ${f.name}` }));
    root.dirs.forEach((d, dIdx) => {
      const isLastDir = dIdx === root.dirs.length - 1;
      lines.push({ text: `${isLastDir ? '└──' : '├──'} ${d}/`, tone: 'cyan' });
      const sub = VFS[`~/${d}`];
      sub.files.forEach((f, fIdx) => {
        const prefix = isLastDir ? '    ' : '│   ';
        const branch = fIdx === sub.files.length - 1 ? '└──' : '├──';
        lines.push({ text: `${prefix}${branch} ${f.name}`, tone: 'muted' });
      });
    });
    return { lines };
  }

  if (first === 'grep') {
    const query = cleanTokens.slice(1).find((t) => !t.startsWith('-'));
    if (!query) {
      return { lines: [{ text: 'usage: grep <pattern>  (e.g. `grep rust` or `grep kubernetes`)', tone: 'muted' }] };
    }
    const q = query.toLowerCase();
    const hits: TermLine[] = [];
    for (const [dirPath, dir] of Object.entries(VFS)) {
      for (const file of dir.files) {
        const fullPath = dirPath === '~' ? file.name : `${dirPath.slice(2)}/${file.name}`;
        file.content().forEach((line, idx) => {
          if (line.toLowerCase().includes(q)) {
            hits.push({
              text: `${fullPath}:${idx + 1}: ${line.trim()}`,
              tone: hits.length % 2 === 0 ? 'normal' : 'cyan',
            });
          }
        });
      }
    }
    if (hits.length === 0) {
      return { lines: [{ text: `grep: no matches for '${query}'`, tone: 'muted' }] };
    }
    return {
      lines: [
        { text: `Found ${hits.length} match(es) for '${query}':`, tone: 'green' },
        ...hits.slice(0, 35),
      ],
    };
  }

  if (first === 'find') {
    const allPaths: TermLine[] = [];
    for (const [dirPath, dir] of Object.entries(VFS)) {
      const base = dirPath === '~' ? '.' : `./${dirPath.slice(2)}`;
      if (dirPath !== '~') allPaths.push({ text: base, tone: 'cyan' });
      dir.files.forEach((f) => allPaths.push({ text: `${base}/${f.name}` }));
    }
    return { lines: allPaths };
  }

  if (first === 'uname') {
    const all = cleanTokens.includes('-a');
    return {
      lines: [
        {
          text: all
            ? 'Linux dimitrije.os 6.12.0-rust-ai #1 SMP PREEMPT_DYNAMIC x86_64 Belgrade/CET GNU/Linux'
            : 'Linux',
          tone: 'cyan',
        },
      ],
    };
  }

  if (first === 'hostname') {
    return { lines: [{ text: 'dimitrije.dev' }] };
  }

  if (first === 'id') {
    return {
      lines: [
        {
          text: 'uid=1000(dimitrije) gid=1000(staff-eng) groups=1000(staff-eng),27(rust),42(ai-harnesses),99(k8s-infra)',
          tone: 'cyan',
        },
      ],
    };
  }

  if (first === 'date') {
    const formatted = new Intl.DateTimeFormat('en-GB', {
      timeZone: 'Europe/Belgrade',
      weekday: 'short',
      year: 'numeric',
      month: 'short',
      day: '2-digit',
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit',
      hour12: false,
      timeZoneName: 'short',
    }).format(new Date());
    return { lines: [{ text: formatted, tone: 'cyan' }] };
  }

  if (first === 'uptime') {
    return {
      lines: [
        {
          text: 'up 9 years, 5 months · 100.00% production SLA · MTTR 2m · load average: 0.42, 0.38, 0.31',
          tone: 'green',
        },
      ],
    };
  }

  if (first === 'env' || first === 'printenv') {
    return {
      lines: [
        { text: `USER=${PROFILE.handle}` },
        { text: `HOME=/home/dimitrije` },
        { text: `PWD=${ctx.cwd === '~' ? '/home/dimitrije' : `/home/dimitrije/${ctx.cwd.slice(2)}`}` },
        { text: `ROLE=Applied_AI_&_Systems_Infrastructure_Engineer`, tone: 'cyan' },
        { text: `PRIMARY_LANGS=Rust:Python:TypeScript:SQL`, tone: 'green' },
        { text: `EMAIL=${PROFILE.email}` },
        { text: `TZ=Europe/Belgrade` },
        { text: `WORK_SETUP=Remote_EOR_or_B2B` },
        { text: `VISA_SPONSORSHIP=NOT_NEEDED` },
      ],
    };
  }

  if (first === 'echo') {
    const out = cleanTokens
      .slice(1)
      .join(' ')
      .replace(/\$USER/g, PROFILE.handle)
      .replace(/\$HOME/g, '/home/dimitrije')
      .replace(/\$EMAIL/g, PROFILE.email)
      .replace(/\$PWD/g, ctx.cwd);
    return { lines: [{ text: out }] };
  }

  if (first === 'which') {
    const bin = cleanTokens[1] ?? '';
    if (bin === 'dimitrije') return { lines: [{ text: '/usr/local/bin/dimitrije', tone: 'green' }] };
    if (['ls', 'cd', 'cat', 'grep', 'tree', 'git', 'neofetch'].includes(bin)) {
      return { lines: [{ text: `/usr/bin/${bin}` }] };
    }
    return { lines: [{ text: `${bin} not found`, tone: 'red' }] };
  }

  if (first === 'history') {
    const ordered = [...ctx.history].reverse();
    return {
      lines: ordered.map((cmd, idx) => ({
        text: `  ${String(idx + 1).padStart(3)}  ${cmd}`,
        tone: 'muted',
      })),
    };
  }

  if (first === 'neofetch' || first === 'fastfetch') {
    return {
      lines: [
        { text: '   ▄████▄    dimitrije@portfolio', tone: 'cyan' },
        { text: '  ██▀  ▀██   -------------------', tone: 'cyan' },
        { text: '  ██    ██   OS:      Dimitrije.OS v9.0 (Rust / AI / Platform)', tone: 'green' },
        { text: '  ██    ██   Host:    Belgrade, Serbia (CET · Remote)', tone: 'normal' },
        { text: '  ██▄  ▄██   Uptime:  9+ years (100% prod SLA · 2m MTTR)', tone: 'green' },
        { text: '   ▀████▀    Makefast: 33ms 10GB DB fork (1,832x) · 214ms live app+DB', tone: 'accent' },
        { text: '             Data:    120k+ listings · 93 raw SQL migrations (1.3s)', tone: 'cyan' },
        { text: '             Evals:   95.4% vision acc · 0 false positives (197 photos)', tone: 'green' },
        { text: `             Contact: ${PROFILE.email}`, tone: 'cyan' },
      ],
    };
  }

  if (first === 'ps') {
    return {
      lines: [
        { text: 'PID    USER       CPU%  STAT  COMMAND', tone: 'bold' },
        { text: '1001   dimitrije  12.4  Ssl   makefast-daemon --cow-fork --mcp-tools=18', tone: 'cyan' },
        { text: '1042   dimitrije   8.1  Ssl   reassistant-crawler --feeds=27 --tokio', tone: 'green' },
        { text: '1088   dimitrije   2.3  S     vision-eval-harness --accuracy=95.4% --fp=0', tone: 'green' },
        { text: '1104   dimitrije   0.9  S     atum-terraform-watch --services=32 --sla=100%', tone: 'muted' },
      ],
    };
  }

  if (first === 'git') {
    const gitSub = cleanTokens[1]?.toLowerCase();
    if (gitSub === 'status') {
      return {
        lines: [
          { text: 'On branch main', tone: 'cyan' },
          { text: "Your branch is up to date with 'origin/main'.", tone: 'muted' },
          { text: '' },
          { text: 'nothing to commit, working tree clean — ready for your engineering team.', tone: 'green' },
        ],
      };
    }
    if (gitSub === 'log') {
      return runCommand('dimitrije career', ctx);
    }
    return { lines: [{ text: "Try `git status` or `git log`.", tone: 'muted' }] };
  }

  if (first === 'ping') {
    return {
      lines: [
        { text: `PING ${PROFILE.email} (Belgrade CET): 56 data bytes`, tone: 'cyan' },
        { text: '64 bytes: icmp_seq=0 ttl=64 time=1.3 ms — replies fast during EU & US-morning hours', tone: 'green' },
      ],
    };
  }

  if (first === 'sudo') {
    return {
      lines: [
        {
          text: `visitor is not in the sudoers file. Nice try — email ${PROFILE.email} for root access.`,
          tone: 'red',
        },
      ],
    };
  }

  if (first === 'rm') {
    return {
      lines: [
        {
          text: 'rm: permission denied — Makefast Copy-on-Write snapshots are immutable.',
          tone: 'red',
        },
      ],
    };
  }

  if (first === 'exit') {
    return {
      lines: [{ text: 'Session pinned. Click `↻ reboot` in the top bar to restart.', tone: 'muted' }],
    };
  }

  if (first === 'man') {
    return runCommand('dimitrije help', ctx);
  }

  // --- DIMITRIJE PORTFOLIO BINARY COMMANDS ---
  const args = first === 'dimitrije' ? cleanTokens.slice(1) : cleanTokens;
  const sub = args[0]?.toLowerCase();

  if ((first === 'dimitrije' && !sub) || sub === 'help' || sub === '--help' || sub === '-h') {
    return {
      lines: [
        { text: 'dimitrije v1.0.0 — Interactive Engineering Portfolio CLI', tone: 'accent' },
        { text: '' },
        { text: 'COMMANDS:', tone: 'bold' },
        { text: '  dimitrije whoami                    Executive profile, bio & links', tone: 'cyan' },
        { text: '  dimitrije impact                    Verified Before -> After production diff', tone: 'cyan' },
        { text: '  dimitrije projects [slug]           Inspect makefast, reassistant, ghac, terrashield', tone: 'cyan' },
        { text: '  dimitrije career [--company <name>] Career history formatted as git log (2017 -> 2026)', tone: 'cyan' },
        { text: '  dimitrije checks                    7/7 verified production & benchmark checks', tone: 'cyan' },
        { text: '  dimitrije stack                     Technical stack, education & security cert', tone: 'cyan' },
        { text: '  dimitrije contact [--copy]          Contact details & copy email to clipboard', tone: 'cyan' },
        { text: '  dimitrije open <target>             Open github | linkedin | reassistant | makefast | ghac', tone: 'cyan' },
        { text: '' },
        { text: 'TIP: Add `--json` to any dimitrije command · Tab autocompletes · ↑/↓ history.', tone: 'muted' },
      ],
    };
  }

  if (sub === 'whoami') {
    if (hasJson) return { lines: jsonLines(PROFILE) };
    return {
      lines: [
        { text: `${PROFILE.name}  @${PROFILE.handle}`, tone: 'accent' },
        { text: PROFILE.title, tone: 'bold' },
        { text: PROFILE.location, tone: 'muted' },
        { text: '' },
        { text: PROFILE.summary },
        { text: '' },
        { text: `Availability: ${PROFILE.availability}`, tone: 'green' },
        { text: `Email:        ${PROFILE.email}`, tone: 'cyan' },
        { text: `Phone:        ${PROFILE.phone}`, tone: 'cyan' },
        { text: `GitHub:       ${PROFILE.github}`, tone: 'cyan', url: PROFILE.github },
        { text: `LinkedIn:     ${PROFILE.linkedin}`, tone: 'cyan', url: PROFILE.linkedin },
        { text: `Live Product: ${PROFILE.website}`, tone: 'cyan', url: PROFILE.website },
      ],
    };
  }

  if (sub === 'impact' || sub === 'diff') {
    if (hasJson) return { lines: jsonLines(IMPACT_DELTAS) };
    const lines: TermLine[] = [
      { text: 'PRODUCTION IMPACT DIFF  (verified before → after)', tone: 'accent' },
      { text: '' },
    ];
    for (const d of IMPACT_DELTAS) {
      lines.push({ text: `${d.metric}  (${d.company})  [${d.delta}]`, tone: 'bold' });
      lines.push({ text: `  - ${d.before}`, tone: 'red' });
      lines.push({ text: `  + ${d.after}`, tone: 'green' });
      lines.push({ text: `    ${d.detail}`, tone: 'muted' });
      lines.push({ text: '' });
    }
    return { lines };
  }

  if (sub === 'projects' || sub === 'project') {
    const query = args[1]?.toLowerCase();
    if (query) {
      const found = PROJECTS.find(
        (p) => p.slug === query || p.name.toLowerCase().includes(query)
      );
      if (!found) {
        return {
          lines: [
            {
              text: `error: unknown project '${query}'. Available: ${PROJECTS.map((p) => p.slug).join(', ')}`,
              tone: 'red',
            },
          ],
        };
      }
      if (hasJson) return { lines: jsonLines(found) };
      const lines: TermLine[] = [
        { text: `${found.name}  [${found.status}]  ${found.period}`, tone: 'accent' },
        { text: found.tagline, tone: 'bold' },
        { text: found.url, tone: 'cyan', url: found.url },
        { text: '' },
        { text: found.summary },
        { text: '' },
        { text: `Metrics: ${found.metrics.join(' · ')}`, tone: 'green' },
        { text: '' },
        { text: 'Highlights:', tone: 'bold' },
        ...found.highlights.map((h) => ({ text: `  + ${h}`, tone: 'green' as const })),
        { text: '' },
        { text: `Stack: ${found.stack.join(', ')}`, tone: 'muted' },
      ];
      return { lines };
    }

    if (hasJson) return { lines: jsonLines(PROJECTS) };
    const lines: TermLine[] = [
      { text: 'FLAGSHIP PROJECTS  (run `dimitrije projects <slug>` for full dossier)', tone: 'accent' },
      { text: '' },
    ];
    for (const p of PROJECTS) {
      lines.push({
        text: `${p.slug.padEnd(13, ' ')} ${p.name}  [${p.status}]`,
        tone: 'cyan',
      });
      lines.push({ text: `              ${p.tagline}` });
      lines.push({ text: `              ${p.metrics.join(' · ')}`, tone: 'muted' });
      lines.push({ text: '' });
    }
    return { lines };
  }

  if (sub === 'career' || sub === 'log') {
    let companyFilter: string | undefined;
    const flagIdx = args.findIndex((a) => a === '--company' || a === '-c');
    if (flagIdx !== -1 && args[flagIdx + 1]) {
      companyFilter = args[flagIdx + 1].toLowerCase();
    } else if (args[1] && !args[1].startsWith('-')) {
      companyFilter = args[1].toLowerCase();
    }

    const entries = companyFilter
      ? CAREER.filter((c) => c.company.toLowerCase().includes(companyFilter))
      : CAREER;

    if (entries.length === 0) {
      return {
        lines: [{ text: `error: no career entry matched '${companyFilter}'`, tone: 'red' }],
      };
    }

    if (hasJson) return { lines: jsonLines(entries) };
    const lines: TermLine[] = [
      { text: 'CAREER GIT LOG  (2017 → 2026)', tone: 'accent' },
      { text: '' },
    ];
    for (const c of entries) {
      const tag = c.tag ? ` (${c.tag})` : '';
      lines.push({
        text: `${c.hash}${tag}  ${c.company} — ${c.role}  (${c.period})`,
        tone: 'cyan',
      });
      lines.push({ text: `  ${c.context}`, tone: 'muted' });
      lines.push({ text: `  ${c.impact.join(' · ')}`, tone: 'green' });
      for (const b of c.bullets) {
        lines.push({ text: `  • ${b}` });
      }
      lines.push({ text: '' });
    }
    return { lines };
  }

  if (sub === 'checks' || sub === 'ci') {
    if (hasJson) return { lines: jsonLines(CI_CHECKS) };
    const lines: TermLine[] = [
      { text: `PRODUCTION VERIFICATION CHECKS  (${CI_CHECKS.length}/${CI_CHECKS.length} passed)`, tone: 'accent' },
      { text: '' },
    ];
    for (const c of CI_CHECKS) {
      lines.push({ text: `  ✓ ${c.name.padEnd(48, ' ')} ${c.duration}`, tone: 'green' });
      lines.push({ text: `    ${c.summary}`, tone: 'muted' });
    }
    return { lines };
  }

  if (sub === 'stack' || sub === 'skills') {
    if (hasJson) {
      return {
        lines: jsonLines({
          stack: STACK,
          education: PROFILE.education,
          certification: PROFILE.certification,
        }),
      };
    }
    const lines: TermLine[] = [{ text: 'TECHNICAL STACK & CREDENTIALS', tone: 'accent' }, { text: '' }];
    for (const cat of STACK) {
      lines.push({ text: cat.name, tone: 'cyan' });
      for (const item of cat.items) {
        lines.push({ text: `  + ${item}`, tone: 'green' });
      }
      lines.push({ text: '' });
    }
    lines.push({ text: `Education:     ${PROFILE.education}`, tone: 'bold' });
    lines.push({ text: `Certification: ${PROFILE.certification}`, tone: 'bold' });
    return { lines };
  }

  if (sub === 'contact' || sub === 'hire') {
    const wantsCopy = args.includes('--copy') || args.includes('-c');
    if (hasJson) {
      return {
        lines: jsonLines({
          email: PROFILE.email,
          phone: PROFILE.phone,
          github: PROFILE.github,
          linkedin: PROFILE.linkedin,
          website: PROFILE.website,
          location: PROFILE.location,
          availability: PROFILE.availability,
        }),
        copyEmail: wantsCopy,
      };
    }
    const lines: TermLine[] = [
      { text: 'CONTACT DIMITRIJE', tone: 'accent' },
      { text: '' },
      { text: `  Email:        ${PROFILE.email}`, tone: 'cyan' },
      { text: `  Phone:        ${PROFILE.phone}`, tone: 'cyan' },
      { text: `  GitHub:       ${PROFILE.github}`, tone: 'cyan', url: PROFILE.github },
      { text: `  LinkedIn:     ${PROFILE.linkedin}`, tone: 'cyan', url: PROFILE.linkedin },
      { text: `  Reassistant:  ${PROFILE.website}`, tone: 'cyan', url: PROFILE.website },
      { text: `  Availability: ${PROFILE.availability}`, tone: 'green' },
    ];
    if (wantsCopy) {
      lines.push({ text: '' });
      lines.push({ text: `  ✓ Copied ${PROFILE.email} to clipboard.`, tone: 'green' });
    }
    return { lines, copyEmail: wantsCopy };
  }

  if (sub === 'open') {
    const target = args[1]?.toLowerCase() ?? '';
    const map: Record<string, string> = {
      github: PROFILE.github,
      gh: PROFILE.github,
      linkedin: PROFILE.linkedin,
      li: PROFILE.linkedin,
      reassistant: PROFILE.website,
      web: PROFILE.website,
      makefast: 'https://github.com/DimitrijeDragasevic/makefast',
      ghac: 'https://github.com/DimitrijeDragasevic/ghac',
      terrashield: 'https://github.com/DimitrijeDragasevic/TerraShield',
    };
    const url = map[target];
    if (!url) {
      return {
        lines: [
          {
            text: `error: unknown target '${target}'. Try: github, linkedin, reassistant, makefast, ghac, terrashield`,
            tone: 'red',
          },
        ],
      };
    }
    return {
      lines: [{ text: `Opening ${url} ...`, tone: 'green', url }],
      openUrl: url,
    };
  }

  return {
    lines: [
      {
        text: `zsh: command not found: ${trimmed}. Type 'help', 'ls', or 'neofetch'.`,
        tone: 'red',
      },
    ],
  };
}
