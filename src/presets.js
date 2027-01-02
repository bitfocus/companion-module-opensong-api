import { combineRgb } from '@companion-module/base'
import { ACTIVE_STYLE } from './feedbacks.js'

export function getPresets(label) {
	const presets = {}
	const preset = (id, name, text, action, feedbacks = []) => {
		presets[id] = {
			type: 'simple',
			name,
			style: { text, size: 'auto', color: combineRgb(255, 255, 255), bgcolor: combineRgb(0, 0, 0) },
			steps: [{ down: action ? [{ actionId: action[0], options: action[1] ?? {} }] : [], up: [] }],
			feedbacks,
		}
		return id
	}
	const section = (id, name) => preset(id, name, name, ['current_song_section', { section: id }])
	const mode = (name, action, feedbackMode) =>
		preset(`mode_${feedbackMode}`, `Screen Mode ${name}`, name, action, [
			{ feedbackId: 'mode', options: { mode: feedbackMode }, style: ACTIVE_STYLE },
		])

	const structure = [
		{
			id: 'navigation',
			name: 'Navigation',
			definitions: [
				preset('next', 'Next', 'Next Slide', ['next']),
				preset('previous', 'Previous', 'Prev Slide', ['previous']),
				preset('first', 'First', 'First Slide', ['first']),
				preset('last', 'Last', 'Last Slide', ['last']),
				preset('sect_next', 'Next Section', 'Next Section', ['sect_next']),
				preset('sect_previous', 'Previous Section', 'Prev Section', ['sect_previous']),
			],
		},
		{
			id: 'song',
			name: 'Current Song',
			definitions: [
				preset('title', 'Song Title', `$(${label}:song_title)`),
				preset('verse', 'Current Song Verse', 'Verse', ['current_song_verse', { number: 1 }]),
				section('chorus', 'Chorus'),
				section('bridge', 'Bridge'),
				section('prechorus', 'Pre-Chorus'),
				section('tag', 'Tag'),
			],
		},
		{
			id: 'modes',
			name: 'Screen Modes',
			definitions: [
				mode('Normal', ['screen_normal'], 'N'),
				mode('Black', ['screen_toggle', { mode: 'black' }], 'B'),
				mode('White', ['screen_toggle', { mode: 'white' }], 'W'),
				mode('Hide', ['screen_toggle', { mode: 'hide' }], 'H'),
				mode('Logo', ['screen_toggle', { mode: 'logo' }], 'L'),
				mode('Freeze', ['screen_toggle', { mode: 'freeze' }], 'F'),
			],
		},
	]
	return { structure, presets }
}
