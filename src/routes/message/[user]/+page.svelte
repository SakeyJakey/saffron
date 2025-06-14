<script lang="ts">
	import { flip } from "svelte/animate";
	import { notify } from "../../../stores/notifications";

	import { source } from 'sveltekit-sse'

	let { data } = $props();
	
	const messages = $state(data.messages);
	const recipient = data.recipient;

	let messageInput = $state("");

	const messageEvent = source('/api/notifications/messages').select('message');

	messageEvent.subscribe((msg) => {
		if (msg != "") {
			messages.push(JSON.parse(msg));
		}
	})

	async function inputKeyDown(event: KeyboardEvent) {
		if (event.key == "Enter") {
			send();
		}
	}

	async function send() {
		const response = await fetch(`/api/message/${data.recipient.id}`, {
			method: "POST",
			headers: {
				"Content-Type": "application/json"
			},
			body: JSON.stringify({
				content: messageInput
			})
		});

		if (response.ok) {
			messages.push({
				id: (await response.json()).id,
				sent: true,
				content: messageInput
			});
		} else {
			notify((await response.json()).message);
		}

		messageInput = "";
	}
</script>

<div class="container">
	<div class="card topbar">
		<span>&lt;</span>
		<img alt="User" src="/pfp/{recipient.pfp}" />
		<span>@{recipient.username}</span>
	</div>

	<div class="autoscroll">
		<div class="history">
			{#each messages as m (m.id)}
				<div class="message" in:flip>
					{#if m.sent}
						<div class="card right">{m.content}</div>
					{:else}
						<div class="card left">{m.content}</div>
					{/if}
				</div>
			{/each}
		</div>
	</div>

	<div class="card messagebox">
		<input type="text" name="message" bind:value={messageInput} onkeydown={inputKeyDown} placeholder="Send a message." />
		<button onclick={send}>Send</button>
	</div>
</div>

<style>
	.topbar {
		display: flex;
		flex-direction: row;
		align-items: center;

		& img {
			max-width: 2rem;
		}
	}

	.message {
		display: contents;
	}

	.container {
		height: 100%;

		display: flex;
		flex-direction: column;

		gap: 1rem;
	}

	.autoscroll { /* snap to bottom */
		scroll-snap-type: y proximity;
		overflow-y: scroll;
		flex-grow: 1;
	}

	.history {
		position: relative;
		display: flex;
		flex-direction: column;
		gap: 0.75rem;
		scroll-snap-align: end;
	}

	.history > div:last-child {
		margin-bottom: 0.5rem; /* give last message extra space from messagebox */
	}

	.messagebox {
		display: flex;
		align-items: center;
		padding: 0;

		& input {
			width: 100%;
			height: 100%;
			border: none;
			padding: 0.5rem;
			background: transparent;
			outline: none !important;
		}

		& button {
			right: 0;
		}
	}

	.left {
		margin-right: auto;
		background: var(--ac1);
		color: var(--bg);
		z-index: 1;
	}

	.right {
		margin-left: auto;
		background: var(--ac2);
		color: var(--bg);
		z-index: 1;
	}

	.event {
		text-transform: uppercase;
		position: sticky;
		color: var(--gr);
		text-align: center;
		background: var(--bgd);
		top: 0;
		z-index: 0;
	}
</style>
