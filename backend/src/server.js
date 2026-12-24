import { and, asc, eq, or } from "drizzle-orm"; // complète ton import existant
import express from "express";
import fs from "fs";
import { google } from "googleapis";
import multer from "multer";
import path from "path";
import job from "./config/cron.js";
import { db } from "./config/db.js";
import { ENV } from "./config/env.js";
import { messagesTable, profilsTable } from "./db/schema.js";

const __dirname = path.resolve();


//---------------

const app = express();
const PORT = ENV.PORT || 5001;

if (ENV.NODE_ENV === "production") job.start();

app.use(express.json());

app.set("trust proxy", 1);


//-------------------- GOOGLE DRIVE ------------------

const FOLDER_ID = "1pjg2s_qzQIyCLwG6g9AXpMDHulNrbGEy"; // ton dossier Drive

const auth = new google.auth.GoogleAuth({
  //test---
   credentials: {
    client_email: process.env.GOOGLE_CLIENT_EMAIL,
    private_key: process.env.GOOGLE_PRIVATE_KEY.replace(/\\n/g, "\n"),
  },
  scopes: ["https://www.googleapis.com/auth/drive"],
  //----------

});
const drive = google.drive({ version: "v3", auth });

// Multer pour recevoir le fichier
//const upload = multer({ dest: "uploads/" });
const storage = multer.diskStorage({
  destination: "uploads/",
  filename: (req, file, cb) => {
    const ext = path.extname(file.originalname); // .jpg, .png
    cb(null, Date.now() + ext);
  },
});

const upload = multer({ storage });


const pos1 = "1";

app.use("/uploads", express.static(path.join(__dirname, "uploads")));


//-------------------------------------------

// Endpoint pour uploader une image depuis Expo et la mettre sur Google Drive
app.post("/api/profils/upload", upload.single("image"), async (req, res) => {
  try {
    const file = req.file;
    if (!file) return res.status(400).json({ error: "Pas d'image fournie" });

    const fileMetadata = {
      name: file.originalname,
      parents: [FOLDER_ID],
    };
    const media = {
      mimeType: file.mimetype,
      body: fs.createReadStream(file.path),
    };

    const fileDrive = await drive.files.create({
      resource: fileMetadata,
      media: media,
      fields: "id, name",
    });

    // Rendre le fichier public
    await drive.permissions.create({
      fileId: fileDrive.data.id,
      requestBody: { role: "reader", type: "anyone" },
    });

    const publicUrl = `https://drive.google.com/uc?id=${fileDrive.data.id}`;
    fs.unlinkSync(file.path);

    res.status(201).json({ url: publicUrl });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Upload échoué" });
  }
});

//-------------------- HEALTH ------------------

app.get("/api/health", (req, res) => {
  res.status(200).json({ success: true });
});

//-------------------- profils ------------------

app.get("/api/profils/all", async (req, res) => {
  try {
    const profils = await db.select().from(profilsTable);
    res.status(200).json(profils);
  } catch (error) {
    console.log("Error fetching the profils", error);
    res.status(500).json({ error: "Something went wrong" });
  }
});

//------------------------------------------------------

app.get("/api/profils/:id", async (req, res) => {
  try {
    const { id } = req.params;
    const profilsById = await db
      .select()
      .from(profilsTable)
      .where(eq(profilsTable.id, id));

    res.status(200).json(profilsById);
  } catch (error) {
    console.log("Error fetching the profils", error);
    res.status(500).json({ error: "Something went wrong" });
  }
});

//-----------------------------------------

app.post("/api/profils", async (req, res) => {
  try {
    const {prenom, genre, age, departement, secondeNationalite } = req.body;
    if (!prenom || !genre || !age || !departement || !secondeNationalite)
      return res.status(400).json({ error: "Remplir tous les champs !" });

    const newFavorite = await db
      .insert(profilsTable)
      .values({prenom, genre, age, departement, secondeNationalite})
      .returning();

    res.status(201).json(newFavorite[0]);
  } catch (error) {
    console.log("Error adding favorite", error);
    res.status(500).json({ error: "Something went wrong" });
  }
});

//-------------------- UPDATE profil ------------------

app.put("/api/profils/:id", async (req, res) => {
  try {
    const id = Number(req.params.id);
    const { age, departement, attentes } = req.body;

    if (!age || !departement)
      return res.status(400).json({ error: "Age et département obligatoires !" });

    const updated = await db
      .update(profilsTable)
      .set({ age: Number(age), departement, attentes })
      .where(eq(profilsTable.id, id))
      .returning();

    if (updated.length === 0)
      return res.status(404).json({ error: "Profil introuvable" });

    res.status(200).json(updated[0]);
  } catch (error) {
    console.log("Error updating profil", error);
    res.status(500).json({ error: "Something went wrong" });
  }
});

//-------------------- LIKE / UNLIKE ------------------

const idsToArray = (champ) =>
  String(champ ?? "").split(",").map((s) => s.trim()).filter(Boolean);
const hasId = (champ, id) => idsToArray(champ).includes(String(id));
const addId = (champ, id) => [...new Set([...idsToArray(champ), String(id)])].join(",");
const removeId = (champ, id) => idsToArray(champ).filter((x) => x !== String(id)).join(",");

app.post("/api/profils/:id/like", async (req, res) => {
  try {
    const otherId = Number(req.params.id);
    const myId = Number(req.body.myId);
    const { action } = req.body; // "like" ou "unlike"

    if (!myId || !otherId || myId === otherId || !["like", "unlike"].includes(action))
      return res.status(400).json({ error: "Paramètres invalides" });

    const [me] = await db.select().from(profilsTable).where(eq(profilsTable.id, myId));
    const [other] = await db.select().from(profilsTable).where(eq(profilsTable.id, otherId));
    if (!me || !other) return res.status(404).json({ error: "Profil introuvable" });

    let meSet, otherSet;

    if (action === "like") {
      meSet = { jailike: addId(me.jailike, otherId) };                  // son id dans mon jailike
      otherSet = { jesuislikepar: addId(other.jesuislikepar, myId) };   // mon id dans son jesuislikepar
      if (hasId(other.jailike, myId)) {                                 // il m'avait déjà liké : match
        meSet.matches = addId(me.matches, otherId);
        otherSet.matches = addId(other.matches, myId);
      }
    } else {
      meSet = { jailike: removeId(me.jailike, otherId), matches: removeId(me.matches, otherId) };
      otherSet = { jesuislikepar: removeId(other.jesuislikepar, myId), matches: removeId(other.matches, myId) };
    }

    const [meUpdated] = await db.update(profilsTable).set(meSet).where(eq(profilsTable.id, myId)).returning();
    const [otherUpdated] = await db.update(profilsTable).set(otherSet).where(eq(profilsTable.id, otherId)).returning();

    res.status(200).json({ me: meUpdated, other: otherUpdated });
  } catch (error) {
    console.log("Error like", error);
    res.status(500).json({ error: "Something went wrong" });
  }
});

//-------------------- BLOQUER / DEBLOQUER ------------------

app.post("/api/profils/:id/block", async (req, res) => {
  try {
    const otherId = Number(req.params.id);
    const myId = Number(req.body.myId);
    const { action } = req.body; // "block" ou "unblock"

    if (!myId || !otherId || myId === otherId || !["block", "unblock"].includes(action))
      return res.status(400).json({ error: "Paramètres invalides" });

    const [me] = await db.select().from(profilsTable).where(eq(profilsTable.id, myId));
    const [other] = await db.select().from(profilsTable).where(eq(profilsTable.id, otherId));
    if (!me || !other) return res.status(404).json({ error: "Profil introuvable" });

    let meSet, otherSet;

    if (action === "block") {
      meSet = {
        jaibloque: addId(me.jaibloque, otherId),              // son id dans mon jaibloque
        // on supprime tous les liens de like / match entre nous
        jailike: removeId(me.jailike, otherId),
        jesuislikepar: removeId(me.jesuislikepar, otherId),
        matches: removeId(me.matches, otherId),
      };
      otherSet = {
        jesuisbloquepar: addId(other.jesuisbloquepar, myId),  // mon id dans son jesuisbloquepar
        jailike: removeId(other.jailike, myId),
        jesuislikepar: removeId(other.jesuislikepar, myId),
        matches: removeId(other.matches, myId),
      };
    } else {
      meSet = { jaibloque: removeId(me.jaibloque, otherId) };
      otherSet = { jesuisbloquepar: removeId(other.jesuisbloquepar, myId) };
    }

    const [meUpdated] = await db.update(profilsTable).set(meSet).where(eq(profilsTable.id, myId)).returning();
    const [otherUpdated] = await db.update(profilsTable).set(otherSet).where(eq(profilsTable.id, otherId)).returning();

    res.status(200).json({ me: meUpdated, other: otherUpdated });
  } catch (error) {
    console.log("Error block", error);
    res.status(500).json({ error: "Something went wrong" });
  }
});

//-------------------------------------------------

// conversation entre deux profils
app.get("/api/messages/:myId/:otherId", async (req, res) => {
  try {
    const myId = Number(req.params.myId);
    const otherId = Number(req.params.otherId);

    const messages = await db
      .select()
      .from(messagesTable)
      .where(
        or(
          and(eq(messagesTable.senderId, myId), eq(messagesTable.receiverId, otherId)),
          and(eq(messagesTable.senderId, otherId), eq(messagesTable.receiverId, myId))
        )
      )
      .orderBy(asc(messagesTable.createdAt));

    res.status(200).json(messages);
  } catch (error) {
    console.log("Error fetching messages", error);
    res.status(500).json({ error: "Something went wrong" });
  }
});

// envoyer un message
app.post("/api/messages", async (req, res) => {
  try {
    const senderId = Number(req.body.senderId);
    const receiverId = Number(req.body.receiverId);
    const content = String(req.body.content ?? "").trim();

    if (!senderId || !receiverId || !content)
      return res.status(400).json({ error: "Message invalide" });

    const [message] = await db
      .insert(messagesTable)
      .values({ senderId, receiverId, content })
      .returning();

    res.status(201).json(message);
  } catch (error) {
    console.log("Error sending message", error);
    res.status(500).json({ error: "Something went wrong" });
  }
});

//********************************************** */

app.listen(PORT, () => {
  console.log("🔥 SERVER.JS BACKEND EXECUTÉ 🔥 on PORT: " , PORT);

});
