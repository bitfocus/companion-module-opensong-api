import { InstanceBase } from '@companion-module/base'
import { getActions } from './actions.js'
import { getConfigFields } from './config.js'
import { getFeedbacks } from './feedbacks.js'
import { OpenSong } from './opensong.js'
import { getPresets } from './presets.js'
import { UpgradeScripts } from './upgrades.js'

export { UpgradeScripts }

export default class OpenSongInstance extends InstanceBase {
	/** @type {OpenSong | undefined} */
	device

	async init(config, _isFirstInit, secrets) {
		this.setActionDefinitions(getActions(this))
		this.setFeedbackDefinitions(getFeedbacks(this))
		this.setVariableDefinitions({ song_title: { name: 'Song Title' } })
		await this.configUpdated(config, secrets)
	}

	async configUpdated(config, secrets) {
		await this.destroy()
		const { structure, presets } = getPresets(this.label)
		this.setPresetDefinitions(structure, presets)
		this.device = new OpenSong(
			{ host: config.host, port: config.port, auth: secrets?.auth },
			{
				onStatus: (status, message) => this.updateStatus(status, message),
				onChange: () => this.#update(),
				onLog: (level, message) => this.log(level, message),
			},
		)
	}

	async destroy() {
		this.device?.destroy()
		this.device = undefined
	}

	getConfigFields() {
		return getConfigFields()
	}

	#update() {
		this.setVariableValues({ song_title: this.device.state.title ?? 'Song Title' })
		this.checkAllFeedbacks()
	}
}
