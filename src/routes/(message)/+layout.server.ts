import type { User } from "$lib/server/db/schema";
import { redirect } from "@sveltejs/kit";
import type { RequestEvent } from "./$types";
import { db } from "$lib/server/db";
import * as table from "$lib/server/db/schema"

export const load = async (event: RequestEvent) => {
	let user = event.locals?.user;

	if (!user) {
		return redirect(301, "/login?dest=" + event.url.pathname);
	}

	const conversations: User[] = await db
		.select()
		.from(table.users)
	;

	return {
		user,
		conversations
	};
};
