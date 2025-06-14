import { writable } from "svelte/store";
import type { Writable } from "svelte/store";

export const notifications: Writable<string[]> = writable([]);

export function notify(message: string) {
	notifications.update((n) => [...n, message]);
}
