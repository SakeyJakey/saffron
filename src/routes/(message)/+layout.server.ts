import { redirect } from "@sveltejs/kit";
import type { RequestEvent } from "./$types";
import { conversationsList } from "../../global";

export const load = async (event: RequestEvent) => {
	let user = event.locals?.user;

	if (!user) {
		return redirect(301, "/login?dest=" + event.url.pathname);
	}

	const conversations = await conversationsList(user.id);

	return {
		conversations: conversations,
		pathname: event.url.pathname
	};
};
