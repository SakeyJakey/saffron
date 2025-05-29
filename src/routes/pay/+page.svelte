<script lang="ts" defer>
	import { writable } from "svelte/store";
	import { browser } from '$app/environment';
	import Main from "../../components/Main.svelte";
	import { clusterApiUrl, Connection, PublicKey, SystemProgram, TransactionMessage, VersionedTransaction } from "@solana/web3.js";

	let walletAddress = writable("Loading...")
	let pubkey: PublicKey;
	let connected = writable(false);
	let provider: any;

	const connection = new Connection(clusterApiUrl("devnet"), "confirmed");

	async function connectToWallet() {
		if (!browser) return;

		if ('phantom' in (window as any)) {
			provider = (window as any).phantom?.solana;
			if (!provider?.isPhantom) {
				return
			}
		}

		try {
			const resp = await provider.connect();
			pubkey = resp.publicKey;
			walletAddress.set(resp.publicKey.toString());
			connected.set(true)
		} catch (e) { }

	}

	async function getRecentBlockhash() {
		const { blockhash } = await connection.getLatestBlockhash();
		return blockhash;
	}

	async function pay() {
		const instructions = [
			SystemProgram.transfer({
				fromPubkey: pubkey,
				toPubkey: pubkey,
				lamports: 10,
			}),
		];

		const messageV0 = new TransactionMessage({
			payerKey: pubkey,
			recentBlockhash: await getRecentBlockhash(),
			instructions,
		}).compileToV0Message();
		
		const transactionV0 = new VersionedTransaction(messageV0);

		const { signature } = await provider.signAndSendTransaction(transactionV0)
		await connection.getSignatureStatus(signature);
	}

	connectToWallet();
</script>

<Main>


{#if $connected}
	<button on:click={pay}>Pay</button>
{:else}
	<p>Connecting to wallet...</p>
{/if}
</Main>
