<script lang="ts">
	import { enhance } from "$app/forms";
	import { onMount } from "svelte";
	import Centre from "../../../components/Centre.svelte";
	import { notify } from "../../../stores/notifications";

	let { form } = $props();

	let destination = $state("/");

	onMount(() => {
		const params = new URLSearchParams(window.location.search);
		destination = encodeURIComponent(params.get("dest") || "/");
	});

	$effect(() => {
		if (form?.message) notify(form?.message);
	});
</script>

<Centre>
	<h1>Login/Register</h1>
	<form method="post" action="?/login&dest={destination}" use:enhance>
		<input type="text" name="username" placeholder="Username" />
		<input type="password" name="password" placeholder="Password" />

		<button>Login</button>
		<button formaction="?/register&dest={destination}">Register</button>
	</form>
</Centre>

<style>
	form {
		display: flex;
		flex-direction: column;
		align-items: stretch;
		gap: 0.5rem;
	}

	input,
	button {
		border-radius: 99999px;
		padding: 0.5rem;
		border: 1px solid black;
		text-align: center;
	}
</style>
