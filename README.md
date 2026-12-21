# @smoe/opencode-gateway-tenant-names

[OpenCode](https://opencode.ai) plugin that appends the tenant prefix of
multi-tenant LLM gateway model IDs to the model display name.

## Problem

When OpenCode discovers models from an OpenAI-compatible gateway
(`discovery: { "format": "openai" }`) and the gateway prefixes model IDs with
a tenant name (e.g. `acme/claude-opus-5-5`), the models.dev enrichment
collapses all tenants to the same display name — you end up with several
indistinguishable "Claude Opus 5.5" entries in the `/models` selector.

## Solution

The plugin appends the tenant to the display name, keeping the nice
models.dev names and limits intact:

```
Claude Opus 5.5 (Acme)
Claude Fable 5.2 (Beta)
Claude Fable 5.2 (North)
```

Models that models.dev does not recognize keep their raw model ID as the
display name (tenant prefix included). For those the plugin replaces the
prefix with the same tenant suffix:

```
claude-fable-5.2 (Acme)
```

## Installation

Add the package to the `plugins` array in your `opencode.json`:

```jsonc
{
  "$schema": "https://opencode.ai/config.json",
  "provider": {
    "my-gateway": {
      "name": "My Gateway",
      "npm": "@ai-sdk/openai-compatible",
      "options": {
        "baseURL": "https://gateway.example.com/v1"
      },
      "discovery": { "format": "openai" }
    }
  },
  "plugins": [
    {
      "package": "@smoe/opencode-gateway-tenant-names",
      "options": {
        "providers": ["my-gateway"]
      }
    }
  ]
}
```

## Configuration

No providers are enabled out of the box. List the gateway provider IDs —
the keys of the `provider` map in `opencode.json`, e.g. `my-gateway` in the
example above — in the plugin's `options.providers` array:

```jsonc
{
  "plugins": [
    {
      "package": "@smoe/opencode-gateway-tenant-names",
      "options": {
        "providers": ["my-gateway", "another-gateway"]
      }
    }
  ]
}
```

Only models whose ID contains a `tenant/` prefix are renamed; the transform is
idempotent across registry rebuilds.

## Development

```bash
npm install
npm run typecheck   # tsc --noEmit
npm test            # node --test
npm run build       # compile to dist/
npm run lint        # biome lint
npm run format      # biome format check
```

## License

MIT
