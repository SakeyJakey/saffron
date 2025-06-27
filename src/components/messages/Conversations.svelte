<script lang="ts">
	import type { User } from "$lib/server/db/schema";

	const { user, conversations }: { user: User, conversations: User[] } = $props();
	
	let selected = $state(-1);

	let navOpen = $state(false);

	function switchConversation(e: MouseEvent, i: number) {
		selected = i;
		document.location.replace("/message/" + conversations[i].username);
	}
</script>

<button onclick={() => { navOpen = !navOpen }} aria-label="Toggle Navagation Menu" class="fa fa-bars"></button>

<nav class={ navOpen ? "open" : ""}>
	{#each conversations as r, i}
		<button
			onclick={(e) => switchConversation(e, i)}
			class={selected == i ?
				"conversation selected" :
				"conversation"
			}
		>
			<img alt="Profile" src="/pfp/{r.pfp}" />
			<div class="info">
				<strong>{r.username}</strong>
				<span>{r.username}</span>
			</div>
		</button>
	{/each}
</nav>

<style>
	.conversation {
		display: flex;
		flex-direction: row;
		align-items: center;
		gap: 0.25rem;

		/* remove default button style */
		border: none;
		border-radius: 0;

		cursor: pointer;

		padding: 1rem;

		& img {
			max-width: 3rem;
		}

		& .info {
			display: flex;
			flex-direction: column;
		}

		&:hover {
			background: var(--bgd);
		}
	}

	.selected {
			background: var(--bgd);
	}

	nav {
		display: flex;
		flex-direction: column;
		position: fixed;
		height: 100%;
		background: var(--bg);

		width: 10rem;

		z-index: 5;

		box-shadow: 2px 5px rgba(0, 0, 0, 0.1);
	}

	@media only screen and (max-width: 1000px) {
		button {
			position: absolute;
			top: 1rem;
			left: 1rem;
			width: 3rem;
			height: 3rem;

			z-index: 8;
		}

		nav {
			width: 100%;
			align-items: center;
			opacity: 0;
			animation: close 0.5s ease-out;
			animation-fill-mode: forwards;
		}

		.open {
			display: flex;
			animation: open 0.5s ease-out;
			animation-fill-mode: forwards;
		}
	}

	@keyframes close {
		from {
			opacity: 1;
		}

		to {
			opacity: 0;
			display: none;
			pointer-events: none;
		}
	}

	@keyframes open {
		from {
			opacity: 0;
		}

		to {
			opacity: 1;
			pointer-events: all;
		}
	}
</style>
