<script lang="ts">
	import { enhance } from '$app/forms';
	import type { ActionData } from './$types';

	let { form }: { form: ActionData } = $props();
</script>

<h1>Create Post</h1>
<form method="post" enctype="multipart/form-data" action="?/create" use:enhance>
	<label>
		Image
		<input type="file" name="media" />
	</label>

	<label>
		Caption
		<input type="text" name="caption" />
	</label>

	<label>
		Location
		<input type="text" name="location" />
	</label>

	<button>Post</button>
</form>
<p style="color: red">{form?.message ?? ''}</p>
