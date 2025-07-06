import { produce, type Unsafe } from "sveltekit-sse";
import type { RequestEvent } from "./$types";
import { error } from "@sveltejs/kit";

type Emit = (eventName: string, data: string) => Unsafe<void, Error>;
const connectionMap: Map<string, Emit[]> = new Map();

export function POST(event: RequestEvent) {
	if (!event.locals.user) {
		return error(401);
	}

	const user = event.locals.user;

	return produce(async ({ emit }) => {
		const currentConnections = connectionMap.get(user.id) || [];
		currentConnections.push(emit);
		connectionMap.set(user.id, currentConnections);
	});
}

export async function _broadcastNotification(text: string, receiverId: string) {
	connectionMap.forEach((val, uid) => {
		if (uid != receiverId) return;

		val.forEach((emit) => {
			emit("notification", text);
		});
	});
}
