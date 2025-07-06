<script lang="ts">
	import { enhance } from "$app/forms";
	import Centre from "../../../components/Centre.svelte";
	import { notify } from "../../../stores/notifications";
	import type { ActionData } from "./$types";

	let { form }: { form: ActionData } = $props();

	$effect(() => {
		if (form?.message) notify(form?.message);
	});

	function upload() {
		document.getElementById("file")?.click();
	}
</script>

<Centre>
	<h1 class="big">Create Post</h1>
	<form method="post" enctype="multipart/form-data" action="?/create" use:enhance>
		<div class="horizontal">
			<button onclick={upload} type="button" aria-label="Upload File" class="upload"
				><i class="fa fa-upload"></i></button
			>
			<input
				type="file"
				id="file"
				name="media"
				accept="image/*"
				style="display: none;"
				tabindex="-1"
			/> <br />
			<div class="vertical">
				<input type="text" name="caption" placeholder="Caption" /> <br />
				<div class="horizontal">
					<input type="text" name="location" placeholder="Location" /> <br />
					<button>Post</button>
				</div>
			</div>
		</div>
	</form>
</Centre>

<style>
	.upload {
		width: 3rem;
		height: 3rem;
	}

	.horizontal {
		display: flex;
		flex-direction: row;
		gap: 0.25rem;
		align-items: center;
		flex-wrap: 1;
	}

	.vertical {
		display: flex;
		flex-direction: column;
		gap: 0.25rem;
		flex-wrap: 1;
	}
</style>
