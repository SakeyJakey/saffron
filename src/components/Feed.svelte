<script lang="ts">
	import type { User } from "$lib/server/db/schema";
	import Post from "./Post.svelte";

	let { feed, conversations, user }: { feed: ResolvedPost[]; conversations: User[], user: User | null } = $props();
</script>

<h1 class="big">Feed</h1>
<section class="feed">
	{#each feed as post}
		<Post conversations={conversations} post={post} user={user}/>
	{/each}
</section>

<style>
	h1 {
		margin-top: 1rem;
	}

	.feed {
		display: flex;
		flex-direction: column;
		gap: 1rem;
	}
</style>
