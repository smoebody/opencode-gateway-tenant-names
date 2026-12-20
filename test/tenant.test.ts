import assert from 'node:assert/strict'
import { test } from 'node:test'
import { capitalize, parseProviders, tenantSuffix } from '../src/tenant.ts'

test('capitalize only touches the first letter', () => {
  assert.equal(capitalize('acme'), 'Acme')
  assert.equal(capitalize('team_beta'), 'Team_beta')
})

test('extracts the tenant prefix and capitalizes it', () => {
  assert.equal(tenantSuffix('acme/claude-opus-5-5'), ' (Acme)')
  assert.equal(tenantSuffix('team_beta/claude-fable-5.2'), ' (Team_beta)')
  assert.equal(tenantSuffix('north/gpt-5.2'), ' (North)')
})

test('returns null without a usable tenant prefix', () => {
  assert.equal(tenantSuffix('claude-opus-5-5'), null)
  assert.equal(tenantSuffix('/leading-slash'), null)
  assert.equal(tenantSuffix(''), null)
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
