import { json } from "@sveltejs/kit";
import { db } from "$lib/server/db";
import * as table from "$lib/server/db/schema";
import type { RequestEvent } from "./$types";

export const POST = async (event: RequestEvent) => {
	if (!event.locals.user) {
		return json({ message: "You must be logged in to do that!" }, { status: 401 });
	}

	const user = event.locals.user;
	const body = await event.request.json();

	try {
		await db.update(table.users).set({ bio: body.bio });

		return json({ message: `Updated bio.` }, { status: 200 });
	} catch (err) {
		console.error(err);
		return json({ message: `Failed to update bio.` }, { status: 500 });
	}
};
