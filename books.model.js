const {
  pgTable,
  uuid,
  varchar,
  text,
} = require("drizzle-orm/pg-core");
const { sql } = require("drizzle-orm")
const { authorsTable } = require("./authors.model");
const { index } = require("drizzle-orm/gel-core");

const booksTable = pgTable("books", {
  id: uuid("id").primaryKey().defaultRandom(),

  title: varchar("title", { length: 100 }).notNull(),

  description: text("description"),

  authorId: uuid("author_id")
    .references(() => authorsTable.id)
    .notNull(),
},
(table) => ({
  searchIndexOnTitle:index('title_index').using("gin",sql`to_tsvector('english',${table.title})`)
}));

module.exports = { booksTable };