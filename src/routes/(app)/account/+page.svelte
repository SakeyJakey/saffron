<script lang='ts'>
	import { enhance } from '$app/forms';
	import type { PageData } from './$types';

	let { data }: { data: PageData } = $props();
</script>

<style>
.destructive {
	color: red;
}
</style>

<h1>Hi, {data.user.username}!</h1>
<p>Your user ID is {data.user.id}.</p>
<form method='post' action='?/logout' use:enhance>
	<button>Sign Out</button>
	<button formaction="?/delete" class="destructive">Delete Account</button>
</form>
