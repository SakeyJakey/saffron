<script>
	import Main from "../components/Main.svelte";
	import Feed from "../components/Feed.svelte";

	let { data } = $props();
</script>

<style>
	.notif-list {
		position: fixed;
		z-index: 2;

		display: flex;
		flex-direction: column;
		gap: 0.25rem;

		bottom: 1rem;
		right: 1rem;
	}

	.notif {
		position: relative;
		font-size: 1.5rem;
		padding: 0.5rem 2rem;
		border: 1px solid grey;
		background: white;
		border-radius: 99999px;
	}

	.notif::after {
		content: '';
		position: absolute;
		bottom: 0.125rem;
		left: 0;

		width: 100%;
		height: 3px;

		background: black;

		animation: notif-progress 5s linear;
	}

	@keyframes notif-progress {
		0% {
			width: 100%;
		}
		
		100% {
			width: 100%;
		}
		
	}

</style>

<Main>
	<Feed feed={data.feed} />
</Main>

<div class="notif-list">
	<!-- <div class="notif">20 new followers</div> -->
</div>
