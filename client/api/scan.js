import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

const ARTWORKS_LIST = [
  { id: "raboteurs-parquet", title: "Les Raboteurs de parquet", artist: "Gustave Caillebotte" },
  { id: "coquelicots", title: "Les Coquelicots", artist: "Claude Monet" },
  { id: "cathedrale-rouen", title: "La Cathédrale de Rouen (série)", artist: "Claude Monet" },
  { id: "origine-monde", title: "L'Origine du monde", artist: "Gustave Courbet" },
  { id: "enterrement-ornans", title: "Un enterrement à Ornans", artist: "Gustave Courbet" },
  { id: "atelier-peintre", title: "L'Atelier du peintre", artist: "Gustave Courbet" },
  { id: "des-glaneuses", title: "Des glaneuses", artist: "Jean-François Millet" },
  { id: "angelus", title: "L'Angélus", artist: "Jean-François Millet" },
  { id: "olympia", title: "Olympia", artist: "Édouard Manet" },
  { id: "nuit-etoilee", title: "La Nuit étoilée (sur le Rhône)", artist: "Vincent van Gogh" },
  { id: "gare-saint-lazare", title: "La Gare Saint-Lazare", artist: "Claude Monet" },
  { id: "autoportrait", title: "Autoportrait (dit de Saint-Rémy)", artist: "Vincent van Gogh" },
  { id: "la-chambre", title: "La Chambre de Van Gogh à Arles (3ᵉ version)", artist: "Vincent van Gogh" },
  { id: "eglise-auvers", title: "L'Église d'Auvers-sur-Oise", artist: "Vincent van Gogh" },
  { id: "meridienne", title: "La Méridienne (ou La Sieste, d'après Millet)", artist: "Vincent van Gogh" },
  { id: "dejeuner-herbe", title: "Le Déjeuner sur l'herbe", artist: "Édouard Manet" },
  { id: "moulin-galette", title: "Bal du moulin de la Galette", artist: "Pierre-Auguste Renoir" },
  { id: "petite-danseuse", title: "La Petite Danseuse de quatorze ans", artist: "Edgar Degas" },
  { id: "la-danse", title: "La Danse", artist: "Jean-Baptiste Carpeaux" },
  { id: "porte-enfer", title: "La Porte de l'Enfer", artist: "Auguste Rodin" },
  { id: "age-airain", title: "L'Âge d'airain", artist: "Auguste Rodin" }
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
      Tu es l'assistant expert du Musée d'Orsay.
      Identifie si cette photo (qui peut être prise de biais, en gros plan, avec des reflets, dans une vitrine ou sur un écran) correspond à l'une des œuvres de cette liste :
      ${JSON.stringify(ARTWORKS_LIST)}

      Règles importantes :
      - Si l'œuvre est reconnaissable même partiellement, renvoie son "artworkId" exact tel qu'écrit dans la liste.
      - Pour "La Cathédrale de Rouen (série)", accepte n'importe quelle toile de la série des cathédrales de Rouen de Monet.
      - Ne confonds pas "La Nuit étoilée (sur le Rhône)" avec celle de New York.
      - Si ce n'est clairement aucune œuvre de la liste, mets "artworkId": null.

      Réponds UNIQUEMENT en JSON strict :
      { "artworkId": "id-exact-ou-null", "confidence": 0.95 }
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