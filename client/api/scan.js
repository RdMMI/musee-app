import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

const ARTWORKS_LIST = [
  { id: "nuit-etoilee", title: "La Nuit étoilée sur le Rhône", artist: "Vincent van Gogh" },
  { id: "autoportrait", title: "Autoportrait", artist: "Vincent van Gogh" },
  { id: "la-chambre", title: "La Chambre à Arles", artist: "Vincent van Gogh" },
  { id: "dejeuner-herbe", title: "Le Déjeuner sur l'herbe", artist: "Édouard Manet" },
  { id: "moulin-galette", title: "Bal du moulin de la Galette", artist: "Pierre-Auguste Renoir" }
];

export default async function handler(req, res) {
  if (req.method !== "POST") {
    return res.status(405).json({ error: "Méthode non autorisée." });
  }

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

    const rawText = response.text || "";
    const cleanedText = rawText.replace(/```json|```/g, "").trim();
    const result = JSON.parse(cleanedText);

    return res.status(200).json(result);
  } catch (error) {
    console.error("Erreur Gemini :", error);
    if (error.status === 429) {
      return res.status(429).json({
        error: "Quota Gemini dépassé (429). Réessaie dans quelques secondes."
      });
    }
    return res.status(500).json({
      error: error.message || "Erreur lors de l'analyse."
    });
  }
}