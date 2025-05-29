import { PWD } from '$env/static/private';
import { timestamptz } from 'drizzle-orm/gel-core';
import { pgTable, serial, text, integer, timestamp, primaryKey } from 'drizzle-orm/pg-core';

export const users = pgTable('users', {
	id: text('id').primaryKey(),
	username: text('username').notNull().unique(),
	passwordHash: text('password_hash').notNull(),
	pfp: text('pfp').default("default.png"),
	walletAddress: text('wallet_address')
});

export const posts = pgTable('posts', {
	id: text('id').primaryKey(),
	poster: text('poster_id').notNull().references(() => users.id),
	caption: text('caption').notNull(),
	location: text('location').notNull(),
	image: text('image').notNull(),
	createdAt: timestamp('createdAt').defaultNow()
});

export const likes = pgTable('likes', {
	likerId: text('liker_id').notNull().references(() => users.id),
	postId: text('post_id').notNull().references(() => posts.id),
}, (table) => [
	primaryKey({ columns: [table.likerId, table.postId]})
]);

export const comments = pgTable('comments', {
	id: text('id').primaryKey(),
	commenterId: text('commenter_id').notNull().references(() => users.id),
	postId: text('post_id').notNull().references(() => posts.id),
	content: text('content').notNull()
});

export const sessions = pgTable('sessions', {
	id: text('id').primaryKey(),
	userId: text('user_id')
		.notNull()
		.references(() => users.id),
	expiresAt: timestamp('expires_at', { withTimezone: true, mode: 'date' }).notNull()
});

export type Session = typeof sessions.$inferSelect;
export type User = typeof users.$inferSelect;
export type Post = typeof posts.$inferSelect;
export type Like = typeof likes.$inferSelect;
