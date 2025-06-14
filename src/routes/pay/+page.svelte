<script lang="ts" defer>
	import { writable } from "svelte/store";
	import { browser } from "$app/environment";
	import {
		clusterApiUrl,
		Connection,
		PublicKey,
		SystemProgram,
		TransactionMessage,
		VersionedTransaction
	} from "@solana/web3.js";
	import Loader from "../../components/Loader.svelte";
	import Centre from "../../components/Centre.svelte";
	import { notify } from "../../stores/notifications";

	let walletAddress = writable("Loading...");
	let pubkey: PublicKey;
	let connectionState = writable(0); /* 0 - waiting, 1 - connecting, 2 - connected */
	let provider: any;

	const connection = new Connection(clusterApiUrl("devnet"), "confirmed");

	async function connectToWallet() {
		if (!browser) return;

		if ("phantom" in (window as any)) {
			provider = (window as any).phantom?.solana;
			if (!provider?.isPhantom) {
				return;
			}
		}

		try {
			const resp = await provider.connect();
			pubkey = resp.publicKey;
			walletAddress.set(resp.publicKey.toString());
			$connectionState = 2;
		} catch (e) {}
	}

	async function linkAccount() {
		if (!browser) return;

		$connectionState = 1;

		try {
			const message = `After signing this message, your account will be linked to this wallet.
Any payments you receive will be sent to this address.`;
			await provider.signMessage(message, "utf8");

			$connectionState = 2;
			notify("Sucessfully linked wallet");
		} catch {
			$connectionState = 0;
			notify("Failed to verify wallet");
			notify("Message not signed");
		}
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
				lamports: 10
			})
		];

		const messageV0 = new TransactionMessage({
			payerKey: pubkey,
			recentBlockhash: await getRecentBlockhash(),
			instructions
		}).compileToV0Message();

		const transactionV0 = new VersionedTransaction(messageV0);

		const { signature } = await provider.signAndSendTransaction(transactionV0);
		await connection.getSignatureStatus(signature);
	}

	connectToWallet();
</script>

{#if $connectionState == 2}
	<button onclick={pay}>Pay</button>
{:else if $connectionState == 1}
	<Centre>
		<Loader colour="#000" />
		<p>Connecting to wallet...</p>
	</Centre>
{:else if $connectionState == 0}
	<hgroup>
		<h1 class="big">Pay with Saffron</h1>
		<p>Enjoy lightning-fast speeds with no extra fees.</p>
	</hgroup>

	<button onclick={linkAccount}>Link Phantom Wallet</button>
{/if}

<style>
	button {
		padding: 1rem;
		background-image: linear-gradient(to right, var(--ac1), var(--ac2));
		background-repeat: no-repeat;
		color: var(--bg);
		border: 1px solid transparent;
		border-radius: 99999px;
		transition: background-image 0.3s ease-out;
		font-weight: 900;
		font-size: 1.5rem;
	}

	button:hover {
		background-image: linear-gradient(to left, var(--ac1), var(--ac2));
	}
</style>
