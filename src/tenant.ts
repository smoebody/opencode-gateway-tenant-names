/**
 * Capitalizes the first letter, leaves the rest untouched
 * (so `team_beta` becomes `Team_beta`).
 */
export function capitalize(text: string): string {
  return text.charAt(0).toUpperCase() + text.slice(1)
}

/**
 * Returns the desired display name for a gateway model id like
 * `acme/claude-opus-5-5`, or null when the name should stay untouched.
 *
 * Models enriched by models.dev carry a human-readable name (`Claude Opus
 * 5.5`), which gets the tenant suffix appended (`Claude Opus 5.5 (Acme)`).
 * Models models.dev does not know keep the raw id as their display name
 * (`acme/claude-opus-5-5`); there the tenant prefix is replaced by the
 * suffix (`claude-opus-5-5 (Acme)`).
 *
 * Idempotency: transforms replay on every registry rebuild, so a name that
 * already ends with the suffix is left alone.
 */
export function displayName(modelId: string, name: string): string | null {
  const slash = modelId.indexOf('/')
  if (slash <= 0) return null
  const tenant = modelId.slice(0, slash)
  const suffix = ` (${capitalize(tenant)})`
  // The display name is still the raw model id: models.dev did not
  // recognize the model, so drop the tenant prefix from the name.
  if (name.startsWith(`${tenant}/`)) {
    return `${modelId.slice(slash + 1)}${suffix}`
  }
  if (name.endsWith(suffix)) return null
  return `${name}${suffix}`
}

/**
 * Parses the plugin's `providers` option from opencode.json into a list of
 * gateway provider IDs. The options object is untyped
 * (`Readonly<Record<string, any>>`), so anything that is not a string is
 * dropped; entries are trimmed and empties removed.
 */
export function parseProviders(value: unknown): string[] {
  if (!Array.isArray(value)) return []
  return value
    .filter((entry): entry is string => typeof entry === 'string')
    .map((entry) => entry.trim())
    .filter(Boolean)
}
