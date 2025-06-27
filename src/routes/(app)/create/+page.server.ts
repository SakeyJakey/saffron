import { fail, redirect } from "@sveltejs/kit";
import fs from "fs";
import { db } from "$lib/server/db";
import * as table from "$lib/server/db/schema";
import type { Actions, PageServerLoad } from "./$types";
import { generateID } from "../../../global";

export const load: PageServerLoad = async (event) => {
	if (!event.locals.user) {
		return redirect(302, "/login?dest=/create");
	}
	return {};
};

export const actions: Actions = {
	create: async (event) => {
		if (!event.locals.user) {
			return redirect(302, "/login");
		}

		const formData = await event.request.formData();
		const media = formData.get("media");
		const caption = formData.get("caption");
		const location = formData.get("location");
		
		if (media &&
		    media instanceof File &&
		    media.size > 0
		   ) {
			if (media.size > (200 << 20)) {
				return fail(400, {
					message: "File exceeds 200MB."
				});
			}

			if (/image\/*/.test(media.type)) {
				return fail(400, {
					message: "File is not an image."
				});
			}

			if (!validateCaption(caption)) {
				return fail(400, {
					message: "Invalid caption."
				});
			}

			if (!validateLocation(location)) {
				return fail(400, {
					message: "Invalid location."
				});
			}

			const id = generateID();
			const userID = event.locals.user.id;

			const extension = media.name.split(".").pop();
			const fileName = `${id}.${extension}`;
			const filePath = `static/uploads/${fileName}`;

			const buffer = await media.arrayBuffer();
			fs.writeFileSync(filePath, Buffer.from(buffer));

			await db.insert(table.posts).values({
				id: generateID(),
				poster: userID,
				caption: caption,
				location: location,
				image: fileName
			});
		} else {
			return fail(400, {
				message: "Failed to read file from form."
			});
		}

		return redirect(302, "/");
	}
};

function validateCaption(caption: unknown): caption is string {
	return typeof caption === "string" && caption.length >= 3 && caption.length <= 100;
}

function validateLocation(location: unknown): location is string {
	return (
		typeof location === "string" &&
		location.length >= 3 &&
		location.length <= 50 &&
		/^[a-z0-9,.\s\w]+$/.test(location)
	);
}
