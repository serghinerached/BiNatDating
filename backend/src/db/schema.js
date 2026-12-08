import { boolean } from "drizzle-orm/gel-core";
import { integer, pgTable, serial, text, timestamp } from "drizzle-orm/pg-core";

export const usersTable = pgTable("users", {
  id: serial("id").primaryKey(),
  userId: text("user_id").notNull().unique(),
  email: text("email").notNull().unique(),
  createdAt: timestamp("created_at").defaultNow(),
});

export const annoncesTable = pgTable("annonces", {
  id: serial("id").primaryKey(),

  userId: text("user_id")
    .notNull()
    .references(() => usersTable.userId, { onDelete: "cascade" }),

  type: text("type").notNull(),
  chauffage: text("chauffage").notNull(),
  pieces: integer("pieces").notNull(),
  surface: integer("surface"),
  prix: integer("prix"),
  createdAt: timestamp("created_at").defaultNow(),
  dpe: text("dpe"),
  ges: text("ges"),
  infos: text("infos"),
  valide: boolean("valide").default(false)
});

export const favoritesTable = pgTable("favorites", {
  id: serial("id").primaryKey(),
  userId: text("user_id").notNull(),
  annonceId: integer("annonce_id")
    .notNull()
    .references(() => annoncesTable.id, { onDelete: "cascade" }),
  createdAt: timestamp("created_at").defaultNow(),
});

export const photosTable = pgTable("photos", {
  id: serial("id").primaryKey(),

  annonceId: integer("annonce_id")
    .notNull()
    .references(() => annoncesTable.id, { onDelete: "cascade" }),

  url: text("url").notNull(),
  position: integer("position").default(0),
  createdAt: timestamp("created_at").defaultNow(),
});

export const statsTable = pgTable("stats", {
  id: serial("id").primaryKey(),
  visits: integer("visits").default(0).notNull(),
});