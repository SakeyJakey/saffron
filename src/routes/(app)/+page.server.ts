import { db } from "$lib/server/db";
import { desc } from "drizzle-orm";
import * as table from "$lib/server/db/schema";
import type { RequestEvent } from "./$types";
import { resolvePosts } from "../../global";

export const load = async (event: RequestEvent) => {
	const user = event.locals.user;
	const feed = await resolvePosts(
		await db.select().from(table.posts).orderBy(desc(table.posts.createdAt)),
		user?.id
	);

	return {
		feed: feed
	};
};
