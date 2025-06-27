<script>
	import Comments from "../../../../components/Comments.svelte";
	import Post from "../../../../components/Post.svelte";

	let { data } = $props();
</script>

<Post post={data.post} />
<Comments user={data.user} comments={data.comments} post={data.post} />
