import type { Message } from "$lib/server/db/schema";
import { produce, type Unsafe } from "sveltekit-sse";
import type { RequestEvent } from "./$types";
import { db } from "$lib/server/db";
import * as table from "$lib/server/db/schema";
import { eq } from "drizzle-orm";
import { _broadcastNotification } from "../+server";
import { clusterApiUrl, Connection, TransactionInstruction } from "@solana/web3.js";
import type { GetTransactionConfig } from "@solana/web3.js";

type Emit = (eventName: string, data: string) => Unsafe<void, Error>;
const connectionMap: Map<string, Emit[]> = new Map();

export function POST(event: RequestEvent) {
	if (!event.locals.user) return;

	const user = event.locals.user;

	return produce(async ({ emit }) => {
		const currentConnections = connectionMap.get(user.id) || [];
		currentConnections.push(emit);
		connectionMap.set(user.id, currentConnections);
	});
}

export async function _broadcastMessage(newMessage: Message) {
	const { sender } = (
		await db
			.select({ sender: table.users.username })
			.from(table.users)
			.where(eq(table.users.id, newMessage.senderId))
	)[0];

	connectionMap.forEach((val, uid) => {
		if (uid != newMessage.receiverId) return;

		val.forEach((emit) => {
			emit("message", JSON.stringify(newMessage));
		});

		switch (newMessage.messageType) {
			case "message":
				_broadcastNotification(
					`New message from ${sender}: "${newMessage.content}"`,
					newMessage.receiverId
				);
				break;
			case "post":
				_broadcastNotification(`${sender} sent you a post`, newMessage.receiverId);
				break;
			case "payment":
				_broadcastNotification(`${sender} sent you a payment`, newMessage.receiverId);
				break;
		}
	});
}
