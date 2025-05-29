<script>
	import Sidebar from "./Sidebar.svelte";

</script>

<style lang="scss">
	main {
		width: 40%;
		margin: 0 auto;
		overflow-y: auto;
		height: 100%;
	}

	.main-container {
		display: flex;
		flex-direction: row;
		height: 100%;
	}
</style>

<div class="main-container">
	<Sidebar />

	<main>
		<slot />
	</main>
</div>
