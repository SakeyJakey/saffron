import { json, error } from "@sveltejs/kit";
import { db } from "$lib/server/db";
import * as table from "$lib/server/db/schema";
import type { RequestEvent } from "./$types";
import { and, eq } from "drizzle-orm";

export const POST = async (event: RequestEvent) => {
	if (!event.locals.user) {
		return json({ message: "You must be logged in to do that!" }, { status: 401 });
	}

	const userId = event.locals.user.id;
	const postId = event.params.id;

	try {
		await db.insert(table.likes).values({
			likerId: userId,
			postId: postId
		});

		return json({ message: "Liked post." }, { status: 200 });
	} catch (err) {
		console.error(err);
		return json({ message: "Failed to like post." }, { status: 500 });
	}
};

export const DELETE = async (event: RequestEvent) => {
	if (!event.locals.user) {
		return json({ message: "You must be logged in to do that!" }, { status: 401 });
	}

	const userId = event.locals.user.id;
	const postId = event.params.id;

	try {
		await db
			.delete(table.likes)
			.where(and(eq(table.likes.likerId, userId), eq(table.likes.postId, postId)));

		return json({ message: "Unliked post." }, { status: 200 });
	} catch (err) {
		console.error(err);
		return json({ message: "Failed to unlike post." }, { status: 200 });
	}
};
