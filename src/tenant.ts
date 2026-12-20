/**
 * Capitalizes the first letter, leaves the rest untouched
 * (so `team_beta` becomes `Team_beta`).
 */
export function capitalize(text: string): string {
  return text.charAt(0).toUpperCase() + text.slice(1)
}

/**
 * Returns the display-name suffix for a gateway model id like
 * `acme/claude-opus-5-5`, e.g. ` (Acme)`.
 * Returns null when the id has no `tenant/` prefix.
 */
export function tenantSuffix(modelId: string): string | null {
  const slash = modelId.indexOf('/')
  if (slash <= 0) return null
  return ` (${capitalize(modelId.slice(0, slash))})`
}
