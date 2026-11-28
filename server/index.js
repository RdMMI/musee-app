import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import { GoogleGenAI } from "@google/genai";

dotenv.config();

if (!process.env.GEMINI_API_KEY) {
  console.error("⚠️ ERREUR : GEMINI_API_KEY est introuvable dans le fichier .env");
}

const app = express();
app.use(cors());
app.use(express.json({ limit: "10mb" }));

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

const ARTWORKS_LIST = [
  { id: "nuit-etoilee", title: "La Nuit étoilée sur le Rhône", artist: "Vincent van Gogh" },
  { id: "dejeuner-herbe", title: "Le Déjeuner sur l'herbe", artist: "Édouard Manet" },
  { id: "moulin-galette", title: "Bal du moulin de la Galette", artist: "Pierre-Auguste Renoir" }
];

app.post("/api/scan", async (req, res) => {
  try {
    const { imageBase64, mimeType } = req.body;

    if (!imageBase64) {
      return res.status(400).json({ error: "Aucune image reçue." });
    }

    const prompt = `
      Tu es l'assistant d'un musée. Identifie si cette photo correspond à l'une des œuvres suivantes :
      ${JSON.stringify(ARTWORKS_LIST)}
      
      Réponds UNIQUEMENT au format JSON strict, sans texte autour :
      { "artworkId": "id-de-loeuvre-ou-null", "confidence": 0.95 }
      Si la photo ne correspond à aucune œuvre de la liste, mets "artworkId": null.
    `;

    const response = await ai.models.generateContent({
      model: "gemini-3.8-flash",
      contents: [
        { text: prompt },
        {
          inlineData: {
            mimeType: mimeType || "image/jpeg",
            data: imageBase64
          }
        }
      ],
      config: {
        responseMimeType: "application/json"
      }
    });

    // Nettoyage au cas où Gemini ajoute ```json ... ```
    const rawText = response.text || "";
    const cleanedText = rawText.replace(/```json|```/g, "").trim();

    const result = JSON.parse(cleanedText);
    res.json(result);

  } catch (error) {
    console.error("Erreur Gemini détaillée :", error);

    if (error.status === 429) {
      return res.status(429).json({
        error: "Quota Gemini dépassé (429). Réessaie dans quelques secondes."
      });
    }

    res.status(500).json({
      error: error.message || "Erreur inconnue lors de l'analyse."
    });
  }
});

const PORT = process.env.PORT || 3001;
app.listen(PORT, () => {
  console.log(`Serveur ArtDex lancé sur http://localhost:${PORT}`);
});