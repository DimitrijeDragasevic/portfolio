// Private OpenTelemetry OTLP/HTTP JSON receiver for dimitrije.sh
// AWS Lambda (Node.js 22, ARM64, 128 MB) — 100% Free Tier, write-only (no public read endpoint).
// Logs structured visitor + command telemetry exclusively to private AWS CloudWatch Logs.

const ALLOWED_ORIGINS = new Set([
  'https://dimitrije.sh',
  'https://www.dimitrije.sh',
  'https://main.dq3b3jfmid9ln.amplifyapp.com',
]);

function flattenAttrs(attrs = []) {
  const out = {};
  for (const a of attrs) {
    if (!a || !a.key || !a.value) continue;
    const v = a.value;
    out[a.key] = v.stringValue ?? v.intValue ?? v.doubleValue ?? v.boolValue;
  }
  return out;
}

export const handler = async (event) => {
  const origin = event.headers?.origin || event.headers?.Origin || '';
  const allowOrigin = ALLOWED_ORIGINS.has(origin) ? origin : 'https://dimitrije.sh';

  const corsHeaders = {
    'Access-Control-Allow-Origin': allowOrigin,
    'Access-Control-Allow-Methods': 'POST, OPTIONS',
    'Access-Control-Allow-Headers': 'Content-Type',
  };

  const method = event.requestContext?.http?.method || event.httpMethod || 'GET';

  if (method === 'OPTIONS') {
    return { statusCode: 204, headers: corsHeaders, body: '' };
  }

  if (method !== 'POST') {
    return { statusCode: 405, headers: corsHeaders, body: '' };
  }

  try {
    const rawBody = event.isBase64Encoded
      ? Buffer.from(event.body || '', 'base64').toString('utf8')
      : event.body || '{}';

    if (rawBody.length > 32_768) {
      return { statusCode: 413, headers: corsHeaders, body: '' };
    }

    const data = JSON.parse(rawBody);
    const httpCtx = event.requestContext?.http || {};
    const visitorIp = httpCtx.sourceIp || 'unknown';
    const userAgent = httpCtx.userAgent || event.headers?.['user-agent'] || 'unknown';

    for (const rs of data.resourceSpans || []) {
      const resAttrs = flattenAttrs(rs.resource?.attributes);
      for (const ss of rs.scopeSpans || []) {
        for (const span of ss.spans || []) {
          const spanAttrs = flattenAttrs(span.attributes);
          // Structured JSON line for CloudWatch Logs Insights
          console.log(
            JSON.stringify({
              event_type: 'otel_span',
              span_name: span.name,
              trace_id: span.traceId,
              session_id: resAttrs['session.id'],
              visitor_ip: visitorIp,
              user_agent: userAgent,
              ...spanAttrs,
            })
          );
        }
      }
    }

    return {
      statusCode: 200,
      headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      body: '{"partialSuccess":{}}',
    };
  } catch {
    return { statusCode: 400, headers: corsHeaders, body: '' };
  }
};
