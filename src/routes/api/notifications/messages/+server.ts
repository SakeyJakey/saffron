import type { Message } from '$lib/server/db/schema';
import { produce, type Unsafe } from 'sveltekit-sse'
import type { RequestEvent } from '../../../$types';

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

export function _broadcastMessage(newMessage: Message) {
	connectionMap.forEach((val, uid) => {
		if (uid != newMessage.receiverId)
			return;

		val.forEach((emit) => {
			emit("message", JSON.stringify(newMessage))
		})
	});
}
