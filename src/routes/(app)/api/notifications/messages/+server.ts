import type { Message } from '$lib/server/db/schema';
import { produce, type Unsafe } from 'sveltekit-sse'
import type { RequestEvent } from './$types';
import { db } from '$lib/server/db';
import * as table from "$lib/server/db/schema"
import { eq } from 'drizzle-orm';

type Emit = (eventName: string, data: string) => Unsafe<void, Error>
const connectionMap: Map<string, Emit[]> = new Map()

export function POST(event: RequestEvent) {
	if (!event.locals.user)
		return;

	const user = event.locals.user;

	return produce(async ({ emit }) => {
		const currentConnections = connectionMap.get(user.id) || [];
		currentConnections.push(emit);
		connectionMap.set(user.id, currentConnections)
	})
}

export async function _broadcastMessage(newMessage: Message) {
	const { sender } = (await db.select({ sender: table.users.username }).from(table.users).where(eq(table.users.id, newMessage.senderId)))[0];

	connectionMap.forEach((val, uid) => {
		if (uid != newMessage.receiverId)
			return;

		val.forEach((emit) => {
			emit("message", JSON.stringify(newMessage))
		})

		// val.forEach((emit) => {
		// 	switch (newMessage.messageType) {
		// 	case "message":
		// 		emit("message", `New message from ${sender}: "${newMessage.content}"`)
		// 		break;
		// 	case "post":
		// 		emit("message", `${sender} sent you a post`)
		// 		break;
		// 	case "payment":
		// 		emit("message", `${sender} sent you a payment`)
		// 		break;
		// 	}
		// })
	});
}
