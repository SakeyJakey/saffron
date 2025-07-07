<script lang="ts">
	import { enhance } from "$app/forms";
	import { notify } from "../../../stores/notifications";

	let { data, form } = $props();

	function upload() {
		document.getElementById("file")?.click();
	}

	$effect(() => {
		if (form?.message) notify(form?.message);
	});
</script>

<h1>Hi, {data.user.username}!</h1>
<form method="post" action="?/pfp" use:enhance enctype="multipart/form-data">
	<button onclick={upload} type="button" aria-label="Upload Profile Picture" class="upload">
		<img class="btn pfp" src="/pfp/{data.user.pfp}" alt="Current Profile" />
	</button>

	<input type="file" id="file" name="pfp" accept="image/*" style="display: none;" tabindex="-1" />

	<button>Set Profile Picture</button>
</form>

<p>Your user ID is {data.user.id}.</p>

<form method="post" action="?/logout" use:enhance>
	<button>Sign Out</button>
	<button formaction="?/delete" class="destructive">Delete Account</button>
</form>

<style>
	.destructive {
		color: red;
	}

	.upload {
		display: contents;
	}

	.upload img {
		width: 3rem;
		height: 3rem;
		border-radius: 99999px;
		padding: 0.125rem;
	}
</style>
