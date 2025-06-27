<script lang="ts">
	import type { Snippet } from "svelte";

	let { children }: { children: Snippet } = $props();
</script>

<div class="fullscreen">
	{@render children()}
</div>

<style>
	.fullscreen {
		background: rgba(0, 0, 0, 0.5);
		backdrop-filter: blur(10px);

		position: fixed;
		left: 0;
		right: 0;
		width: 100%;
		height: 100%;

		display: flex;
		justify-content: center;
		align-items: center;

		z-index: 99;

		animation: in 0.5s ease-out;

		pointer-events: all;
	}

	@keyframes in {
		0% {
			background: rgba(0, 0, 0, 0);
			backdrop-filter: blur(0px);
		}

		100% {
			background: rgba(0, 0, 0, 0.5);
			backdrop-filter: blur(10px);
		}
	}
</style>
