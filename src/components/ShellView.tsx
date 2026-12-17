import { useEffect, useRef, useState } from 'react';
import {
  AUTOCOMPLETE_COMMANDS,
  runCommand,
  type TermLine,
} from '../engine/commandEngine';
import { PROFILE } from '../data/portfolioData';
import { trackAction, trackCommand } from '../telemetry/otel';

interface ShellEntry {
  id: number;
  cwd: string;
  command?: string;
  lines: TermLine[];
}

interface ShellViewProps {
  onCommandRun?: () => void;
}

const ASCII_BANNER = `██████╗ ██╗███╗   ███╗██╗████████╗██████╗ ██╗     ██╗███████╗
██╔══██╗██║████╗ ████║██║╚══██╔══╝██╔══██╗██║     ██║██╔════╝
██║  ██║██║██╔████╔██║██║   ██║   ██████╔╝██║     ██║█████╗
██║  ██║██║██║╚██╔╝██║██║   ██║   ██╔══██╗██║██   ██║██╔══╝
██████╔╝██║██║ ╚═╝ ██║██║   ██║   ██║  ██║██║╚█████╔╝███████╗`;

const QUICK_COMMANDS = [
  'dimitrije help',
  'dimitrije whoami',
  'dimitrije impact',
  'dimitrije projects',
  'dimitrije projects makefast',
  'dimitrije career --company atum',
  'dimitrije checks',
  'dimitrije stack',
  'dimitrije contact --copy',
];

function createInitialEntries(): ShellEntry[] {
  const helpResult = runCommand('dimitrije help', { cwd: '~', history: [] });
  return [
    {
      id: 1,
      cwd: '~',
      command: 'dimitrije help',
      lines: helpResult.lines,
    },
  ];
}

export function ShellView({ onCommandRun }: ShellViewProps) {
  const [entries, setEntries] = useState<ShellEntry[]>(createInitialEntries);
  const [cwd, setCwd] = useState('~');
  const [input, setInput] = useState('');
  const [history, setHistory] = useState<string[]>(['dimitrije help']);
  const [histIdx, setHistIdx] = useState(-1);
  const inputRef = useRef<HTMLInputElement>(null);
  const outputRef = useRef<HTMLDivElement>(null);
  const lastEntryRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    inputRef.current?.focus();
  }, []);

  useEffect(() => {
    if (entries.length <= 1) {
      outputRef.current?.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
    if (lastEntryRef.current && outputRef.current) {
      const containerTop = outputRef.current.getBoundingClientRect().top;
      const entryTop = lastEntryRef.current.getBoundingClientRect().top;
      const targetScrollTop = outputRef.current.scrollTop + (entryTop - containerTop) - 14;
      outputRef.current.scrollTo({ top: Math.max(0, targetScrollTop), behavior: 'smooth' });
    }
  }, [entries]);

  const execute = (raw: string, source: 'typed' | 'chip' = 'typed') => {
    const cmd = raw.trim();
    if (!cmd) return;

    const t0 = performance.now();
    const nextHistory = [cmd, ...history];
    setHistory(nextHistory);
    setHistIdx(-1);
    setInput('');
    onCommandRun?.();

    const result = runCommand(cmd, { cwd, history: nextHistory });
    trackCommand(cmd, source, performance.now() - t0);

    if (result.newCwd) {
      setCwd(result.newCwd);
    }
    if (result.copyEmail) {
      navigator.clipboard?.writeText(PROFILE.email).catch(() => {});
      trackAction('copy_email');
    }
    if (result.openUrl) {
      window.open(result.openUrl, '_blank', 'noopener,noreferrer');
      trackAction('open_link', result.openUrl);
    }
    if (result.clear) {
      setEntries([]);
      return;
    }

    setEntries((prev) => [
      ...prev,
      { id: Date.now() + Math.random(), cwd, command: cmd, lines: result.lines },
    ]);
  };

  const onKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'ArrowUp') {
      e.preventDefault();
      if (history.length === 0) return;
      const next = Math.min(histIdx + 1, history.length - 1);
      setHistIdx(next);
      setInput(history[next]);
    } else if (e.key === 'ArrowDown') {
      e.preventDefault();
      if (histIdx <= 0) {
        setHistIdx(-1);
        setInput('');
      } else {
        const next = histIdx - 1;
        setHistIdx(next);
        setInput(history[next]);
      }
    } else if (e.key === 'Tab') {
      e.preventDefault();
      const q = input.trim().toLowerCase();
      if (!q) return;
      const match = AUTOCOMPLETE_COMMANDS.find((c) => c.startsWith(q));
      if (match) setInput(match);
    }
  };

  const toneClass = (tone?: TermLine['tone']) => {
    switch (tone) {
      case 'accent': return 't-accent';
      case 'green': return 't-green';
      case 'red': return 't-red';
      case 'cyan': return 't-cyan';
      case 'muted': return 't-muted';
      case 'bold': return 't-bold';
      default: return '';
    }
  };

  return (
    <div className="shell-root" onClick={() => inputRef.current?.focus()}>
      <div className="shell-quickbar">
        <span className="t-muted" style={{ fontSize: 11 }}>
          run:
        </span>
        {QUICK_COMMANDS.map((cmd) => (
          <button
            key={cmd}
            type="button"
            className="quick-chip"
            onClick={(e) => {
              e.stopPropagation();
              execute(cmd, 'chip');
            }}
          >
            {cmd}
          </button>
        ))}
      </div>

      <div className="shell-output" ref={outputRef}>
        <pre className="ascii-banner">{ASCII_BANNER}</pre>
        <div className="mobile-banner">
          <div className="mobile-banner-title">DIMITRIJE</div>
          <div className="mobile-banner-sub">Applied AI · Rust · Systems Infra</div>
        </div>

        {entries.map((entry, idx) => (
          <div
            key={entry.id}
            ref={idx === entries.length - 1 ? lastEntryRef : undefined}
            className="shell-entry"
          >
            {entry.command && (
              <div className="shell-cmd-echo">
                <span className="prompt-user">dimitrije</span>
                <span className="t-muted">@</span>
                <span className="prompt-path">{entry.cwd}</span>
                <span className="t-muted">❯</span>
                <span className="t-bold">{entry.command}</span>
              </div>
            )}
            {entry.lines.map((line, i) => (
              <div
                key={i}
                className={`shell-line ${toneClass(line.tone)}`}
                style={{ animationDelay: `${Math.min(i * 18, 280)}ms` }}
              >
                {line.url ? (
                  <a
                    href={line.url}
                    target="_blank"
                    rel="noreferrer"
                    onClick={() => trackAction('click_link', line.url)}
                  >
                    {line.text}
                  </a>
                ) : (
                  line.text || '\u00A0'
                )}
              </div>
            ))}
          </div>
        ))}
        <div className="shell-scroll-spacer" aria-hidden="true" />
      </div>

      <form
        className="shell-input-row"
        onSubmit={(e) => {
          e.preventDefault();
          execute(input);
        }}
      >
        <span className="prompt-user">dimitrije</span>
        <span className="t-muted prompt-at-desktop">@</span>
        <span className="prompt-path prompt-at-desktop">{cwd}</span>
        <span className="t-muted">❯</span>
        <input
          ref={inputRef}
          className="shell-input"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={onKeyDown}
          autoCapitalize="none"
          autoCorrect="off"
          autoComplete="off"
          spellCheck={false}
          enterKeyHint="send"
          placeholder="type `dimitrije impact` or tap above..."
          aria-label="Terminal command input"
        />
        <button
          type="button"
          className="mobile-key-btn"
          onClick={() => {
            const q = input.trim().toLowerCase();
            if (!q) return;
            const match = AUTOCOMPLETE_COMMANDS.find((c) => c.startsWith(q));
            if (match) setInput(match);
            inputRef.current?.focus();
          }}
        >
          Tab
        </button>
        <button type="submit" className="mobile-key-btn primary">
          ↵
        </button>
      </form>
    </div>
  );
}
