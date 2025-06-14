<script lang="ts">
	import type { User } from "$lib/server/db/schema";
	import type { Snippet } from "svelte";
	import Sidebar from "./Sidebar.svelte";

	const { user, children }: { user: User; children: Snippet } = $props();
</script>

<div class="main-container">
	<Sidebar {user} />

	<main>
		{@render children()}
	</main>
</div>

<style>
	main {
		width: 40%;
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
