import assert from 'node:assert/strict'
import { test } from 'node:test'
import { capitalize, displayName, parseProviders } from '../src/tenant.ts'

test('capitalize only touches the first letter', () => {
  assert.equal(capitalize('acme'), 'Acme')
  assert.equal(capitalize('team_beta'), 'Team_beta')
})

test('appends the tenant suffix to models.dev names', () => {
  assert.equal(displayName('acme/claude-opus-5-5', 'Claude Opus 5.5'), 'Claude Opus 5.5 (Acme)')
  assert.equal(
    displayName('team_beta/claude-fable-5.2', 'Claude Fable 5.2'),
    'Claude Fable 5.2 (Team_beta)'
  )
})

test('replaces the raw tenant prefix for unknown models', () => {
  // models.dev does not recognize the model, so the display name is still
  // the raw id; the prefix becomes the suffix.
  assert.equal(
    displayName('acme/claude-opus-5-5', 'acme/claude-opus-5-5'),
    'claude-opus-5-5 (Acme)'
  )
  assert.equal(displayName('north/gpt-5.2', 'north/gpt-5.2'), 'gpt-5.2 (North)')
})

test('self-heals an already-suffixed raw id name', () => {
  assert.equal(displayName('acme/x', 'acme/x (Acme)'), 'x (Acme)')
})

test('returns null without a usable tenant prefix', () => {
  assert.equal(displayName('claude-opus-5-5', 'Claude Opus 5.5'), null)
  assert.equal(displayName('/leading-slash', '/leading-slash'), null)
  assert.equal(displayName('', ''), null)
})

test('is idempotent for names that already carry the suffix', () => {
  // Transforms replay on every registry rebuild.
  assert.equal(displayName('acme/claude-opus-5-5', 'Claude Opus 5.5 (Acme)'), null)
  assert.equal(displayName('north/gpt-5.2', 'gpt-5.2 (North)'), null)
})

test('parses provider IDs from the plugin options', () => {
  assert.deepEqual(parseProviders(['my-gateway', ' another-gateway ']), [
    'my-gateway',
    'another-gateway',
  ])
  assert.deepEqual(parseProviders([]), [])
})

test('ignores non-string entries and invalid option values', () => {
  assert.deepEqual(parseProviders(undefined), [])
  assert.deepEqual(parseProviders('my-gateway'), [])
  assert.deepEqual(parseProviders(['ok', 42, null, '', '  ']), ['ok'])
})
