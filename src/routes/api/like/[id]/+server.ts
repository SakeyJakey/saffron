import { json, error } from "@sveltejs/kit";
import { db } from "$lib/server/db";
import * as table from "$lib/server/db/schema"
import type { RequestEvent } from "./$types";

export const POST = async (event: RequestEvent) => {
	if (!event.locals.user) {
		return error(401, "You must be logged in to do that!");
	}

	const userId = event.locals.user.id;
	const postId = (event.params as {id: string}).id;

	try {
		await db.insert(table.likes).values({
			likerId: userId,
			postId: postId,
		});
		return json({ message: "Post liked successfully" }, { status: 200 });
	} catch (err) {
		console.error(err);
		throw error(500, "Failed to like post");
	}
};
