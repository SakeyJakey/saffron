<script lang="ts">
	import type { User } from "$lib/server/db/schema";
	import { notify } from "../stores/notifications";

	let {
		post: post,
		comments: commentsProp,
		user: user
	}: {
		post: ResolvedPost;
		comments:
			| {
					commenter: string;
					content: string;
			  }[]
			| null;
		user: User | null;
	} = $props();

	let comments = $state(commentsProp || []);

	let commentInput = $state("");

	async function comment() {
		const response = await fetch(`/api/comment/${post.id}`, {
			method: "POST",
			headers: {
				"Content-Type": "application/json"
			},
			body: JSON.stringify({
				content: commentInput
			})
		});

		if (response.ok) {
			comments.push({
				commenter: user.username,
				content: commentInput
			});

			commentInput = "";
		}

		notify((await response.json()).message);
	}
</script>

<h1 class="big">Comments</h1>

<div class="comments">
	{#each comments as comment}
		<span>
			<strong>{comment.commenter}</strong>
			{comment.content}
		</span>
	{/each}
</div>

{#if user != null}
	<div class="card commentbox">
		<input type="text" name="message" bind:value={commentInput} placeholder="Add a comment." />
		<button onclick={comment}>Add</button>
	</div>
{/if}

<style>
	.comments {
		display: flex;
		flex-direction: column;

		padding: 0.5rem;
	}

	.comments:empty::before {
		content: "There's nothing here yet";
	}
</style>
