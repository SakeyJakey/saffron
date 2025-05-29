<script lang="ts">
	import type { ResolvedPost } from "../routes/+page.server";
	export let post: ResolvedPost;

	async function likePost() {
		const response = await fetch(`/api/like/${post.id}`, {
			method: "POST",
			headers: {
				"Content-Type": "application/json"
			}
		});

		if (response.ok) {
			console.log("Post liked successfully");
		} else {
			console.error("Failed to like post");
		}
	}
</script>

<div class="post">
	<div class="post-header">
		<img class="post-header-pfp" src="/pfp/{post.poster.pfp}" />
		<div class="post-header-info">
			<strong>{post.poster.username}</strong>
			<span>{post.location}</span>
		</div>
	</div>

	<img class="post-image" src="/uploads/{post.image}" />

	<div class="post-actions">
		<button on:click={likePost}>Like</button><span>{post.likes}</span>
	</div>

	<div class="post-footer">
		<strong>{post.poster.username}</strong> {post.caption}
	</div>

</div>

<style>
	.post {
		border: 1px solid grey;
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

	.post-footer {
		padding: 0.5rem;
	}
</style>
