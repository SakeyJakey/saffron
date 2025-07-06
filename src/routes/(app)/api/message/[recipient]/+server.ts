import { json } from "@sveltejs/kit";
import type { RequestEvent } from "./$types";
import { db } from "$lib/server/db";
import * as table from "$lib/server/db/schema";
import { eq } from "drizzle-orm";
import { generateID } from "../../../../../global";
import { _broadcastMessage } from "../../notifications/messages/+server";

export const POST = async (event: RequestEvent) => {
	if (!event.locals.user) {
		return json({ message: "You must be logged in to do that!" }, { status: 401 });
	}

	const sender = event.locals.user;
	const receiver = (
		await db.select().from(table.users).where(eq(table.users.id, event.params.recipient))
	)[0];

	try {
		const body = await event.request.json();

		if (!body) {
			return json({ message: "Invalid request" }, { status: 400 });
		}

		if (body.content == "") {
			return json({ message: "Invalid request" }, { status: 400 });
		}

		let msgType: "message" | "post" | "payment" = "message";

		if (table.messageType.enumValues.includes(body.msgType)) {
			msgType = body.msgType;
		}

		const id = generateID();

		const message = (
			await db
				.insert(table.messages)
				.values({
					id: id,
					senderId: sender.id,
					receiverId: receiver.id,
					content: body.content,
					messageType: msgType
				})
				.returning()
		)[0];

		_broadcastMessage(message);

		return json({ newMessage: message, message: "Sent message.", id: id }, { status: 200 });
	} catch (err) {
		console.error(err);
		return json({ message: "Failed to send message." }, { status: 500 });
	}
};
