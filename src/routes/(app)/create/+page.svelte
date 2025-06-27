<script lang="ts">
	import { enhance } from "$app/forms";
	import { notify } from "../../../stores/notifications";
	import type { ActionData } from "./$types";

	let { form }: { form: ActionData } = $props();

	$effect(() => {
		if (form?.message)
			notify(form?.message)
	})

	function upload() {
		document.getElementById("file")?.click()
	}
</script>

<h1 class="big">Create Post</h1>
<form method="post" enctype="multipart/form-data" action="?/create" use:enhance>
	<button onclick={upload} type="button" aria-label="Upload File" class="upload"><i class="fa fa-upload"></i></button>
	<input type="file" id="file" name="media" accept="image/*" style="display: none;" tabindex="-1"/> <br />

	<input type="text" name="caption" placeholder="Caption" /> <br />

	<input type="text" name="location" placeholder="Location" /> <br />

	<button>Post</button>
</form>

<style>
	.upload {
		width: 2.5rem;
		height: 2.5rem;
	}
</style>
