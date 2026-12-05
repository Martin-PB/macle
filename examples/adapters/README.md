# HTTP JSON host adapter (optional)

This example demonstrates how a host can register a generic HTTP JSON component without putting executable code or credentials in a MACLE model.

It is **not** a built-in adapter and is not installed automatically.

## Host registration

```js
import { createAdapterRegistry, runMacleProcessAsync } from "../../tools/macle-runtime.mjs";
import { createHttpJsonAdapter } from "./http-json.mjs";

const registry = createAdapterRegistry({
  "http.json": createHttpJsonAdapter({
    allowedOrigins: ["https://api.example.com"]
  })
}, {
  resolveSecret: async opaqueReference => secretStore.resolve(opaqueReference)
});

const result = await runMacleProcessAsync(model, {
  processId: "deliver-diagnostic",
  input,
  adapterRegistry: registry,
  timeoutMs: 15_000
});
```

The host supplies:
- the exact HTTPS origins the adapter may contact;
- the fetch implementation (optional, defaults to global `fetch`);
- the secret resolver, which maps opaque references to secret values.

The DSL supplies a resource with a non-secret `config.baseUrl` and an opaque secret reference, plus a realization config such as:

```json
{
  "resourceRef": "crm-api",
  "method": "POST",
  "path": "/v1/dossiers",
  "inputPort": "record",
  "outputPort": "stored",
  "authSecretKey": "bearerToken"
}
```

The adapter asks for the declared `bearerToken` reference using `context.resolveSecret("bearerToken")`. It never reads a raw credential from the DSL.

## Guardrails

- HTTPS only.
- Exact origin allowlist; no wildcard matching.
- Origin-relative paths only; attempts to escape the allowlisted origin are rejected.
- Redirects are rejected.
- Ambient browser credentials are omitted; response caching is disabled.
- Only GET and POST are supported.
- Request and response bodies are limited to 1 MiB.
- Bearer credentials are resolved by the host and never logged or serialized.
- Adapter timeouts and cancellation come from the async MACLE runtime.

The allowlist is a host policy, not a substitute for network egress controls. A server-side host must still enforce its own DNS/IP and outbound-network policy. This example does not implement retries, OAuth flows, pagination, streaming, OpenAPI import or provider-specific schemas.


## Studio PWA

The consultant Studio can use this adapter directly:
1. Declare an `http.origin` resource with `config.baseUrl` and opaque `secretRefs`.
2. Select `http.json` as a realization adapter and set `resourceRef`, `method`, `path`, `inputPort`, `outputPort`, and optionally `authSecretKey`.
3. In the resource editor, explicitly authorize the HTTPS origin on this device.
4. Configure the referenced secret in the session dialog.

The origin allowlist is stored separately from the model. Secret values remain in JavaScript memory only for the current tab and are cleared on `pagehide`; they must be entered again after a reload. Browser CORS policy still applies.