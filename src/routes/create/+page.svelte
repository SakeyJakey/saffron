<script lang="ts">
	import { enhance } from "$app/forms";
	import type { ActionData } from "./$types";

	let { form }: { form: ActionData } = $props();
</script>

<h1 class="big">Create Post</h1>
<form method="post" enctype="multipart/form-data" action="?/create" use:enhance>
	<input type="file" name="media" placeholder="Upload" /> <br />

	<input type="text" name="caption" placeholder="Caption" /> <br />

	<input type="text" name="location" placeholder="Location" /> <br />

	<button>Post</button>
</form>
<p style="color: red">{form?.message ?? ""}</p>
