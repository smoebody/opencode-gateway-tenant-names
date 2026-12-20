import assert from 'node:assert/strict'
import { test } from 'node:test'
import { capitalize, tenantSuffix } from '../src/tenant.ts'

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
