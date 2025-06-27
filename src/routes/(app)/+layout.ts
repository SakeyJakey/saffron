import type { PageData, RequestEvent } from "./$types";

export const load: PageData = (event: RequestEvent) => {
	const { pathname } = event.url;

	let user = event.locals?.user;

	return {
		pathname,
		user
	};
};
