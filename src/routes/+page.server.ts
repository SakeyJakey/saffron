import { db } from "$lib/server/db";
import { count, desc, eq } from "drizzle-orm";
import * as table from '$lib/server/db/schema';
import { error } from "console";
import type { PgInteger } from "drizzle-orm/pg-core";

export type ResolvedPost = {
	id: string,
	image: string,
	caption: string,
	location: string,
	poster: table.User,
	likes: number
};

export const actions = {
};

export const load = async () => {
	try {
		const posts = await db.select().from(table.posts).orderBy(desc(table.posts.createdAt));
		console.log("posts: ", posts)
		
		const feed = await Promise.all(posts.map(async (post: table.Post): Promise<ResolvedPost> => {
			const users = await db.select().from(table.users).where(eq(table.users.id, post.poster))
			const likes = await db.select({count: count()}).from(table.likes).where(eq(table.likes.postId, post.id))

			return {
				id: post.id,
				image: post.image,
				caption: post.caption,
				location: post.location,
				poster: users[0],
				likes: likes[0].count
			}
		}))

		console.log("feed: ", feed)

		return {
			feed: feed
		};

	} catch (err) {
		console.log(err);
		throw error(500, "Failed to load feed");
	}
}
