import { useState, useEffect } from "react";
import { signInAnonymously, onAuthStateChanged } from "firebase/auth";
import { collection, getDocs, doc, getDoc, setDoc, arrayUnion } from "firebase/firestore";
import { auth, db } from "./firebase";

export default function App() {
  const [user, setUser] = useState(null);
  const [artworks, setArtworks] = useState([]);
  const [unlocked, setUnlocked] = useState([]);
  const [selectedArtwork, setSelectedArtwork] = useState(null);
  const [isScanning, setIsScanning] = useState(false);
  const [message, setMessage] = useState("");

  // 1. Connexion anonyme automatique + chargement des données
  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (currentUser) => {
      if (currentUser) {
        setUser(currentUser);
        await loadData(currentUser.uid);
      } else {
        signInAnonymously(auth).catch((err) => console.error("Erreur Auth:", err));
      }
    });
    return () => unsubscribe();
  }, []);

  const loadData = async (uid) => {
    // Récupérer le catalogue d'œuvres
    const artworksSnap = await getDocs(collection(db, "artworks"));
    const artworksList = artworksSnap.docs.map((d) => ({ id: d.id, ...d.data() }));
    setArtworks(artworksList);

    // Récupérer la progression du visiteur
    const userDoc = await getDoc(doc(db, "users", uid));
    if (userDoc.exists()) {
      setUnlocked(userDoc.data().unlockedArtworks || []);
    }
  };

  // 2. Capture photo et envoi au serveur Express / Gemini
  const handleScan = async (e) => {
    const file = e.target.files[0];
    if (!file || !user) return;

    setIsScanning(true);
    setMessage("Analyse de l'œuvre en cours...");

    const reader = new FileReader();
    reader.onloadend = async () => {
      try {
        const base64Data = reader.result.split(",")[1];

        const response = await fetch("/api/scan", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            imageBase64: base64Data,
            mimeType: file.type,
          }),
        });

        const data = await response.json();

        if (!response.ok) {
          throw new Error(data.error || "Erreur serveur");
        }

        if (data.artworkId) {
          const found = artworks.find((a) => a.id === data.artworkId);
          if (found) {
            // Sauvegarde dans Firestore
            await setDoc(
              doc(db, "users", user.uid),
              { unlockedArtworks: arrayUnion(data.artworkId) },
              { merge: true }
            );
            setUnlocked((prev) => (prev.includes(data.artworkId) ? prev : [...prev, data.artworkId]));
            setSelectedArtwork(found);
            setMessage(`Œuvre débloquée : ${found.title} !`);
          } else {
            setMessage("Œuvre reconnue, mais introuvable dans le catalogue.");
          }
        } else {
          setMessage("Aucune œuvre du parcours reconnue. Essaie de te rapprocher.");
        }
      } catch (err) {
        console.error(err);
        setMessage(err.message || "Erreur lors du scan.");
      } finally {
        setIsScanning(false);
        e.target.value = ""; // Réinitialise l'input pour pouvoir rescanner
      }
    };
    reader.readAsDataURL(file);
  };

  return (
    <div className="min-h-screen bg-neutral-950 text-white pb-28">
      {/* En-tête */}
      <header className="p-6 border-b border-neutral-800 flex justify-between items-center sticky top-0 bg-neutral-950/90 backdrop-blur z-10">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">ArtDex</h1>
          <p className="text-sm text-neutral-400">Collection du musée</p>
        </div>
        <div className="bg-neutral-900 border border-neutral-700 px-4 py-2 rounded-full text-sm font-semibold">
          {unlocked.length} / {artworks.length}
        </div>
      </header>

      {/* Message de retour */}
      {message && (
        <div className="mx-6 mt-4 p-3 rounded-xl bg-neutral-900 border border-neutral-700 text-sm text-center text-lime-300">
          {message}
        </div>
      )}

      {/* Grille des œuvres */}
      <main className="p-6 grid grid-cols-1 sm:grid-cols-2 gap-4">
        {artworks.map((art) => {
          const isUnlocked = unlocked.includes(art.id);
          return (
            <div
              key={art.id}
              onClick={() => isUnlocked && setSelectedArtwork(art)}
              className={`rounded-2xl overflow-hidden border transition ${
                isUnlocked
                  ? "bg-neutral-900 border-neutral-700 cursor-pointer hover:border-lime-400"
                  : "bg-neutral-900/40 border-neutral-800"
              }`}
            >
              <div className="h-48 w-full bg-neutral-800 relative flex items-center justify-center overflow-hidden">
                {isUnlocked ? (
                  <img src={art.imageUrl} alt={art.title} className="w-full h-full object-cover" />
                ) : (
                  <span className="text-4xl font-bold text-neutral-700">?</span>
                )}
              </div>

              <div className="p-4">
                {isUnlocked ? (
                  <>
                    <h2 className="font-bold text-lg">{art.title}</h2>
                    <p className="text-sm text-neutral-400">{art.artist} ({art.year})</p>
                  </>
                ) : (
                  <>
                    <h2 className="font-bold text-neutral-500">Œuvre verrouillée</h2>
                    <p className="text-xs text-neutral-400 mt-1">Indice : {art.hint}</p>
                  </>
                )}
              </div>
            </div>
          );
        })}
      </main>

      {/* Bouton Scanner fixe en bas */}
      <div className="fixed bottom-6 left-0 right-0 flex justify-center px-6">
        <label
          className={`w-full max-w-sm py-4 rounded-2xl font-bold text-center shadow-lg cursor-pointer transition ${
            isScanning
              ? "bg-neutral-700 text-neutral-400 pointer-events-none"
              : "bg-lime-400 text-black hover:bg-lime-300"
          }`}
        >
          {isScanning ? "Analyse en cours..." : "Scanner une œuvre"}
          <input
            type="file"
            accept="image/*"
            capture="environment"
            onChange={handleScan}
            disabled={isScanning}
            className="hidden"
          />
        </label>
      </div>

      {/* Modale de détail d'une œuvre débloquée */}
      {selectedArtwork && (
        <div
          className="fixed inset-0 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4 z-50"
          onClick={() => setSelectedArtwork(null)}
        >
          <div
            className="bg-neutral-900 border border-neutral-700 rounded-2xl max-w-md w-full overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            <img
              src={selectedArtwork.imageUrl}
              alt={selectedArtwork.title}
              className="w-full h-56 object-cover"
            />
            <div className="p-6">
              <h2 className="text-xl font-bold">{selectedArtwork.title}</h2>
              <p className="text-sm text-lime-400 mb-4">
                {selectedArtwork.artist} • {selectedArtwork.year}
              </p>
              <p className="text-sm text-neutral-300 leading-relaxed">
                {selectedArtwork.description}
              </p>
              <button
                onClick={() => setSelectedArtwork(null)}
                className="mt-6 w-full py-3 rounded-xl bg-neutral-800 hover:bg-neutral-700 font-semibold text-sm"
              >
                Fermer
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}