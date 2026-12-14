import { boolean, integer, pgTable, serial, text } from "drizzle-orm/pg-core";

export const profilsTable = pgTable("profils", {
  id: serial("id").primaryKey(),
  prenom: text("prenom").notNull(),
  genre: text("genre").notNull(),
  age: integer("age").notNull(),
  departement: text("departement").notNull(),
  secondeNationalite: text("seconde_nationalite").notNull(),
  valide:boolean("valide").default(false),
  photos: text("photos"),
  jailike: text("jailike"),
  jesuislikepar: text("jesuislikepar"),
  matches: text("matches"),
  blockepar : text("blockepar"),
  email: text("email")
});

