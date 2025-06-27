<script lang="ts">
	import type { User } from "$lib/server/db/schema";

	const { user }: { user: User | null } = $props();

	let navOpen = $state(false);

	// on navigate close nav
</script>

<button onclick={() => { navOpen = !navOpen }} aria-label="Toggle Navagation Menu" class="fa fa-bars"></button>

<nav class={ navOpen ? "open" : ""}>
	<hgroup>
		<h1>Saffron</h1>
		<!-- <p>The Instagram Clone of the Future.</p> -->
	</hgroup>

	<a href="/">		<i class="fa fa-house"></i> Home</a>
	<a href="/create">	<i class="fa fa-plus"></i>  Create</a>
	<a href="/pay">		<i class="fa fa-money-bill"></i> Pay</a>
	<a href="/message">	<i class="fa fa-comments"></i> Messages</a>
	<a href="/">		<i class="fa fa-chart-line"></i> Analytics</a>
	<a href="/">		<i class="fa fa-gear"></i> Settings</a>

	{#if user != null}
		<a class="bottom" href="/account">Profile</a>
		<a href="/account/logout"><i class="fa fa-arrow-right-from-bracket"></i>Log Out</a>
	{:else}
		<a class="bottom" href="/login">Log in</a>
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
