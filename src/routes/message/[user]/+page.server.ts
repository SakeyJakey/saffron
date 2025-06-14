import { redirect } from "@sveltejs/kit";
import type { RequestEvent } from "./$types";
import { db } from "$lib/server/db";
import * as table from "$lib/server/db/schema";
import { and, asc, eq, or } from "drizzle-orm";

export const load = async (event: RequestEvent) => {
	if (!event.locals.user) {
		return redirect(302, "/login");
	}

	const sender = event.locals.user;
	const recipient = (
		await db.select().from(table.users).where(eq(table.users.username, event.params.user))
	)[0];

	const messages = await db
		.select()
		.from(table.messages)
		.where(
			or(
				and(
					eq(table.messages.senderId, sender.id),
					eq(table.messages.receiverId, recipient.id)
				),
				and(
					eq(table.messages.senderId, recipient.id),
					eq(table.messages.receiverId, sender.id)
				)
			)
		)
		.orderBy(asc(table.messages.sentAt));

	const resolvedMessages = messages.map((m: table.Message) => {
		return {
			id: m.id,
			sent: m.senderId == sender.id,
			content: m.content
		};
	});

	return { messages: resolvedMessages, recipient: recipient };
};
