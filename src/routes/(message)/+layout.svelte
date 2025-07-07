<script lang="ts">
	import "@fortawesome/fontawesome-free/css/all.min.css";
	import "../../global.css";

	import { fly } from "svelte/transition";
	import { cubicIn, cubicOut } from "svelte/easing";

	import { beforeNavigate, afterNavigate } from "$app/navigation";

	import Fullscreen from "../../components/Fullscreen.svelte";
	import Loader from "../../components/Loader.svelte";
	import Main from "../../components/messages/Main.svelte";

	let { data, children } = $props();

	let isLoading = $state(false);

	beforeNavigate(() => (isLoading = true));
	afterNavigate(() => (isLoading = false));
</script>

{#if isLoading}
	<Fullscreen>
		<Loader colour="#fff" />
	</Fullscreen>
{/if}

<Main conversations={data.conversations}>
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
