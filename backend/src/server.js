import { eq } from "drizzle-orm";
import express from "express";
import fs from "fs";
import { google } from "googleapis";
import multer from "multer";
import path from "path";
import job from "./config/cron.js";
import { db } from "./config/db.js";
import { ENV } from "./config/env.js";
import { profilsTable } from "./db/schema.js";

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

//-------------------- FAVORITES ------------------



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

app.get("/api/profils/:id", async (req, res) => {
  console.log("okkkkkk");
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
/*
app.get("/api/profils/user/:userId", async (req, res) => {
  try {
    const { userId } = req.params;
    const profilsByUserId = await db
      .select()
      .from(profilsTable)
      .where(eq(profilsTable.userId, userId));
    res.status(200).json(profilsByUserId);
  } catch (error) {
    console.log("Error fetching the profils", error);
    res.status(500).json({ error: "Something went wrong" });
  }
});
*/
/*
app.delete("/api/profils/:annonceId", async (req, res) => {
  try {
    const { annonceId } = req.params;
    await db
      .delete(profilsTable)
      .where(eq(profilsTable.id, annonceId));
    res.status(200).json({ message: "Annonce supprimé !" });
  } catch (error) {
    console.log("Erreur suppression annonce", error);
    res.status(500).json({ error: "Something went wrong" });
  }
});
*/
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

// jointure favorites vers profils-----------------------------------------------
/*
app.get("/api/favorites/:userId/profils", async (req, res) => {
  try {
    const userId = String(req.params.userId);

    // On récupère les profils favorites + photo position 1
    const profils = await db
      .select({
        id: profilsTable.id,
        type: profilsTable.type,
        chauffage: profilsTable.chauffage,
        pieces: profilsTable.pieces,
        surface: profilsTable.surface,
        prix: profilsTable.prix,
        userId: profilsTable.userId,
        createdAt: profilsTable.createdAt,
        image: photosTable.url, // photo principale
      })
      .from(favoritesTable)
      .innerJoin(profilsTable, eq(favoritesTable.annonceId, profilsTable.id))
      .leftJoin(photosTable, eq(photosTable.annonceId, profilsTable.id)
)
      .where(eq(favoritesTable.userId, userId));

    res.json(profils);
  } catch (error) {
    console.error("ERROR favorites profils:", error);
    res.status(500).json({ error: error.message });
  }
});
*/
//-----------photos------------------------------------
/*
app.get("/api/photos/all", async (req, res) => {
  try {
    const photos = await db.select().from(photosTable);
    res.status(200).json(photos);
  } catch (error) {
    console.log("Error fetching the photos", error);
    res.status(500).json({ error: "Something went wrong" });
  }
});

app.get("/api/photos/:annonceId/:pos1", async (req, res) => {
  const { annonceId, pos1 } = req.params;

  try {
    const photos = await db.select()
    .from(photosTable)
     .where(
        and(
          eq(photosTable.annonceId, annonceId),
          eq(photosTable.position, parseInt(pos1))
        )
      );
      
    res.status(200).json(photos);
  } catch (error) {
    console.log("Error fetching the photos", error);
    res.status(500).json({ error: "Something went wrong" });
  }
});

app.get("/api/photos/:annonceId", async (req, res) => {
  const { annonceId } = req.params;

  try {
    const photos = await db.select()
    .from(photosTable)
     .where(eq(photosTable.annonceId, annonceId));
      
    res.status(200).json(photos);
  } catch (error) {
    console.log("Error fetching the photos", error);
    res.status(500).json({ error: "Something went wrong" });
  }
});

// UPLOAD LES IMAGES
app.post("/api/photos/upload", upload.single("image"), async (req, res) => {
  try {
    const { annonceId, position } = req.body;
    const file = req.file;

    if (!file) return res.status(400).json({ error: "Pas d'image fournie" });

    // URL publique sur Render
    const publicUrl = `${req.protocol}://${req.get("host")}/uploads/${file.filename}`;

    // Stockage dans la BDD
    const photo = await db.insert(photosTable).values({
      annonceId: parseInt(annonceId),
      position: parseInt(position || 1),
      url: publicUrl,
    }).returning();

    res.status(201).json({ photo: photo[0] });
  } catch (error) {
    console.error("UPLOAD PHOTO ERROR:", error);
    res.status(500).json({ error: "Erreur serveur lors de l'upload" });
  }
});
*/
//---------------user ---
/*
app.get("/api/users/:userId", async (req, res) => {
  try {
    const { userId } = req.params;
    const userByUserId = await db
      .select()
      .from(usersTable)
      .where(eq(usersTable.userId, userId));
      
    res.status(200).json(userByUserId);
  } catch (error) {
    console.log("Error fetching the profils", error);
    res.status(500).json({ error: "Something went wrong" });
  }
});
*/
//---------visites----

/*
app.get("/api/visits", async (req, res) => {
  try {
    let [statsRow] = await db.select().from(statsTable).limit(1);

    if (!statsRow) {
      const [newRow] = await db
        .insert(statsTable)
        .values({ visits: 1 })
        .returning();
      return res.json({ visits: newRow.visits });
    }

    const updatedVisits = statsRow.visits + 1;

    await db
      .update(statsTable)
      .set({ visits: updatedVisits })
      .where(eq(statsTable.id, statsRow.id));

    res.json({ visits: updatedVisits });
  } catch (err) {
    console.error("Erreur /api/visits :", err);
    res.status(500).json({ error: "Impossible de mettre à jour le compteur" });
  }
});
*/

//********************************* */

app.listen(PORT, () => {
  console.log("🔥 SERVER.JS BACKEND EXECUTÉ 🔥 on PORT: " , PORT);

});
