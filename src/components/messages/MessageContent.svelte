<script lang="ts">
	let { message, sent } = $props();
</script>

<div class={sent ? "card right" : "card left"}>
	{#if message.messageType == "message"}
		{message.content}
	{:else if message.messageType == "post"}
		<a href="/post/{message.content}"
			><strong
				>You {#if !sent}have been{/if} sent a post. Click to open post in new tab.</strong
			></a
		>
	{:else if message.messageType == "payment"}
		<a href="https://solscan.io/tx/{message.content}"
			><strong>You have been sent a payment. Click to view transaction on SolScan.</strong></a
		>
	{/if}
</div>

<style>
	.left {
		margin-right: auto;
		background: var(--ac1);
		color: var(--bg);
		z-index: 1;
	}

	.right {
		margin-left: auto;
		background: var(--ac2);
		color: var(--bg);
		z-index: 1;
	}

	a {
		color: var(--bg) !important;
		text-decoration: none;
	}
</style>
