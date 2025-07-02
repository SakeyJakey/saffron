import { db } from "$lib/server/db";
import { and, count, desc, eq } from "drizzle-orm";
import * as table from "$lib/server/db/schema";
import { error } from "console";
import type { RequestEvent } from "./$types";
import { resolvePosts } from "../../../../global";
import type { User } from "$lib/server/db/schema"

export const load = async (event: RequestEvent) => {
	const profileName = event.params.profile;
	const user = event.locals.user;
	const profile = (
		await db.select().from(table.users).where(eq(table.users.username, profileName))
	)[0];

	try {
		const posts = await db
			.select()
			.from(table.posts)
			.where(eq(table.posts.poster, profile.id))
			.orderBy(desc(table.posts.createdAt));

		const postCount = posts.length;

		const followers = (
			await db
				.select({ count: count() })
				.from(table.follows)
				.where(eq(table.follows.followedId, profile.id))
		)[0].count;
		const following = (
			await db
				.select({ count: count() })
				.from(table.follows)
				.where(eq(table.follows.followerId, profile.id))
		)[0].count;

		const isFollowing: boolean =
			user != null &&
			(
				await db
					.select()
					.from(table.follows)
					.where(
						and(eq(table.follows.followerId, user.id), eq(table.follows.followedId, profile.id))
					)
			).length != 0;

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
			user: profile,
			followers: followers,
			following: following,
			posts: postCount,
			isFollowing: isFollowing,
			ownsAccount: user != null && user.id == profile.id,
			conversations: conversations
		};
	} catch (err) {
		console.log(err);
		throw error(500, "Failed to load feed");
	}
};
