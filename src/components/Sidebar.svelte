<script lang="ts">
	import type { User } from "$lib/server/db/schema";

	const { user }: { user: User } = $props();
</script>

<nav>
	<hgroup>
		<h1>Saffron</h1>
		<!-- <p>The Instagram Clone of the Future.</p> -->
	</hgroup>

	<a href="/">Home</a>
	<a href="/create">Create</a>
	<a href="/pay">Pay</a>
	<a href="/">Messages</a>
	<a href="/">Analytics</a>
	<a href="/">Settings</a>

	{#if user != null}
		<a href="/account">Profile</a>
	{:else}
		<a href="/login">Log in</a>
	{/if}
</nav>

<style>
	nav {
		display: flex;
		flex-direction: column;
		padding: 1rem 2rem;
		position: fixed;
		height: 100%;
		background: var(--bg);

		z-index: 5;

		& h1 {
			padding: 1rem 0;
		}

		& a {
			padding: 0.5rem 0;

			&:last-child {
				margin-top: auto;
			}
		}

		box-shadow: 2px 5px rgba(0, 0, 0, 0.1);
	}
</style>
