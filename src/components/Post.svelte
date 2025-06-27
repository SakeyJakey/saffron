<script lang="ts">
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
	
	async function deletePost() {
		const response = await fetch(`/api/post/${post.id}`, {
			method: "DELETE",
			headers: {
				"Content-Type": "application/json"
			}
		});

		if (response.ok) {
			document.getElementsByClassName("post").item(0)?.classList.add("deleted")
		}

		notify((await response.json()).message);
	}

	async function comment() {
		document.location.href = `/post/${post.id}`;
	}
</script>

<div class="post">
	<div class="post-header">
		<img class="post-header-pfp" alt="Poster" src="/pfp/{post.poster.pfp}" />
		<div class="post-header-info">
			<a href="/profile/{post.poster.username}"><strong>{post.poster.username}</strong></a>
			<span>{post.location}</span>
		</div>

		<details class="post-menu">
			<summary class="post-menu-dots">
				<i class="fa fa-ellipsis-vertical"></i>
			</summary>
			<div class="post-menu-actions card">
				<button onclick={share}>Share</button>
				<button onclick={deletePost}>Delete</button>
			</div>
		</details>

	</div>

	<img class="post-image" alt="Post" src="/uploads/{post.image}" />

	<div class="post-actions">
		<button onclick={likePost}>
			{#if liked}
				<i class="fa fa-heart liked"></i>
			{:else}
				<i class="fa fa-heart"></i>
			{/if}

			{likes}
		</button>

		<button onclick={comment}> 
			<i class="fa fa-comment"></i>
			{post.comments}
		</button>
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

	.liked {
		color: red;
	}

	/* hide summary marker */

	details > summary:first-of-type {
		list-style-type: none;
	}

	details summary::-webkit-details-marker {
		display: none;
	}

	.post-menu {
		margin-left: auto;
		position: relative;
	}

	.post-menu-dots {
		padding: 0.5rem;
	}

	.post-menu-actions {
		position: absolute;
		right: 0;
	}

	.deleted {
		animation: delete 1s cubic-bezier(0.175, 0.885, 0.32, 1.275);
	}

	@keyframes delete {
		to {
			transform: scale(0);
		}
	}
</style>
