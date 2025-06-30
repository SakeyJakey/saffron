<script lang="ts">
	import type { Snippet } from "svelte";
	import type { MouseEventHandler } from "svelte/elements";

	let { onclick, children }: { onclick: MouseEventHandler<HTMLButtonElement>, children: Snippet } = $props();
</script>

<style>

div {
    position: relative;
}

button {
    background-color: var(--ac1);
    border: 2px solid transparent;
    border-radius: 25px;
    padding: 10px 20px;
    font-size: 16px;
    cursor: pointer;
    position: relative;
    overflow: hidden;
    transition: color 0.4s ease;
}

button::before {
    content: '';
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    bottom: 0;
    background: var(--ac2);
    z-index: -1;
    border-radius: 25px;
    filter: blur(10px);
    animation: rotate-animation 5s linear infinite;
}

@keyframes rotate-animation {
    0% {
        transform: rotate(0deg);
    }
    100% {
        transform: rotate(360deg);
    }
}

</style>

<div>
	<button onclick={onclick}>
		{@render children()}
	</button>
</div>
