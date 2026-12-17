// Lightweight OpenTelemetry OTLP/HTTP JSON v1 browser tracer (zero external SDK bloat)
// Emits standard W3C Trace Context + OTLP ExportTraceServiceRequest (`resourceSpans`)

const ENDPOINT = (import.meta.env.VITE_OTLP_ENDPOINT as string | undefined)?.trim() || '';

function randomHex(bytes: number): string {
  const arr = new Uint8Array(bytes);
  crypto.getRandomValues(arr);
  return Array.from(arr, (b) => b.toString(16).padStart(2, '0')).join('');
}

function nowUnixNano(): string {
  return `${BigInt(Date.now()) * 1_000_000n}`;
}

type AttrVal = string | number | boolean;

function toOtlpAttributes(attrs: Record<string, AttrVal | undefined>) {
  const out: Array<{ key: string; value: Record<string, unknown> }> = [];
  for (const [key, val] of Object.entries(attrs)) {
    if (val === undefined || val === '') continue;
    if (typeof val === 'string') {
      out.push({ key, value: { stringValue: val } });
    } else if (typeof val === 'boolean') {
      out.push({ key, value: { boolValue: val } });
    } else if (Number.isInteger(val)) {
      out.push({ key, value: { intValue: String(val) } });
    } else {
      out.push({ key, value: { doubleValue: val } });
    }
  }
  return out;
}

const TRACE_ID = randomHex(16);
const SESSION_ID = randomHex(8);
const SESSION_START_MS = Date.now();
let commandsExecuted = 0;

function sendOtlpSpan(
  name: string,
  attributes: Record<string, AttrVal | undefined>,
  durationMs = 1,
  useBeacon = false
) {
  if (!ENDPOINT) return;

  const endMs = Date.now();
  const startNano = `${BigInt(Math.max(0, endMs - Math.max(1, Math.round(durationMs)))) * 1_000_000n}`;
  const endNano = `${BigInt(endMs) * 1_000_000n}`;

  const payload = {
    resourceSpans: [
      {
        resource: {
          attributes: toOtlpAttributes({
            'service.name': 'dimitrije-portfolio-web',
            'service.version': '1.0.0',
            'deployment.environment': 'production',
            'session.id': SESSION_ID,
          }),
        },
        scopeSpans: [
          {
            scope: { name: 'dimitrije.sh/otel-browser', version: '1.0.0' },
            spans: [
              {
                traceId: TRACE_ID,
                spanId: randomHex(8),
                name,
                kind: 1,
                startTimeUnixNano: startNano,
                endTimeUnixNano: endNano,
                attributes: toOtlpAttributes(attributes),
                status: { code: 1 },
              },
            ],
          },
        ],
      },
    ],
  };

  const body = JSON.stringify(payload);

  try {
    if (useBeacon && navigator.sendBeacon) {
      navigator.sendBeacon(ENDPOINT, new Blob([body], { type: 'text/plain;charset=UTF-8' }));
      return;
    }
    fetch(ENDPOINT, {
      method: 'POST',
      mode: 'cors',
      keepalive: true,
      headers: { 'Content-Type': 'text/plain;charset=UTF-8' },
      body,
    }).catch(() => {});
  } catch {
    // Telemetry must never break the user experience
  }
}

let sessionStarted = false;

export function initTelemetry() {
  if (sessionStarted || !ENDPOINT) return;
  sessionStarted = true;

  const params = new URLSearchParams(window.location.search);
  const isMobile = window.innerWidth <= 640;

  sendOtlpSpan('portfolio.session.start', {
    'url.path': window.location.pathname,
    'url.host': window.location.host,
    'http.referrer': document.referrer || 'direct',
    'utm.source': params.get('utm_source') || undefined,
    'utm.medium': params.get('utm_medium') || undefined,
    'utm.campaign': params.get('utm_campaign') || undefined,
    'device.type': isMobile ? 'mobile' : 'desktop',
    'screen.viewport': `${window.innerWidth}x${window.innerHeight}`,
    'browser.language': navigator.language,
    'browser.timezone': Intl.DateTimeFormat().resolvedOptions().timeZone,
  });

  const endSession = () => {
    const durationSec = Math.round((Date.now() - SESSION_START_MS) / 1000);
    sendOtlpSpan(
      'portfolio.session.end',
      {
        'session.duration_sec': durationSec,
        'session.commands_count': commandsExecuted,
        'end.timestamp_ns': nowUnixNano(),
      },
      1,
      true
    );
  };

  window.addEventListener('pagehide', endSession, { once: true });
}

export function trackCommand(
  rawCommand: string,
  source: 'typed' | 'chip' | 'auto',
  durationMs: number
) {
  if (source !== 'auto') commandsExecuted += 1;
  const trimmed = rawCommand.trim();
  const tokens = trimmed.split(/\s+/);
  const cmd = tokens[0]?.toLowerCase() || '';
  const sub = cmd === 'dimitrije' ? tokens[1]?.toLowerCase() || 'help' : cmd;

  sendOtlpSpan(
    'portfolio.command.exec',
    {
      'cli.raw': trimmed.slice(0, 120),
      'cli.command': sub,
      'cli.source': source,
      'cli.json_flag': tokens.includes('--json'),
    },
    durationMs
  );
}

export function trackAction(action: string, target?: string) {
  sendOtlpSpan('portfolio.action', {
    'ui.action': action,
    'ui.target': target,
  });
}
