export function getActions(instance) {
	const action = (name, path, options = []) => ({
		name,
		options,
		callback: ({ options: values }) => instance.device?.post(typeof path === 'string' ? path : path(values)),
	})

	return {
		next: action('Next Slide', 'presentation/slide/next'),
		previous: action('Previous Slide', 'presentation/slide/previous'),
		first: action('First Slide', 'presentation/slide/first'),
		last: action('Last Slide', 'presentation/slide/last'),
		sect_next: action('Next Section', 'presentation/section/next'),
		sect_previous: action('Previous Section', 'presentation/section/previous'),
		current_song_section: action('Current Song Section', ({ section }) => `presentation/song/current/${section}`, [
			{
				type: 'dropdown',
				id: 'section',
				label: 'Section',
				default: 'chorus',
				choices: [
					{ id: 'chorus', label: 'Chorus' },
					{ id: 'bridge', label: 'Bridge' },
					{ id: 'prechorus', label: 'Pre-Chorus' },
					{ id: 'tag', label: 'Tag' },
				],
			},
		]),
		current_song_verse: action(
			'Current Song Verse',
			({ number }) => `presentation/song/current/verse/verse:${number}`,
			[{ type: 'number', id: 'number', label: 'Verse', default: 1, min: 0, max: 999 }],
		),
		screen_normal: action('Screen Normal Mode', 'presentation/screen/normal'),
		screen_toggle: action('Screen Toggle Mode', ({ mode }) => `presentation/screen/${mode}`, [
			{
				type: 'dropdown',
				id: 'mode',
				label: 'Mode',
				default: 'black',
				choices: [
					{ id: 'black', label: 'Black' },
					{ id: 'white', label: 'White' },
					{ id: 'hide', label: 'Hide' },
					{ id: 'logo', label: 'Logo' },
					{ id: 'freeze', label: 'Freeze' },
				],
			},
		]),
		show_message: action(
			'Show Message',
			({ message }) => `presentation/screen/alert/message:${encodeURIComponent(message)}`,
			[{ type: 'textinput', id: 'message', label: 'Message', default: '', useVariables: true }],
		),
		hide_message: action('Hide Message', 'presentation/screen/alert/message:'),
		close: action('Close Presentation', 'presentation/close'),
	}
}
