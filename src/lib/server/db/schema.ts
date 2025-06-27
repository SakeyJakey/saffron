import { pgTable, text, timestamp, primaryKey } from "drizzle-orm/pg-core";
import { db } from ".";

export const users = pgTable("users", {
	id: text("id").primaryKey(),
	username: text("username").notNull().unique(),
	passwordHash: text("password_hash").notNull(),
	pfp: text("pfp").default("default.png"),
	walletAddress: text("wallet_address"),
	bio: text("bio")
});

export const posts = pgTable("posts", {
	id: text("id").primaryKey(),
	poster: text("poster_id")
		.notNull()
		.references(() => users.id),
	caption: text("caption").notNull(),
	location: text("location").notNull(),
	image: text("image").notNull(),
	createdAt: timestamp("createdAt").defaultNow()
});

export const likes = pgTable(
	"likes",
	{
		likerId: text("liker_id")
			.notNull()
			.references(() => users.id),
		postId: text("post_id")
			.notNull()
			.references(() => posts.id)
	},
	(table) => [primaryKey({ columns: [table.likerId, table.postId] })]
);

export const messages = pgTable("messages", {
	id: text("id").primaryKey(),
	senderId: text("sender_id")
		.notNull()
		.references(() => users.id),
	receiverId: text("receiver_id")
		.notNull()
		.references(() => users.id),
	content: text("content").notNull(),
	sentAt: timestamp("sent_at").defaultNow()
});

export const follows = pgTable(
	"follows",
	{
		followerId: text("follower_id")
			.notNull()
			.references(() => users.id),
		followedId: text("followed_id")
			.notNull()
			.references(() => users.id)
	},
	(table) => [primaryKey({ columns: [table.followerId, table.followedId] })]
);

export const comments = pgTable("comments", {
	id: text("id").primaryKey(),
	commenterId: text("commenter_id")
		.notNull()
		.references(() => users.id),
	postId: text("post_id")
		.notNull()
		.references(() => posts.id),
	content: text("content").notNull()
});

export const sessions = pgTable("sessions", {
	id: text("id").primaryKey(),
	userId: text("user_id")
		.notNull()
		.references(() => users.id),
	expiresAt: timestamp("expires_at", { withTimezone: true, mode: "date" }).notNull()
});

export type Session = typeof sessions.$inferSelect;
export type User = typeof users.$inferSelect;
export type Message = typeof messages.$inferSelect;
export type Post = typeof posts.$inferSelect;
export type Comment = typeof comments.$inferSelect;
export type Follow = typeof follows.$inferSelect;
export type Like = typeof likes.$inferSelect;
