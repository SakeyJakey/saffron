<script lang="ts">
	import { flip } from "svelte/animate";
	import { notify } from "../../../../stores/notifications";

	import { source } from "sveltekit-sse";
	import MessageContent from "../../../../components/messages/MessageContent.svelte";

	let { data } = $props();

	const messages = $state(data.messages);
	const recipient = data.recipient;

	let messageInput = $state("");

	const messageEvent = source("/api/notifications/messages").select("message");

	messageEvent.subscribe((msg) => {
		if (msg != "") {
			messages.push(JSON.parse(msg));
		}
	});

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
			messages.push((await response.json()).newMessage);
		} else {
			notify((await response.json()).message);
		}

		messageInput = "";
	}
</script>

<div class="container">
	<div class="card topbar">
		<img class="pfp" alt="User" src="/pfp/{recipient.pfp}" />
		<span>@{recipient.username}</span>
	</div>

	<div class="autoscroll">
		<div class="history">
			{#each messages as m (m.id)}
				<div class="message">
					<MessageContent sent={m.senderId == data.sender.id} message={m} />
				</div>
			{/each}
		</div>
	</div>

	<div class="card messagebox">
		<input
			type="text"
			name="message"
			bind:value={messageInput}
			onkeydown={inputKeyDown}
			placeholder="Send a message."
		/>
		<button onclick={send}>Send</button>
	</div>
</div>

<style>
	.topbar {
		display: flex;
		flex-direction: row;
		align-items: center;
		gap: 0.5rem;

		& img {
			width: 2rem;
			height: 2rem;
			border-radius: 99999px;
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

	.autoscroll {
		/* snap to bottom */
		scroll-snap-type: y mandatory;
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
		align-items: stretch;
		padding: 0;
		overflow: clip;
		height: 3rem;

		& input {
			width: 100%;
			height: 100%;
			border: none;
			padding: 0.5rem;
			background: transparent;
			outline: none !important;
			box-shadow: none;
			border-radius: 0;
		}

		& button {
			border-radius: 0;
			box-shadow: none;
			outline: none !important;
			border: none !important;
		}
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
