<script lang="ts">
	import "@fortawesome/fontawesome-free/css/all.min.css";
	import "../../global.css";

	import { source } from "sveltekit-sse";

	import { fly } 			from "svelte/transition";
	import { cubicIn, cubicOut } 	from "svelte/easing";

	import { beforeNavigate, afterNavigate } from "$app/navigation";

	import Main 		 from "../../components/Main.svelte";
	import Loader 		 from "../../components/Loader.svelte";
	import Fullscreen 	 from "../../components/Fullscreen.svelte";
	import { notifications } from "../../stores/notifications";

	let { data, children } = $props();

	let notifs: string[] = $state([]);
	notifications.subscribe((value) => {
		notifs = value;
	});

	const messageEvent = source('/api/notifications/messages').select('message');
	messageEvent.subscribe((msg) => {
		if (msg != "") {
			const message = JSON.parse(msg);

			switch (message.msgType) {
			case "message":
				notifs.push("New message: " + JSON.parse(msg).content);
			case "post":
				notifs.push("You have received a post");
			case "payment":
				notifs.push("You have received a payment");
			}
		}
	})

	let isLoading = $state(false);

	beforeNavigate(() => (isLoading = true));
	afterNavigate(() => (isLoading = false));
</script>

{#if isLoading}
	<Fullscreen>
		<Loader colour="#fff" />
	</Fullscreen>
{/if}

<Main>
	{#key data.pathname}
		<div
			in:fly={{ easing: cubicOut, y: 10, duration: 300, delay: 400 }}
			out:fly={{ easing: cubicIn, y: -10, duration: 300 }}
			style="height: 100%;"
		>
			{@render children()}
		</div>
	{/key}
</Main>

<ul class="notifs">
	{#each notifs as n}
		<li class="card notif">{n}</li>
	{/each}
</ul>

<style>
	.notifs {
		display: flex;
		flex-direction: column;
		gap: 0.5rem;

		align-items: end;

		position: fixed;

		right: 1rem;
		bottom: 1rem;

		list-style: none;
	}

	.notif {
		position: relative;

		animation:
			in 1s ease-out,
			out 1s ease-in;
		animation-delay: 0s, 4s;
		animation-fill-mode: forwards, forwards;

		overflow: clip;
	}

	.notif::after {
		content: "";
		position: absolute;

		left: 2px;
		right: 2px;
		bottom: 2px;

		border-radius: 99999px;

		height: 3px;

		background: grey;

		animation: timer 5s linear;
		animation-fill-mode: forwards;
	}

	@keyframes in {
		0% {
			filter: blur(10px);
			opacity: 0;
			margin-top: -2.5rem;
		}

		50% {
			filter: blur(0px);
			opacity: 1;
		}

		100% {
			filter: blur(0px);
			opacity: 1;
			margin-top: 0rem;
		}
	}

	@keyframes out {
		0% {
			filter: blur(0px);
			opacity: 1;
			margin-right: 0rem;
		}

		50% {
			filter: blur(10px);
			opacity: 0;
		}

		100% {
			filter: blur(10px);
			opacity: 0;
			margin-right: -5rem;
			display: none;
		}
	}

	@keyframes timer {
		0% {
			width: 0%;
		}

		100% {
			width: 100%;
		}
	}
</style>
