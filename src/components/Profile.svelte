<script lang="ts">
	import type { User } from "$lib/server/db/schema";
	import { notify } from "../stores/notifications";

	let {
		user,
		followers,
		following,
		posts,
		isFollowing,
		ownsAccount
	}: {
		user: User;
		followers: number;
		following: number;
		posts: number;
		isFollowing: boolean;
		ownsAccount: boolean;
	} = $props();

	let followersStore = $state(followers);
	let isFollowingStore = $state(isFollowing);

	let newBio = $state(user.bio);

	async function updateBio() {
		const response = await fetch(`/api/bio`, {
			method: "POST",
			body: JSON.stringify({
				bio: newBio
			})
		});

		if (!response.ok) {
			newBio = user.bio;
		}

		notify((await response.json()).message);
	}

	async function follow() {
		const followType = !isFollowingStore;
		const response = await fetch(`/api/follow/${user.id}`, {
			method: followType ? "POST" : "DELETE"
		});

		if (response.ok) {
			isFollowingStore = followType;
			followersStore += followType ? 1 : -1;
		}

		notify((await response.json()).message);
	}
</script>

<div class="card profile">
	<img class="pfp" alt="Profile" src="/pfp/{user.pfp}" />
	<div class="profile-info">
		<h2>@<strong>{user.username}</strong></h2>
		<div>
			<span><strong>{followersStore}</strong> followers</span>
			<span><strong>{following}</strong> following</span>
			<span><strong>{posts}</strong> posts</span>
		</div>

		{#if ownsAccount}
			<input type="text" bind:value={newBio} />
			<button onclick={updateBio}>Update Bio</button>
		{:else}
			<p>
				{user.bio}
			</p>
		{/if}

		<div>
			<button onclick={follow}>
				{#if isFollowingStore}
					Unfollow
				{:else}
					Follow
				{/if}
			</button>
			<button>Message</button>
		</div>
	</div>
</div>

<style>
	.profile {
		display: flex;
		flex-direction: row;
		gap: 1rem;
		align-items: center;

		& img {
			width: 6rem;
			height: 6rem;
		}
	}
</style>
