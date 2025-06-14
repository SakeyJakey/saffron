<script lang="ts">
	import { enhance } from "$app/forms";
	import type { ActionData } from "./$types";

	let { form }: { form: ActionData } = $props();
</script>

<h1>Login/Register</h1>
<form method="post" action="?/login" use:enhance>
	<input type="text" name="username" placeholder="Username" />
	<input type="password" name="password" placeholder="Password" />

	<button>Login</button>
	<button formaction="?/register">Register</button>
</form>
<p style="color: red">{form?.message ?? ""}</p>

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
