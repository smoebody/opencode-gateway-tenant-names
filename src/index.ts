import { Plugin } from '@opencode/plugin'
import { displayName, parseProviders } from './tenant.ts'

export default Plugin.define({
  id: 'gateway-tenant-names',
  async setup(ctx) {
    const providers = new Set(parseProviders(ctx.options.providers))
    await ctx.model.transform((editor) => {
      for (const providerID of providers) {
        for (const model of editor.list(providerID)) {
          // displayName() returns null when nothing changes; it also carries
          // the idempotency guard, since transforms replay on every rebuild.
          const name = displayName(model.id, model.name)
          if (name === null) continue
          editor.update(providerID, model.id, (draft) => {
            draft.name = name
          })
        }
      }
    })
  },
})
