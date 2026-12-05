/**
 * Optional, host-installed HTTP JSON adapter.
 *
 * It is intentionally not part of the built-in adapter registry. The host
 * must inject this function and explicitly allowlist exact HTTPS origins.
 */
const MAX_BODY_BYTES = 1024 * 1024;
const ALLOWED_METHODS = new Set(["GET", "POST"]);

function jsonSize(value) {
  return new TextEncoder().encode(value).byteLength;
}

function safeBaseUrl(resource, allowedOrigins) {
  const raw = resource?.config?.baseUrl;
  if (typeof raw !== "string" || !raw) throw new Error("HTTP resource must declare config.baseUrl");
  const base = new URL(raw);
  if (base.protocol !== "https:") throw new Error("HTTP adapter requires HTTPS");
  if (base.username || base.password || base.hash) throw new Error("HTTP resource URL must not contain credentials or a fragment");
  if (!allowedOrigins.has(base.origin)) throw new Error("HTTP origin is not allowlisted: " + base.origin);
  return base;
}

export function createHttpJsonAdapter({ allowedOrigins = [], fetchImpl = globalThis.fetch } = {}) {
  if (typeof fetchImpl !== "function") throw new Error("A fetch implementation is required");
  const allowed = new Set(allowedOrigins.map(value => {
    const url = new URL(value);
    if (url.protocol !== "https:" || url.origin !== value.replace(/\/$/, "")) throw new Error("Allowlist entries must be exact HTTPS origins");
    return url.origin;
  }));

  return async ({ inputs, config = {}, resource, context, realization }) => {
    const base = safeBaseUrl(resource, allowed);
    const path = config.path || "/";
    if (typeof path !== "string" || !path.startsWith("/") || path.startsWith("//")) throw new Error("HTTP path must be an origin-relative absolute path");
    const url = new URL(path, base);
    if (url.origin !== base.origin || url.username || url.password || url.hash) throw new Error("HTTP request path escapes its allowlisted origin");

    const method = String(config.method || "POST").toUpperCase();
    if (!ALLOWED_METHODS.has(method)) throw new Error("HTTP method is not allowed: " + method);
    const inputPort = config.inputPort || realization.contract.inputs[0]?.id;
    const outputPort = config.outputPort || realization.contract.outputs[0]?.id;
    if (!inputPort || !(inputPort in inputs)) throw new Error("HTTP adapter input port is missing: " + inputPort);
    if (!outputPort || !realization.contract.outputs.some(port => port.id === outputPort)) throw new Error("HTTP adapter output port is not declared: " + outputPort);

    const headers = { accept: "application/json" };
    let body;
    if (method === "GET") {
      const query = inputs[inputPort];
      if (!query || typeof query !== "object" || Array.isArray(query)) throw new Error("GET input must be a JSON object");
      for (const [key, value] of Object.entries(query)) url.searchParams.set(key, typeof value === "string" ? value : JSON.stringify(value));
    } else {
      body = JSON.stringify(inputs[inputPort]);
      if (jsonSize(body) > MAX_BODY_BYTES) throw new Error("HTTP request body exceeds 1 MiB");
      headers["content-type"] = "application/json";
    }

    if (config.authSecretKey) {
      const token = await context.resolveSecret(config.authSecretKey);
      if (typeof token !== "string" || !token || /[\r\n]/.test(token)) throw new Error("HTTP bearer credential is invalid");
      headers.authorization = "Bearer " + token;
    }

    const response = await fetchImpl(url, { method, headers, body, redirect: "error", credentials: "omit", cache: "no-store", signal: context.signal });
    if (!response.ok) throw new Error("HTTP service returned status " + response.status);
    const text = await response.text();
    if (jsonSize(text) > MAX_BODY_BYTES) throw new Error("HTTP response body exceeds 1 MiB");
    let payload;
    try { payload = text ? JSON.parse(text) : null; }
    catch { throw new Error("HTTP service did not return valid JSON"); }
    return { outputs: { [outputPort]: payload } };
  };
}
