<script lang="ts">
	import { onNavigate } from "$app/navigation";

	let navOpen = $state(false);

	onNavigate(() => {
		navOpen = false;
	});
</script>

<button
	onclick={() => {
		navOpen = !navOpen;
	}}
	aria-label="Toggle Navagation Menu"
	class="fa fa-bars"
></button>

<nav class={navOpen ? "open" : ""}>
	<h1><i class="fa-solid fa-hurricane"></i>Saffron</h1>

	<a href="/"> <i class="fa fa-house"></i> Home</a>
	<a href="/create"> <i class="fa fa-plus"></i> Create</a>
	<a href="/pay"> <i class="fa fa-money-bill"></i> Pay</a>
	<a href="/message"> <i class="fa fa-comments"></i> Messages</a>

	<a class="bottom" href="/account"><i class="fa fa-circle-user"></i>Account</a>
</nav>

<style>
	nav {
		display: flex;
		flex-direction: column;
		padding: 1rem 2rem;
		position: fixed;
		height: 100%;
		background: var(--bg);
		box-shadow: 2px 5px rgba(0, 0, 0, 0.1);
		overflow-y: scroll;

		z-index: 5;
	}

	h1 {
		padding: 1rem 0;

		& i {
			background-clip: text;
			-webkit-background-clip: text;
			background-image: linear-gradient(to bottom, var(--ac1), var(--ac2));
			color: transparent;
			width: fit-content; /* gradient fits background so it must be same width as icon */

			transform: translateY(0.125rem) rotate(45deg);
		}
	}

	a {
		padding: 0.5rem 0;
		color: var(--fg);
		text-decoration: none;

		&:last-child {
			margin-top: auto;
		}
	}

	i {
		min-width: 1.5rem;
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
