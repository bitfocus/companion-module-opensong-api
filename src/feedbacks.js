import { combineRgb } from '@companion-module/base'

export const ACTIVE_STYLE = { color: combineRgb(255, 255, 255), bgcolor: combineRgb(255, 0, 0) }

export function getFeedbacks(instance) {
	return {
		mode: {
			type: 'boolean',
			name: 'Screen Mode Active',
			description: 'Active while the screen is in this mode',
			defaultStyle: ACTIVE_STYLE,
			options: [
				{
					type: 'dropdown',
					id: 'mode',
					label: 'Mode',
					default: 'B',
					choices: [
						{ id: 'N', label: 'Normal' },
						{ id: 'B', label: 'Black' },
						{ id: 'W', label: 'White' },
						{ id: 'H', label: 'Hidden' },
						{ id: 'L', label: 'Logo' },
						{ id: 'F', label: 'Frozen' },
					],
				},
			],
			callback: ({ options }) => instance.device?.state.mode === options.mode,
		},
		running: {
			type: 'boolean',
			name: 'Presentation Active',
			description: 'Active while a presentation is running',
			defaultStyle: ACTIVE_STYLE,
			options: [],
			callback: () => !!instance.device?.state.running,
		},
	}
}
