import type { User, Post } from "$lib/server/db/schema";
import { encodeBase32LowerCase } from "@oslojs/encoding";
import * as table from "$lib/server/db/schema";
import { db } from "$lib/server/db";
import { and, count, eq } from "drizzle-orm";

export function generateID() {
	const bytes = crypto.getRandomValues(new Uint8Array(15));
	const id = encodeBase32LowerCase(bytes);
	return id;
}

export async function resolvePosts(
	posts: Post[],
	userID: string | null | undefined
): Promise<ResolvedPost[]> {
	return await Promise.all(
		posts.map(async (post: table.Post): Promise<ResolvedPost> => {
			const users = await db.select().from(table.users).where(eq(table.users.id, post.poster));
			const likes = await db
				.select({ count: count() })
				.from(table.likes)
				.where(eq(table.likes.postId, post.id));

			const comments = await db
				.select({ count: count() })
				.from(table.comments)
				.where(eq(table.comments.postId, post.id));

			const liked =
				userID != null &&
				(
					await db
						.select()
						.from(table.likes)
						.where(and(eq(table.likes.postId, post.id), eq(table.likes.likerId, userID)))
				).length > 0;

			const ownsPost = userID != null && post.poster == userID;

			return {
				id: post.id,
				image: post.image,
				caption: post.caption,
				location: post.location,
				poster: users[0],
				likes: likes[0].count,
				liked: liked,
				ownsPost: ownsPost,
				comments: comments[0].count
			};
		})
	);
}
