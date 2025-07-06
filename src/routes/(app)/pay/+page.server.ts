import { redirect } from "@sveltejs/kit";
import type { PageServerLoad } from "./$types";
import { db } from "$lib/server/db";
import * as table from "$lib/server/db/schema";
import { and, eq, exists, inArray, not, or } from "drizzle-orm";
import type { User } from "$lib/server/db/schema";
import { conversationsList } from "../../../global";

export const load: PageServerLoad = async (event) => {
	if (!event.locals.user) {
		return redirect(302, "/login?dest=/pay");
	}

	const user = event.locals.user;

	const isLinked = user.walletAddress != null;

	const userList = await conversationsList(user.id);

	return { userList, isLinked };
};
