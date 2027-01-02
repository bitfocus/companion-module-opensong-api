import { InstanceStatus } from '@companion-module/base'

const RECONNECT_DELAY = 5000
const REQUEST_TIMEOUT = 5000

// API: https://opensong.org/development/api/
export class OpenSong {
	/** @type {{ running: boolean, title?: string, mode?: string }} */
	state = { running: false }
	#host
	#headers = { 'Content-Type': 'application/json' }
	#events
	#socket
	#reconnectTimer
	#destroyed = false

	/**
	 * @param {{ host: string, port: number, auth?: string }} options
	 * @param {{ onStatus: Function, onChange: Function, onLog: Function }} events
	 */
	constructor({ host, port, auth }, events) {
		this.#events = events
		if (!host || !port) {
			events.onStatus(InstanceStatus.BadConfig, 'Enter the address and port of OpenSong')
			return
		}
		this.#host = `${host}:${port}`
		if (auth) this.#headers.Authorization = `Basic ${Buffer.from(auth).toString('base64')}`
		events.onStatus(InstanceStatus.Connecting)
		this.#connect()
	}

	destroy() {
		this.#destroyed = true
		clearTimeout(this.#reconnectTimer)
		if (this.#socket?.readyState === WebSocket.OPEN) this.#socket.send('/ws/unsubscribe/presentation')
		this.#socket?.close()
	}

	async post(path) {
		if (!this.#host) return
		try {
			const response = await fetch(`http://${this.#host}/${path}`, {
				method: 'POST',
				headers: this.#headers,
				body: '{}',
				signal: AbortSignal.timeout(REQUEST_TIMEOUT),
			})
			if (this.#destroyed) return
			if (response.status === 401) {
				this.#events.onStatus(InstanceStatus.AuthenticationFailure, 'OpenSong did not accept the authentication key')
			} else if (!response.ok) {
				this.#events.onLog('warn', `OpenSong refused ${path} (HTTP ${response.status})`)
			} else if (this.#socket?.readyState === WebSocket.OPEN) {
				this.#events.onStatus(InstanceStatus.Ok)
			}
		} catch (err) {
			if (!this.#destroyed) this.#events.onLog('error', `Command failed: ${err.cause?.message ?? err.message}`)
		}
	}

	#connect() {
		const socket = new WebSocket(`ws://${this.#host}/ws`)
		this.#socket = socket
		socket.addEventListener('open', () => {
			if (this.#destroyed) return
			socket.send('/ws/subscribe/presentation')
			this.#events.onStatus(InstanceStatus.Ok)
		})
		socket.addEventListener('message', ({ data }) => {
			if (!this.#destroyed && typeof data === 'string') this.#receive(data)
		})
		socket.addEventListener('close', () => {
			if (this.#destroyed) return
			this.#events.onStatus(InstanceStatus.ConnectionFailure, 'No connection to OpenSong')
			this.#reconnectTimer = setTimeout(() => this.#connect(), RECONNECT_DELAY)
		})
		// A close event always follows
		socket.addEventListener('error', () => {})
	}

	#receive(message) {
		if (message.includes('not available')) return
		if (/<presentation running="1"/.test(message)) {
			this.state = {
				running: true,
				title: message.match(/<title>(.*)<\/title>/)?.[1] ?? this.state.title,
				mode: message.match(/<screen mode="(\S)">/)?.[1] ?? this.state.mode,
			}
		} else {
			this.state = { running: false }
		}
		this.#events.onChange()
	}
}
