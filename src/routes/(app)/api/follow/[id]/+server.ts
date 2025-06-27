import { json } from "@sveltejs/kit";
import { db } from "$lib/server/db";
import * as table from "$lib/server/db/schema";
import type { RequestEvent } from "./$types";
import { eq, and } from "drizzle-orm";

export const POST = async (event: RequestEvent) => {
	if (!event.locals.user) {
		return json({ message: "You must be logged in to do that!" }, { status: 401 });
	}

	const follower = event.locals.user;
	const following = (
		await db.select().from(table.users).where(eq(table.users.id, event.params.id))
	)[0];

	try {
		await db.insert(table.follows).values({
			followerId: follower.id,
			followedId: following.id
		});

		return json({ message: `Followed ${following.username}.` }, { status: 200 });
	} catch (err) {
		console.error(err);
		return json({ message: `Could not follow ${following.username}.` }, { status: 500 });
	}
};

export const DELETE = async (event: RequestEvent) => {
	if (!event.locals.user) {
		return json({ message: "You must be logged in to do that!" }, { status: 401 });
	}

	const follower = event.locals.user;
	const following = (
		await db.select().from(table.users).where(eq(table.users.id, event.params.id))
	)[0];

	try {
		await db
			.delete(table.follows)
			.where(
				and(eq(table.follows.followerId, follower.id), eq(table.follows.followedId, following.id))
			);

		return json({ message: `Unfollowed ${following.username}.` }, { status: 200 });
	} catch (err) {
		console.error(err);
		return json({ message: `Could not unfollow ${following.username}.` }, { status: 500 });
	}
};
