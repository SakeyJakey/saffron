import { db } from "$lib/server/db";
import { and, count, desc, eq } from "drizzle-orm";
import * as table from "$lib/server/db/schema";
import { error } from "console";
import type { RequestEvent } from "./$types";
import { resolvePosts } from "../../../../global";
import type { User } from "$lib/server/db/schema";

export const load = async (event: RequestEvent) => {
	const postID = event.params.id;
	const user = event.locals.user;

	try {
		const posts = await db.select().from(table.posts).where(eq(table.posts.id, postID));
		const resolvedPost = (await resolvePosts(posts, user?.id))[0];

		const comments = await db
			.select()
			.from(table.comments)
			.where(eq(table.comments.postId, resolvedPost.id));

		const resolvedComments = await Promise.all(
			comments.map(async (c) => {
				const commenter = await db
					.select()
					.from(table.users)
					.where(eq(table.users.id, c.commenterId));

				return {
					commenter: commenter[0].username,
					content: c.content
				};
			})
		);

		const conversations: User[] = await db.select().from(table.users);
		return {
			post: resolvedPost,
			comments: resolvedComments,
			user: user,
			conversations: conversations,
			error: false
		};
	} catch (err) {
		return {
			error: true
		};
	}
};
