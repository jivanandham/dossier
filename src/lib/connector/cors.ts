/**
 * CORS for the connector's endpoints, so an MCP app that runs in a browser,
 * such as the MCP Inspector, can sign in and call /api/mcp from its own
 * origin. Any origin is fine: these endpoints take a bearer token or a
 * one-time code, never the session cookie, and "*" keeps browsers from
 * sending cookies along.
 */
const ALLOW = { "access-control-allow-origin": "*" };

/** The headers a browser app has to read: where to sign in, and MCP's own. */
const EXPOSE = { "access-control-expose-headers": "www-authenticate, mcp-session-id, mcp-protocol-version" };

/** The answer to a browser's preflight, for the methods the endpoint takes. */
export function preflight(methods: string): Response {
  return new Response(null, {
    status: 204,
    headers: {
      ...ALLOW,
      "access-control-allow-methods": methods,
      "access-control-allow-headers": "authorization, content-type, mcp-protocol-version, mcp-session-id, last-event-id",
      "access-control-max-age": "86400",
    },
  });
}

/** The same response, readable by a browser app on another origin. */
export function withCors(response: Response): Response {
  const headers = new Headers(response.headers);
  for (const [key, value] of Object.entries({ ...ALLOW, ...EXPOSE })) headers.set(key, value);
  return new Response(response.body, { status: response.status, statusText: response.statusText, headers });
}
