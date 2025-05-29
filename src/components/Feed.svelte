<script>
	import Post from "./Post.svelte"

	export let feed;
</script>

<style>
	.feed {
		display: flex;
		flex-direction: column;
		gap: 1rem;
	}
</style>

<h1>Feed</h1>
<section class="feed">

	{#each feed as post}
		<Post
			post={post}
		/>
	{/each}
</section>
