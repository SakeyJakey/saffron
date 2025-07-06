import { redirect } from "@sveltejs/kit";
import type { PageServerLoad } from "./$types";
import { db } from "$lib/server/db";
import * as table from "$lib/server/db/schema"
import { and, eq, exists, inArray, not, or } from "drizzle-orm";
import type { User } from "$lib/server/db/schema"

export const load: PageServerLoad = async (event) => {
	if (!event.locals.user) {
		return redirect(302, "/login?dest=/pay");
	}

	const user = event.locals.user;

	const isLinked = user.walletAddress != null;

	try {
	const userList = await db
		.select()
		.from(table.users)
		.where(
			and(
				exists(
					db
					.select()
					.from(table.follows)
					.where(
						and(
							eq(table.follows.followerId, user.id),
							eq(table.follows.followedId, table.users.id),
						),
					),
				),
				exists(
					db
					.select()
					.from(table.follows)
					.where(
						and(
							eq(table.follows.followedId, user.id),
							eq(table.follows.followerId, table.users.id),
						),
					),
				),
				not(eq(table.users.id, user.id))
			),
		)
	;

	return { userList, isLinked };
	}
	catch(error) {
	}

};
