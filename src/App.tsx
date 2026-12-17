import { useEffect, useState } from 'react';
import { ShellView } from './components/ShellView';
import { initTelemetry, trackAction } from './telemetry/otel';

const BOOT_SEQUENCE = [
  '[0.012] kernel  :: dimitrije.os v9.0 (rust · distributed systems · applied ai)',
  '[0.094] mount   :: /dev/reassistant → 27 feeds · 120,482 active listings [ok]',
  '[0.188] mount   :: /dev/makefast    → 33ms 10gb db fork · 100/100 replay [ok]',
  '[0.296] sync    :: /dev/atum-gcp    → 32 cloud run · 100.00% uptime      [ok]',
  '[0.412] verify  :: /dev/vision-eval → 95.4% acc · 0 false positives      [ok]',
  '[0.510] ready   :: launching interactive shell → `dimitrije help`',
];

function getBelgradeTime(): string {
  try {
    return new Intl.DateTimeFormat('en-GB', {
      timeZone: 'Europe/Belgrade',
      hour: '2-digit',
      minute: '2-digit',
      hour12: false,
    }).format(new Date());
  } catch {
    return '--:--';
  }
}

export default function App() {
  const [bootPhase, setBootPhase] = useState<'booting' | 'fading' | 'ready'>('booting');
  const [sessionKey, setSessionKey] = useState(0);
  const [cmdCount, setCmdCount] = useState(1);
  const [clock, setClock] = useState(getBelgradeTime);

  useEffect(() => {
    initTelemetry();
    const id = window.setInterval(() => setClock(getBelgradeTime()), 15_000);
    return () => window.clearInterval(id);
  }, []);

  useEffect(() => {
    if (bootPhase === 'ready') return;
    const skip = () => setBootPhase('ready');
    window.addEventListener('keydown', skip, { once: true });

    const timer =
      bootPhase === 'booting'
        ? window.setTimeout(() => setBootPhase('fading'), 1050)
        : window.setTimeout(() => setBootPhase('ready'), 340);

    return () => {
      window.clearTimeout(timer);
      window.removeEventListener('keydown', skip);
    };
  }, [bootPhase]);

  const handleReboot = () => {
    trackAction('reboot');
    setSessionKey((k) => k + 1);
    setCmdCount(1);
    setBootPhase('booting');
  };

  return (
    <div className="desktop-stage">
      {/* Centered Frosted-Glass Floating Terminal */}
      <div className="viewport">
        <div className="term-window">
          <header className="term-chrome">
            <div className="tab-pill">
              <span className="tab-icon">◆</span>
              <span>dimitrije.sh</span>
            </div>

            <div className="chrome-right">
              <button
                type="button"
                className="chrome-btn"
                onClick={handleReboot}
                title="Reboot shell session"
              >
                ×
              </button>
            </div>
          </header>

          {bootPhase !== 'ready' ? (
            <div
              className={`boot-screen ${bootPhase === 'fading' ? 'fading' : ''}`}
              onClick={() => setBootPhase('ready')}
            >
              {BOOT_SEQUENCE.map((line, i) => (
                <div
                  key={line}
                  className={`boot-line ${
                    line.includes('[ok]')
                      ? 't-green'
                      : i === 0
                      ? 't-cyan t-bold'
                      : 't-accent'
                  }`}
                  style={{ animationDelay: `${i * 115}ms` }}
                >
                  {line}
                </div>
              ))}
            </div>
          ) : (
            <ShellView key={sessionKey} onCommandRun={() => setCmdCount((c) => c + 1)} />
          )}

          {/* Lualine-style Bottom Status Bar */}
          <footer className="lualine">
            <div className="lualine-left">
              <span className="lua-pill lua-pill-mint">SHELL</span>
              <span className="lua-seg">
                <span className="t-accent">◆</span> <strong>dimitrije</strong>
              </span>
              <span className="lua-seg hide-mobile">
                <span className="t-cyan">⎇</span> main
              </span>
              <span className="lua-seg hide-mobile">
                <span className="t-green">+2,314</span> <span className="t-red">−608</span>
              </span>
              <span className="lua-seg hide-mobile">
                <span className="t-green">✓ 7/7</span>
              </span>
            </div>

            <div className="lualine-right">
              <span className="lua-seg hide-mobile">95.4% eval</span>
              <span className="lua-seg">cmd:{cmdCount}</span>
              <span className="lua-pill lua-pill-amber">{clock} CET</span>
            </div>
          </footer>
        </div>
      </div>
    </div>
  );
}
