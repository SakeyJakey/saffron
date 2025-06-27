import { json, error } from "@sveltejs/kit";
import { db } from "$lib/server/db";
import * as table from "$lib/server/db/schema";
import type { RequestEvent } from "./$types";
import { and, eq } from "drizzle-orm";

export const DELETE = async (event: RequestEvent) => {
	if (!event.locals.user) {
		return json({ message: "You must be logged in to do that!" }, { status: 401 });
	}

	const userId = event.locals.user.id;
	const postId = event.params.id;

	const post = (await db.select().from(table.posts).where(eq(table.posts.id, postId)))[0];

	if (userId != post.poster) {
		return json({ message: "You must own a post to delete it!" }, { status: 403 });
	}

	try {
		await db
			.delete(table.posts)
			.where(eq(table.posts.id, postId))
		;

		return json({ message: "Deleted post." }, { status: 200 });
	} catch (err) {
		console.error(err);
		return json({ message: "Failed to delete post." }, { status: 200 });
	}
};
