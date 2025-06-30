<script lang="ts">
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
	import PayButton from "../../../components/PayButton.svelte"
	import { notify } from "../../../stores/notifications";
	import Centre from "../../../components/Centre.svelte";

	let walletAddress = "";
	let pubkey: PublicKey;
	let connectionState = writable(0); /* 0 - connecting to wallet, 1 - confirming ownership, 2 - ready to pay */
	let provider: any;

	const connection = new Connection(clusterApiUrl("devnet"), "confirmed");

	async function addAddressToAccount(address: string) {
		const response = await fetch(`/api/solana/${address}`, {
			method: "POST",
			headers: {
				"Content-Type": "application/json"
			}
		});

		if (response.ok) {
			notify("Linked address to account");
		} else {
			notify("Failed to link address to account");
		}
	}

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
			walletAddress = resp.publicKey.toString();
			$connectionState = 1;
		} catch (e) {
			notify("Failed to connect to Phantom Wallet")
		}
	}

	async function linkAccount() {
		if (!browser) return;

		try {
			const message = `After signing this message, your account will be linked to this wallet.
Any payments you receive will be sent to this address.`;

			const encoder = new TextEncoder();
			const encodedMessage = encoder.encode(message);
			await provider.signMessage(encodedMessage, "utf8");

			$connectionState = 2;
			notify("Sucessfully signed message");

			addAddressToAccount(walletAddress)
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

<Centre>
{#if $connectionState == 2}
	<PayButton onclick={pay}>Pay</PayButton>
{:else if $connectionState == 1}
	<p>Click the button below to ownership of your wallet and link it to your account.</p>
	<PayButton onclick={linkAccount}>Link Phantom Wallet</PayButton>
{:else if $connectionState == 0}
	<h1 class="big">Pay with Saffron</h1>
	<p>Enjoy lightning-fast speeds with no extra fees.</p>

	<p>If Phantom Wallet does not pop up, click</p>
	<PayButton onclick={connectToWallet}>here</PayButton>
{/if}
</Centre>

<style>

</style>
