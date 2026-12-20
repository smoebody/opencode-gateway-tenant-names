import { Plugin } from '@opencode/plugin'
import { parseProviders, tenantSuffix } from './tenant.ts'

// Gateway providers whose discovered model IDs carry a "tenant/model" prefix.
// models.dev enrichment collapses such models to the same display name (e.g.
// several different "Claude Fable 5.2" entries), so the tenant is appended to
// the name to keep it visible in the /models selector.
//
// No providers are enabled out of the box; list the provider IDs (the keys of
// the `provider` map in opencode.json) in the plugin's `options.providers`:
//
//   {
//     "plugins": [
//       {
//         "package": "@smoe/opencode-gateway-tenant-names",
//         "options": { "providers": ["my-gateway"] }
//       }
//     ]
//   }

export default Plugin.define({
  id: 'gateway-tenant-names',
  async setup(ctx) {
    const providers = new Set(parseProviders(ctx.options.providers))
    await ctx.model.transform((editor) => {
      for (const providerID of providers) {
        for (const model of editor.list(providerID)) {
          const suffix = tenantSuffix(model.id)
          if (suffix === null) continue
          // Idempotency guard: transforms replay on every registry rebuild.
          if (model.name.endsWith(suffix)) continue
          editor.update(providerID, model.id, (draft) => {
            draft.name = `${draft.name}${suffix}`
          })
        }
      }
    })
  },
})
