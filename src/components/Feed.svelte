<script lang="ts">
	import Post from "./Post.svelte";

	let { feed }: { feed: ResolvedPost[] } = $props();
</script>

<h1 class="big">Feed</h1>
<section class="feed">
	{#each feed as post}
		<Post {post} />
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
