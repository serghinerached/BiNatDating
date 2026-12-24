import { boolean, integer, pgTable, serial, text, timestamp } from "drizzle-orm/pg-core";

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
  jaibloque : text("jaibloque"),
  email: text("email"),
  createdAt: timestamp("created_at"),
  attentes: text("attentes"),
  jesuisbloquepar: text("jesuisbloquepar")
});

//---------------------------------

export const messagesTable = pgTable("messages", {
  id: serial("id").primaryKey(),
  senderId: integer("sender_id").notNull(),     // id du profil qui écrit
  receiverId: integer("receiver_id").notNull(), // id du profil destinataire
  content: text("content").notNull(),
  createdAt: timestamp("created_at").defaultNow(),
});

