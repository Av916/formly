import { pgTable, uuid, varchar, timestamp } from "drizzle-orm/pg-core";

export const userTable = pgTable("users", {
    id: uuid("id").defaultRandom().primaryKey(),

    fullName: varchar("full_name", {
        length: 255,
    }).notNull(),

    email: varchar("email", {
        length: 255,
    })
        .notNull()
        .unique(),

    hashedPassword: varchar("hashed_password", {
        length: 255,
    }).notNull(),

    createdAt: timestamp("created_at").defaultNow().notNull(),

    updatedAt: timestamp("updated_at")
        .$onUpdateFn(() => new Date())
        .notNull(),
});
