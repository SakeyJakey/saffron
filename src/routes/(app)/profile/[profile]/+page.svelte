<script lang="ts">
	import Feed from "../../../../components/Feed.svelte";
	import Profile from "../../../../components/Profile.svelte";

	let { data } = $props();
</script>

<Profile
	user={data.user}
	following={data.following}
	followers={data.followers}
	posts={data.posts}
	isFollowing={data.isFollowing}
	ownsAccount={data.ownsAccount}
/>
<Feed conversations={data.conversations} feed={data.feed} user={data.user} />

<style>
</style>
