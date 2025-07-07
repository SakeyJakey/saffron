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
	import PayButton from "../../../components/PayButton.svelte";
	import { notify } from "../../../stores/notifications";
	import Centre from "../../../components/Centre.svelte";

	import type { User } from "$lib/server/db/schema";

	const { data } = $props();

	let amount: string = $state("");

	const userList = data.userList || [];
	const isLinked = data.isLinked;

	let selected: User | null = $state(null);

	let walletAddress = "";
	let pubkey: PublicKey;
	let connectionState =
		writable(0); /* 0 - connecting to wallet, 1 - confirming ownership, 2 - ready to pay */
	let provider: any;

	const connection = new Connection(clusterApiUrl("devnet"), "confirmed");

	async function select(user: User) {
		selected = user;
	}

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
			$connectionState = isLinked ? 2 : 1;
		} catch (e) {
			notify("Failed to connect to Phantom Wallet");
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

			addAddressToAccount(walletAddress);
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
		if (amount == "" || isNaN(parseFloat(amount))) {
			notify("No amount entered");
			return;
		}

		if (!selected) {
			notify("Invalid recipient");
			return;
		}

		const recipient = selected.walletAddress;

		if (!recipient) {
			notify("Recipient does not have their address linked.");
			return;
		}

		const instructions = [
			SystemProgram.transfer({
				fromPubkey: pubkey,
				toPubkey: new PublicKey(recipient),
				lamports: parseFloat(amount) * 1000000000
			})
		];

		const messageV0 = new TransactionMessage({
			payerKey: pubkey,
			recentBlockhash: await getRecentBlockhash(),
			instructions
		}).compileToV0Message();

		const transactionV0 = new VersionedTransaction(messageV0);

		try {
			const { signature } = await provider.signAndSendTransaction(transactionV0);
			notify("Sending transaction...");

			await connection.getSignatureStatus(signature);
			notify("Transaction confirmed");

			window.open(`https://solscan.io/tx/${signature}?cluster=devnet`, "_blank");

			await fetch(`/api/message/${selected.id}`, {
				method: "POST",
				headers: {
					"Content-Type": "application/json"
				},
				body: JSON.stringify({
					msgType: "payment",
					content: signature
				})
			});
		} catch (error) {
			notify("Transaction failed: " + error);
		}
	}

	connectToWallet();
</script>

<Centre>
	{#if $connectionState == 2}
		<span>
			Send
			<input type="number" placeholder="1" id="amount" step="0.000000001" value={amount} />
			SOL to
			<a href="/profile/{selected?.username}" title={selected?.walletAddress}
				>{selected?.username}</a
			>
			<button onclick={() => pay()}>Confirm</button>
		</span>

		<div class="share-list">
			{#each userList as user}
				<button onclick={() => select(user)}>
					<img class="pfp" src="/pfp/{user.pfp}" alt="Profile" />
					<div>
						{user.username}
						{user.walletAddress}
					</div>
				</button>
			{/each}
		</div>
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
	.share-list {
		display: flex;
		flex-direction: column;
		align-items: stretch;
		gap: 0.25rem;
		overflow-y: scroll;

		& button {
			display: flex;
			flex-direction: row;
			align-items: center;

			& div {
				display: flex;
				flex-direction: column;
			}

			& img {
				width: 2rem;
				height: 2rem;
			}
		}
	}
</style>
