import { jsonb, pgTable, text, uuid } from "drizzle-orm/pg-core";
import { ulid } from "ulid";

export const craftPlans = pgTable("craft_plans", {
	id: uuid()
		.primaryKey()
		.$defaultFn(() => crypto.randomUUID()),
	url_id: text().$defaultFn(() => ulid()),
	items: jsonb().$type<unknown[]>().default([]),
});
