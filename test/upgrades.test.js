import assert from 'node:assert/strict'
import { test } from 'node:test'
import { UpgradeScripts } from '../src/upgrades.js'

const upgrade = (config, secrets = null) => UpgradeScripts[0]({}, { config, secrets, actions: [], feedbacks: [] })

test('the authentication key moves to the secrets', () => {
	const result = upgrade({ host: 'opensong', port: '8082', auth: 'key' })
	assert.deepEqual(result.updatedConfig, { host: 'opensong', port: 8082 })
	assert.deepEqual(result.updatedSecrets, { auth: 'key' })
	assert.deepEqual(upgrade({ port: 8082, auth: null }).updatedSecrets, { auth: '' })
	assert.equal(upgrade({ port: 8082 }).updatedConfig, null)
})
