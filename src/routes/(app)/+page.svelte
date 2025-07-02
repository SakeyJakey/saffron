<script lang="ts">
	import Feed from "../../components/Feed.svelte";

	let { data } = $props();
</script>

<Feed conversations={data.conversations} feed={data.feed} user={data.user} />
