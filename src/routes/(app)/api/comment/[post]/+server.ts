import { json } from "@sveltejs/kit";
import type { RequestEvent } from "./$types";
import { db } from "$lib/server/db";
import * as table from "$lib/server/db/schema";
import { generateID } from "../../../../../global";

export const POST = async (event: RequestEvent) => {
	if (!event.locals.user) {
		return json({ message: "You must be logged in to do that!" }, { status: 401 });
	}

	const commenter = event.locals.user;

	try {
		const body = await event.request.json();

		if (!body) {
			return json({ message: "Invalid request" }, { status: 400 });
		}

		const id = generateID();

		await db.insert(table.comments).values({
			id: id,
			commenterId: commenter.id,
			postId: event.params.post,
			content: body.content
		});

		return json({ message: "Comment added.", id: id }, { status: 200 });
	} catch (err) {
		console.error(err);
		return json({ message: "Failed to add comment." }, { status: 500 });
	}
};
