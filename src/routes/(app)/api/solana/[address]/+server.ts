import { json } from "@sveltejs/kit";
import { db } from "$lib/server/db";
import * as table from "$lib/server/db/schema";
import type { RequestEvent } from "./$types"
import { eq } from "drizzle-orm";

export const POST = async (event: RequestEvent) => {
	if (!event.locals.user) {
		return json({ message: "You must be logged in to do that!" }, { status: 401 });
	}

	const address = event.params.address;
	const user = event.locals.user;

	try {
		await db
			.update(table.users)
			.set({ walletAddress: address })
			.where(eq(table.users.id, user.id))
		;

		return json({ message: `Linked address to account.` }, { status: 200 });
	} catch (err) {
		console.error(err);
		return json({ message: `Could not link address to account.` }, { status: 500 });
	}
};
