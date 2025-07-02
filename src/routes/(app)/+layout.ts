import type { RequestEvent } from "./$types";

export function load(event: RequestEvent) {
	return {
		url: event.url.pathname,
	}
}
