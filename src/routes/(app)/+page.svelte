<script lang="ts">
	import Feed from "../../components/Feed.svelte";

	let { data } = $props();
</script>

<Feed feed={data.feed} />
