import * as auth from "$lib/server/auth";
import { fail, json, redirect } from "@sveltejs/kit";
import { getRequestEvent } from "$app/server";
import type { Actions, PageServerLoad } from "./$types";

export const load: PageServerLoad = async () => {
	const user = requireLogin();
	return { user };
};

export const actions: Actions = {
	pfp: async (event) => {
		if (!event.locals.user) {
			return json(401, { message: "You must be logged in to do that!"})
		}
	
		const formData = await event.request.formData();
		const newPfp = formData.get("pfp");


		return redirect(302, "/login?dest=/account");
	},
	logout: async (event) => {
		if (!event.locals.session) {
			return fail(401);
		}

		await auth.invalidateSession(event.locals.session.id);
		auth.deleteSessionTokenCookie(event);

		return redirect(302, "/login?dest=/account");
	}
};

function requireLogin() {
	const { locals } = getRequestEvent();

	if (!locals.user) {
		return redirect(302, "/login?dest=/account");
	}

	return locals.user;
}
