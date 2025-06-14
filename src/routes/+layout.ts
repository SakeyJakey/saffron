import type { PageData, RequestEvent } from "./$types";

export const load: PageData = (data: RequestEvent) => {
	const { pathname } = data.url;

	let user = null;

	if (data.locals != null && data.locals.user != null) {
		user = data.locals.user;
	}

	return {
		pathname,
		user
	};
};
