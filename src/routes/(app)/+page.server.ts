import { db } from "$lib/server/db";
import { desc } from "drizzle-orm";
import * as table from "$lib/server/db/schema";
import type { RequestEvent } from "./$types";
import { resolvePosts } from "../../global";
import type { User } from "$lib/server/db/schema"

export const load = async (event: RequestEvent) => {
	const user = event.locals.user;
	const feed = await resolvePosts(
		await db.select().from(table.posts).orderBy(desc(table.posts.createdAt)),
		user?.id
	);

	const conversations: User[] = await db
		.select()
		.from(table.users)
	;

	return {
		feed: feed,
		conversations: conversations,
		user: user
	};
};
