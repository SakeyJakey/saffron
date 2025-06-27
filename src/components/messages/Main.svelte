<script lang="ts">
	import type { User } from "$lib/server/db/schema";
	import type { Snippet } from "svelte";
	import Conversations from "./Conversations.svelte";

	const { user, conversations, children }: { user: User, conversations: User[], children: Snippet } = $props();
</script>

<div class="main-container">
	<Conversations user={user} conversations={conversations} />

	<main>
		{@render children()}
	</main>
</div>

<style>
	main {
		max-width: 600px;
		margin: 0 auto;
		height: 100%;
		overflow: scroll;

		padding: 1rem 0;
	}

	.main-container {
		display: flex;
		flex-direction: row;
		height: 100%;
		overflow: hidden;

		background: var(--bgd);
	}
</style>
