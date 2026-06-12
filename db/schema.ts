import { sqliteTable, text, real } from "drizzle-orm/sqlite-core";
import { relations } from "drizzle-orm";

export const countries = sqliteTable("countries", {
  id: text("id").primaryKey(),
  name: text("name").notNull(),
  isoCode: text("iso_code").notNull().unique(),
  description: text("description").notNull(),
  latitude: real("latitude").notNull(),
  longitude: real("longitude").notNull(),
});

export const assets = sqliteTable("assets", {
  id: text("id").primaryKey(),
  countryId: text("country_id")
    .notNull()
    .references(() => countries.id, { onDelete: "cascade" }),
  assetType: text("asset_type", { enum: ["3D", "PHOTO"] }).notNull(),
  assetUrl: text("asset_url").notNull(),
  title: text("title").notNull(),
  description: text("description").notNull(),
});

export const countriesRelations = relations(countries, ({ many }) => ({
  assets: many(assets),
}));

export const assetsRelations = relations(assets, ({ one }) => ({
  country: one(countries, {
    fields: [assets.countryId],
    references: [countries.id],
  }),
}));

export type Country = typeof countries.$inferSelect;
export type Asset = typeof assets.$inferSelect;
