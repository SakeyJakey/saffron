<script>
	import Centre from "../../../../components/Centre.svelte";
	import Comments from "../../../../components/Comments.svelte";
	import Post from "../../../../components/Post.svelte";

	let { data } = $props();
</script>

{#if data.error}
	<Centre>
		<i class="fa fa-face-rolling-eyes"></i>
		Post was deleted or was not found.
	</Centre>
{:else}
	<Post conversations={data.conversations} post={data.post} user={data.user} />
	<Comments user={data.user} comments={data.comments} post={data.post} />
{/if}

<style>
	i {
		font-size: 5rem;
		margin-bottom: 1rem;
	}
</style>
