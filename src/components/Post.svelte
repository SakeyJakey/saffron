<script lang="ts">
	import { redirect } from "@sveltejs/kit";

	let { post }: { post: ResolvedPost } = $props();

	let liked = $state(post.liked);
	let likes = $state(post.likes);

	import { notify } from "../stores/notifications";

	async function likePost() {
		const response = await fetch(`/api/like/${post.id}`, {
			method: liked ? "DELETE" : "POST",
			headers: {
				"Content-Type": "application/json"
			}
		});

		if (response.ok) {
			likes += likes ? -1 : 1;
			liked = !liked;
		}

		notify((await response.json()).message);
	}

	async function comment() {
		document.location.replace(`/post/${post.id}`)
	}
</script>

<div class="post">
	<div class="post-header">
		<img class="post-header-pfp" alt="Poster" src="/pfp/{post.poster.pfp}" />
		<div class="post-header-info">
			<a href="/profile/{post.poster.username}"><strong>{post.poster.username}</strong></a>
			<span>{post.location}</span>
		</div>
	</div>

	<img class="post-image" alt="Post" src="/uploads/{post.image}" />

	<div class="post-actions">
		<button onclick={likePost}>
			{#if liked}
				❤️
			{:else}
				💔
			{/if}

			{likes}
		</button>

		<button onclick={comment}> 🗨️ {post.comments}</button>
	</div>

	<div class="post-footer">
		<strong>{post.poster.username}</strong>
		{post.caption}
	</div>
</div>

<style>
	.post {
		border: 1px solid grey;
		border-radius: 5px;
		box-shadow: 0px 5px 5px rgba(0, 0, 0, 0.3);
		background: var(--bg);
	}

	.post-header {
		display: flex;
		flex-direction: row;

		padding: 0.5rem;

		align-items: center;
	}

	.post-header-pfp {
		width: 3rem;
		height: 3rem;
		object-fit: cover;
		border-radius: 99999px;
	}

	.post-header-info {
		display: flex;
		flex-direction: column;
	}

	.post-image {
		width: 100%;
	}

	.post-actions {
		padding: 0 0.5rem;
	}

	.post-footer {
		padding: 0.5rem;
	}

	a {
		color: var(--fg);
		text-decoration: none;
	}
</style>
