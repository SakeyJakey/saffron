import * as auth from "$lib/server/auth";
import { fail, json, redirect } from "@sveltejs/kit";
import { getRequestEvent } from "$app/server";
import type { Actions, PageServerLoad } from "./$types";
import { generateID } from "../../../global";
import fs from "fs";
import { db } from "$lib/server/db";
import * as table from "$lib/server/db/schema";
import { eq } from "drizzle-orm";

export const load: PageServerLoad = async () => {
	const user = requireLogin();
	return { user };
};

export const actions: Actions = {
	pfp: async (event) => {
		if (!event.locals.user) {
			return redirect(302, "/login?dest=/account");
		}

		const formData = await event.request.formData();
		const media = formData.get("pfp");

		if (media && media instanceof File && media.size > 0) {
			if (media.size > 200 << 20) {
				return fail(400, {
					message: "File exceeds 200MB."
				});
			}

			if (!/image\/*/.test(media.type)) {
				return fail(400, {
					message: "File is not an image."
				});
			}

			const id = generateID();
			const userId = event.locals.user.id;

			const extension = media.name.split(".").pop();
			const fileName = `${id}.${extension}`;
			const filePath = `public/pfp/${fileName}`;

			const buffer = await media.arrayBuffer();
			fs.writeFileSync(filePath, Buffer.from(buffer));

			await db.update(table.users).set({ pfp: fileName }).where(eq(table.users.id, userId));
		} else {
			return fail(400, {
				message: "Failed to read file from form."
			});
		}

		return redirect(302, "/");
	},
	delete: async (event) => {
		if (!event.locals.session) {
			return fail(401);
		}
		
		if (!event.locals.user) {
			return fail(401);
		}

		await auth.invalidateSession(event.locals.session.id);
		auth.deleteSessionTokenCookie(event);

		await db
			.delete(table.users)
			.where(eq(table.users.id, event.locals.user.id))
		;

		return redirect(302, "/");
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
