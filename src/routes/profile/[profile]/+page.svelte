<script>
	import Main from "../components/Main.svelte";
	import Feed from "../components/Feed.svelte";

	let { data } = $props();
</script>

<style>
</style>

<Main>
	<Feed feed={data.feed} />
</Main>
