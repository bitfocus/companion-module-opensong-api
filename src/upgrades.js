import { CreateConvertToBooleanFeedbackUpgradeScript } from '@companion-module/base'

// Companion counts how many of these have run, so only ever append to this list
export const UpgradeScripts = [
	// 2.0.0: the authentication key moved to the secrets store, and the port was text
	(_context, { config, secrets }) => {
		const result = { updatedConfig: null, updatedSecrets: null, updatedActions: [], updatedFeedbacks: [] }
		if (!config) return result
		if (config.auth !== undefined) {
			result.updatedSecrets = { ...secrets, auth: secrets?.auth || config.auth || '' }
			delete config.auth
			result.updatedConfig = config
		}
		if (typeof config.port === 'string' && /^\s*\d+\s*$/.test(config.port)) {
			config.port = Number(config.port)
			result.updatedConfig = config
		}
		return result
	},
	// 2.0.0: the feedbacks had their colors as options
	CreateConvertToBooleanFeedbackUpgradeScript({
		mode: { fg: 'color', bg: 'bgcolor' },
		running: { fg: 'color', bg: 'bgcolor' },
	}),
]
