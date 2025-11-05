import { jsonb, pgTable, text, uuid } from "drizzle-orm/pg-core";
import { ulid } from "ulid";

export const calculations = pgTable("calculations", {
	id: uuid()
		.primaryKey()
		.$defaultFn(() => crypto.randomUUID()),
	url_id: text().$defaultFn(() => ulid()),
	items: jsonb().$type<unknown[]>().default([]),
});
