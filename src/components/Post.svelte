<script lang="ts">
	import type { User } from "$lib/server/db/schema";

	let {
		post,
		conversations,
		user
	}: { post: ResolvedPost; conversations: User[]; user: User | null } = $props();

	let liked = $state(post.liked);
	let likes = $state(post.likes);
	let deleted = $state(false);

	import { notify } from "../stores/notifications";
	import Centre from "./Centre.svelte";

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

	function copy() {
		navigator.clipboard.writeText(`https://localhost:4173/post/${post.id}`);
		notify("Copied to clipboard");
	}

	function closeMenu() {
		document.getElementById(`${post.id}-menu-button`)?.click();
	}

	async function deletePost() {
		const response = await fetch(`/api/post/${post.id}`, {
			method: "DELETE",
			headers: {
				"Content-Type": "application/json"
			}
		});

		if (response.ok) {
			deleted = true;
		}

		closeMenu();

		notify((await response.json()).message);
	}

	let sharing = $state(false);

	async function share(close: boolean) {
		if (!user) {
			notify("You must be logged in to do that!");
			return;
		}

		sharing = !sharing;

		if (close) closeMenu();
	}

	async function sharePost(recipient: User) {
		if (!user) {
			notify("You must be logged in to do that!");
			return;
		}

		const response = await fetch(`/api/message/${recipient.id}`, {
			method: "POST",
			headers: {
				"Content-Type": "application/json"
			},
			body: JSON.stringify({
				content: post.id,
				msgType: "post"
			})
		});

		notify((await response.json()).message);
	}

	async function comment() {
		document.location.href = `/post/${post.id}`;
	}
</script>

<div class={deleted ? "post deleted" : "post"} id={post.id}>
	<div class="post-header">
		<img class="pfp post-header-pfp" alt="Poster" src="/pfp/{post.poster.pfp}" />
		<div class="post-header-info">
			<a href="/profile/{post.poster.username}"><strong>{post.poster.username}</strong></a>
			<span>{post.location}</span>
		</div>

		<details class="post-menu">
			<summary id="{post.id}-menu-button" class="post-menu-dots">
				<i class="fa fa-ellipsis-vertical"></i>
			</summary>
			<div class="post-menu-actions card">
				<button onclick={copy}><span><i class="fa fa-link"></i>Copy Link</span></button>

				{#if user != null}
					<button onclick={() => share(true)}><span><i class="fa fa-share"></i>Share</span></button>
					{#if post.ownsPost}
						<button onclick={deletePost}><span><i class="fa fa-trash"></i>Delete</span></button>
					{/if}
				{/if}
			</div>
		</details>
	</div>

	<div class="post-image-container">
		<img class={sharing ? "post-image dim" : "post-image"} alt="Post" src="/uploads/{post.image}" />

		{#if sharing}
			<Centre>
				<div class="share">
					<h1>Share to:</h1>
					<div class="share-list">
						{#each conversations as c}
							<button onclick={() => sharePost(c)}>
								<img class="pfp" src="/pfp/{c.pfp}" alt="Profile" />
								{c.username}
							</button>
						{/each}
					</div>
				</div>

				<button onclick={() => share(false)} class="close-share-menu" aria-label="Close share menu"
					><i class="fa fa-xmark"></i></button
				>
			</Centre>
		{/if}
	</div>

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
		border-radius: 99999px;
	}

	.post-header-info {
		display: flex;
		flex-direction: column;
		padding-left: 0.25rem;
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
		z-index: 1;
	}

	.post-menu-dots {
		padding: 0.5rem;
	}

	.post-menu-actions {
		position: absolute;
		right: 0;

		display: flex;
		flex-direction: column;
		gap: 0.25rem;

		& button span {
			display: flex;
			flex-direction: row;

			& i {
				min-width: 1.5rem;
			}
		}
	}

	.deleted {
		animation: delete 1s cubic-bezier(0.25, -0.25, 1, 0.25);
		animation-fill-mode: forwards;
	}

	@keyframes delete {
		to {
			transform: scale(0);
			opacity: 0;
			height: 0;
		}
	}

	.share-list {
		display: flex;
		flex-direction: column;
		align-items: stretch;
		gap: 0.25rem;
		overflow-y: scroll;

		& button {
			display: flex;
			flex-direction: row;
			align-items: center;

			& img {
				width: 2rem;
				height: 2rem;
				border-radius: 99999px;
			}
		}
	}

	.post-image-container {
		position: relative;
	}

	.share {
		position: absolute;

		top: 0;
		left: 0;
		height: 100%;
		width: 100%;

		padding: 5rem;

		color: var(--bg);
	}

	.close-share-menu {
		position: absolute;
		right: 1rem;
		top: 1rem;
	}

	.dim {
		filter: brightness(0.3);
	}
</style>
