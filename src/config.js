export function getConfigFields() {
	return [
		{ type: 'textinput', id: 'host', label: 'Address of the computer running OpenSong', width: 6, minLength: 1 },
		{ type: 'number', id: 'port', label: 'API port', width: 4, default: 8082, min: 1, max: 65535 },
		{
			type: 'secret-text',
			id: 'auth',
			label: 'API authentication key',
			description: 'Leave empty if no key is set in OpenSong',
			width: 6,
		},
	]
}
