import { useState, useEffect, useRef } from "react";
import { signInAnonymously, onAuthStateChanged } from "firebase/auth";
import { collection, getDocs, doc, getDoc, setDoc, arrayUnion } from "firebase/firestore";
import { auth, db } from "./firebase";

export default function App() {
  const [user, setUser] = useState(null);
  const [artworks, setArtworks] = useState([]);
  const [unlocked, setUnlocked] = useState([]);

  // Navigation & filtres
  const [activeTab, setActiveTab] = useState("artdex");
  const [filter, setFilter] = useState("all");

  // Modales & retours
  const [selectedArtwork, setSelectedArtwork] = useState(null);
  const [lockedArtwork, setLockedArtwork] = useState(null);
  const [toast, setToast] = useState(null);

  // Scanner
  const [isScanning, setIsScanning] = useState(false);
  const [scanPreview, setScanPreview] = useState(null);
  const [scanError, setScanError] = useState("");
  const fileInputRef = useRef(null);

  // 1. Connexion anonyme + chargement Firestore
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
    const artworksSnap = await getDocs(collection(db, "artworks"));
    const list = artworksSnap.docs.map((d, idx) => ({
      id: d.id,
      number: `#${String(idx + 1).padStart(3, "0")}`,
      ...d.data(),
    }));
    setArtworks(list);

    const userDoc = await getDoc(doc(db, "users", uid));
    if (userDoc.exists()) {
      setUnlocked(userDoc.data().unlockedArtworks || []);
    }
  };

  const showToast = (title, subtitle) => {
    setToast({ title, subtitle });
    setTimeout(() => setToast(null), 3500);
  };

  // Compression automatique de l'image avant envoi (évite la limite 4.5 Mo de Vercel)
  const compressImage = (file) =>
    new Promise((resolve, reject) => {
      const img = new Image();
      const reader = new FileReader();
      reader.onload = (ev) => {
        img.src = ev.target.result;
      };
      img.onload = () => {
        const maxSize = 1024;
        let { width, height } = img;
        if (width > maxSize || height > maxSize) {
          if (width > height) {
            height = Math.round((height * maxSize) / width);
            width = maxSize;
          } else {
            width = Math.round((width * maxSize) / height);
            height = maxSize;
          }
        }
        const canvas = document.createElement("canvas");
        canvas.width = width;
        canvas.height = height;
        const ctx = canvas.getContext("2d");
        ctx.drawImage(img, 0, 0, width, height);
        const dataUrl = canvas.toDataURL("image/jpeg", 0.75);
        resolve(dataUrl);
      };
      img.onerror = reject;
      reader.onerror = reject;
      reader.readAsDataURL(file);
    });

  // 2. Scan photo (caméra ou galerie) via /api/scan
  const handleScan = async (e) => {
    const file = e.target.files[0];
    if (!file || !user) return;

    setIsScanning(true);
    setScanError("");

    try {
      const compressedDataUrl = await compressImage(file);
      setScanPreview(compressedDataUrl);

      const base64Data = compressedDataUrl.split(",")[1];
      const response = await fetch("/api/scan", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          imageBase64: base64Data,
          mimeType: "image/jpeg",
        }),
      });

      const data = await response.json();
      if (!response.ok) throw new Error(data.error || "Erreur serveur");

      if (data.artworkId) {
        const found = artworks.find((a) => a.id === data.artworkId);
        if (found) {
          await setDoc(
            doc(db, "users", user.uid),
            { unlockedArtworks: arrayUnion(data.artworkId) },
            { merge: true }
          );
          setUnlocked((prev) =>
            prev.includes(data.artworkId) ? prev : [...prev, data.artworkId]
          );
          showToast(
            `${found.number} · ${found.title} débloquée !`,
            "Cartel & anecdote disponibles."
          );
          setActiveTab("artdex");
          setSelectedArtwork(found);
        } else {
          setScanError("Œuvre reconnue, mais introuvable dans Firestore.");
        }
      } else {
        setScanError("Aucune œuvre du parcours reconnue. Essaie de mieux cadrer.");
      }
    } catch (err) {
      console.error(err);
      setScanError(err.message || "Erreur lors de l'analyse.");
    } finally {
      setIsScanning(false);
      setScanPreview(null);
      e.target.value = "";
    }
  };

  // Calculs de progression
  const total = artworks.length;
  const unlockedCount = unlocked.length;
  const pct = total > 0 ? Math.round((unlockedCount / total) * 100) : 0;
  const remaining = total - unlockedCount;
  const rank =
    total > 0 && unlockedCount === total
      ? "Conservateur d'Orsay"
      : unlockedCount >= Math.ceil(total / 2)
      ? "Amateur Éclairé"
      : "Curieux Éclairé";

  const filteredArtworks = artworks.filter((art) => {
    const isUnl = unlocked.includes(art.id);
    if (filter === "unlocked") return isUnl;
    if (filter === "locked") return !isUnl;
    return true;
  });

  return (
    <div className="h-[100dvh] sm:min-h-screen flex justify-center items-center bg-[#E3DDD3] overflow-hidden">
      <div className="relative w-full max-w-[430px] h-[100dvh] sm:h-[852px] bg-[#F4F1EA] sm:rounded-[38px] sm:border sm:border-[#CFC7B9] sm:shadow-[0_24px_60px_rgba(43,48,58,0.18)] overflow-hidden flex flex-col">

        {/* Input fichier caché (caméra + galerie) */}
        <input
          ref={fileInputRef}
          type="file"
          accept="image/*"
          onChange={handleScan}
          disabled={isScanning}
          className="hidden"
        />

        {/* ==================== CONTENU PRINCIPAL ==================== */}
        <main className="flex-1 min-h-0 overflow-y-auto overscroll-contain no-scrollbar pb-28">

          {/* VUE 1 : ARTDEX */}
          {activeTab === "artdex" && (
            <section className="px-4 pt-5">
              <header className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-2.5">
                  <div className="w-10 h-10 rounded-xl bg-[#2B303A] border border-[#A68246]/60 flex items-center justify-center shadow-sm">
                    <div className="w-4 h-4 rounded-full border-[1.5px] border-[#C5A059] flex items-center justify-center">
                      <div className="w-1.5 h-1.5 rounded-full bg-[#C5A059]" />
                    </div>
                  </div>
                  <div>
                    <div className="flex items-center gap-2">
                      <h1 className="font-serif text-2xl font-bold tracking-tight text-[#2B303A] leading-none">
                        ArtDex
                      </h1>
                      <span className="text-[9px] font-bold uppercase tracking-widest px-1.5 py-0.5 rounded bg-[#EBE7E0] border border-[#A68246]/40 text-[#5C2C35]">
                        ORSAY
                      </span>
                    </div>
                    <p className="text-xs font-medium text-[#5F636B] mt-0.5">Musée d'Orsay · Paris</p>
                  </div>
                </div>

                <button
                  onClick={() => setActiveTab("scanner")}
                  className="flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-[#5C2C35] text-[#FAF8F4] border border-[#462027] text-xs font-semibold hover:bg-[#462027] transition-colors shadow-sm active:scale-95"
                >
                  <svg className="w-3.5 h-3.5 text-[#C5A059]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2">
                    <path d="M3 7V5a2 2 0 0 1 2-2h2M17 3h2a2 2 0 0 1 2 2v2M21 17v2a2 2 0 0 1-2 2h-2M7 21H5a2 2 0 0 1-2-2v-2" />
                    <circle cx="12" cy="12" r="3" />
                  </svg>
                  <span>Scanner</span>
                </button>
              </header>

              {/* Carte de progression */}
              <div className="bg-[#FAF8F4] border border-[#DCD5C9] rounded-2xl p-4 mb-4 shadow-[0_2px_10px_rgba(43,48,58,0.04)]">
                <div className="flex items-center justify-between mb-2">
                  <div>
                    <span className="text-[10px] font-bold uppercase tracking-[0.14em] text-[#A68246]">
                      Carnet de visite
                    </span>
                    <h2 className="font-serif text-xl font-bold text-[#2B303A] leading-tight mt-0.5">
                      Votre collection Orsay
                    </h2>
                  </div>
                  <div className="px-3 py-1 rounded-full bg-[#5C2C35] text-[#FAF8F4] border border-[#A68246]/40 text-xs font-semibold">
                    {unlockedCount} / {total} débloquées
                  </div>
                </div>

                <div className="w-full h-2.5 bg-[#EBE7E0] rounded-full overflow-hidden border border-[#DCD5C9]">
                  <div
                    className="h-full bg-gradient-to-r from-[#5C2C35] via-[#85463E] to-[#C5A059] rounded-full transition-all duration-500 ease-out"
                    style={{ width: `${pct}%` }}
                  />
                </div>

                <div className="flex items-center justify-between mt-2.5 text-[11px] text-[#5F636B]">
                  <span>
                    Statut : <strong className="text-[#2B303A] font-semibold">{rank}</strong>
                  </span>
                  <span>
                    {remaining === 0
                      ? "Collection complète !"
                      : `Encore ${remaining} œuvre${remaining > 1 ? "s" : ""} à scanner`}
                  </span>
                </div>
              </div>

              {/* Filtres */}
              <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-3 mb-1">
                {[
                  { key: "all", label: `Toutes (${total})` },
                  { key: "unlocked", label: "Débloquées" },
                  { key: "locked", label: "À découvrir" },
                ].map((f) => (
                  <button
                    key={f.key}
                    onClick={() => setFilter(f.key)}
                    className={`shrink-0 px-3.5 py-1.5 rounded-full text-xs font-semibold border transition-all ${
                      filter === f.key
                        ? "bg-[#2B303A] text-[#FAF8F4] border-[#2B303A]"
                        : "bg-[#FAF8F4] text-[#2B303A] border-[#DCD5C9]"
                    }`}
                  >
                    {f.label}
                  </button>
                ))}
              </div>

              {/* Grille 2 colonnes */}
              <div className="grid grid-cols-2 gap-3">
                {filteredArtworks.map((art) => {
                  const isUnlocked = unlocked.includes(art.id);
                  if (isUnlocked) {
                    return (
                      <article
                        key={art.id}
                        onClick={() => setSelectedArtwork(art)}
                        className="group cursor-pointer bg-[#FAF8F4] border border-[#A68246]/55 rounded-2xl p-2.5 flex flex-col justify-between transition-all hover:border-[#5C2C35] shadow-[0_2px_8px_rgba(43,48,58,0.04)] active:scale-[0.98]"
                      >
                        <div>
                          <div className="relative w-full aspect-[4/3] rounded-xl overflow-hidden bg-[#EBE7E0] border border-[#DCD5C9] mb-2.5">
                            <img src={art.imageUrl} alt={art.title} className="w-full h-full object-cover" />
                            <span className="absolute top-2 left-2 px-2 py-0.5 rounded-md bg-[#2B303A]/85 backdrop-blur-sm text-[#FAF8F4] text-[10px] font-bold">
                              {art.number}
                            </span>
                            <span className="absolute bottom-2 right-2 px-2 py-0.5 rounded-full bg-[#5C2C35] border border-[#C5A059]/60 text-[#FAF8F4] text-[9px] font-bold uppercase tracking-wider">
                              DÉBLOQUÉ
                            </span>
                          </div>
                          <h3 className="font-serif text-[16px] font-bold text-[#2B303A] leading-tight line-clamp-2">
                            {art.title}
                          </h3>
                          <p className="text-[11px] font-medium text-[#5F636B] mt-1 truncate">
                            {art.artist} · {art.year}
                          </p>
                        </div>

                        <div className="mt-2.5 pt-2 border-t border-[#EBE7E0] flex items-center justify-between text-[10.5px] font-semibold text-[#5C2C35]">
                          <span>Lire l'anecdote</span>
                          <span className="w-5 h-5 rounded-full bg-[#EBE7E0] text-[#2B303A] group-hover:bg-[#5C2C35] group-hover:text-[#FAF8F4] flex items-center justify-center transition-colors">
                            →
                          </span>
                        </div>
                      </article>
                    );
                  }

                  return (
                    <article
                      key={art.id}
                      onClick={() => setLockedArtwork(art)}
                      className="cursor-pointer bg-[#FAF8F4] border border-[#DCD5C9] rounded-2xl p-2.5 flex flex-col justify-between transition-all hover:border-[#A68246] active:scale-[0.98]"
                    >
                      <div>
                        <div className="relative w-full aspect-[4/3] rounded-xl overflow-hidden bg-[#2B303A] mb-2.5">
                          {art.imageUrl && (
                            <img
                              src={art.imageUrl}
                              alt="Mystère"
                              className="w-full h-full object-cover blur-[9px] scale-110 opacity-40 sepia"
                            />
                          )}
                          <div className="absolute inset-0 bg-[#2B303A]/45 flex flex-col items-center justify-center p-2 text-center">
                            <div className="w-8 h-8 rounded-full bg-[#FAF8F4]/12 backdrop-blur-md border border-[#C5A059]/45 flex items-center justify-center text-[#C5A059] mb-1">
                              <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2">
                                <rect x="3" y="11" width="18" height="11" rx="2" />
                                <path d="M7 11V7a5 5 0 0 1 10 0v4" />
                              </svg>
                            </div>
                            <span className="text-[10px] font-bold uppercase tracking-wider text-[#FAF8F4]/90">
                              À scanner
                            </span>
                          </div>
                          <span className="absolute top-2 left-2 px-2 py-0.5 rounded-md bg-[#FAF8F4]/15 backdrop-blur-sm text-[#FAF8F4] text-[10px] font-bold">
                            {art.number}
                          </span>
                        </div>
                        <h3 className="font-serif text-[15px] italic font-semibold text-[#5F636B] leading-tight">
                          Œuvre mystère
                        </h3>
                        <p className="text-[11px] font-semibold text-[#2B303A] mt-1 truncate">
                          {art.room || "Musée d'Orsay"}
                        </p>
                      </div>

                      <div className="mt-2.5 pt-2 border-t border-[#EBE7E0] flex items-center justify-between text-[10.5px] font-semibold text-[#5F636B]">
                        <span>Voir l'indice</span>
                        <span className="text-[#A68246] font-bold">?</span>
                      </div>
                    </article>
                  );
                })}
              </div>
            </section>
          )}

          {/* VUE 2 : SCANNER IA */}
          {activeTab === "scanner" && (
            <section className="px-4 pt-5">
              <header className="flex items-center justify-between mb-4">
                <div>
                  <span className="text-[10px] font-bold uppercase tracking-[0.14em] text-[#A68246]">
                    Reconnaissance visuelle
                  </span>
                  <h2 className="font-serif text-2xl font-bold text-[#2B303A]">Scanner une œuvre</h2>
                </div>
                <span className="px-2.5 py-1 rounded-full bg-[#2B303A] text-[#C5A059] border border-[#A68246]/50 text-[10px] font-bold tracking-wider">
                  OPTICAL IA
                </span>
              </header>

              {/* Viseur */}
              <div
                onClick={() => !isScanning && fileInputRef.current?.click()}
                className="cursor-pointer relative w-full aspect-[4/5] rounded-3xl bg-[#2B303A] overflow-hidden border border-[#A68246]/40 shadow-inner flex flex-col justify-between p-4 mb-4"
              >
                <div
                  className="absolute inset-0 opacity-45 pointer-events-none"
                  style={{ background: "radial-gradient(circle at 50% 45%, #434A57 0%, #1E2229 80%)" }}
                />

                <div className="relative z-10 flex items-center justify-between">
                  <span className="px-2.5 py-1 rounded-full bg-[#1E2229]/80 backdrop-blur-md border border-[#C5A059]/30 text-[11px] font-medium text-[#FAF8F4] flex items-center gap-1.5">
                    <span className={`w-2 h-2 rounded-full bg-[#C5A059] ${isScanning ? "animate-ping" : "animate-pulse"}`} />
                    {isScanning ? "Identification en cours..." : "Appuyez pour photographier ou importer"}
                  </span>
                  <span className="text-[10px] font-semibold tracking-wider text-[#C5A059] bg-[#1E2229]/75 border border-[#A68246]/30 px-2 py-0.5 rounded-md">
                    ORSAY-AI
                  </span>
                </div>

                {/* Cadre de visée */}
                <div className="relative z-10 my-auto mx-auto w-[78%] aspect-[4/3] flex items-center justify-center">
                  <div className="absolute top-0 left-0 w-7 h-7 border-t-[3px] border-l-[3px] border-[#C5A059] rounded-tl-xl" />
                  <div className="absolute top-0 right-0 w-7 h-7 border-t-[3px] border-r-[3px] border-[#C5A059] rounded-tr-xl" />
                  <div className="absolute bottom-0 left-0 w-7 h-7 border-b-[3px] border-l-[3px] border-[#C5A059] rounded-bl-xl" />
                  <div className="absolute bottom-0 right-0 w-7 h-7 border-b-[3px] border-r-[3px] border-[#C5A059] rounded-br-xl" />

                  <div className="scanner-laser absolute left-2 right-2 h-[2px] bg-[#C5A059] shadow-[0_0_12px_#C5A059]" />

                  {scanPreview ? (
                    <img
                      src={scanPreview}
                      alt="Aperçu"
                      className="w-[84%] h-[84%] object-cover rounded-xl border border-[#C5A059]/60 shadow-lg"
                    />
                  ) : (
                    <div className="text-center px-3 opacity-80">
                      <svg className="w-8 h-8 mx-auto text-[#C5A059] mb-1.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
                        <rect x="3" y="3" width="18" height="18" rx="3" />
                        <circle cx="8.5" cy="8.5" r="1.5" />
                        <path d="M21 15l-5-5L5 21" />
                      </svg>
                      <p className="text-[11px] text-[#FAF8F4] font-medium">
                        Caméra en direct ou photo de la galerie
                      </p>
                    </div>
                  )}
                </div>

                <div className="relative z-10 text-center">
                  <p className="text-[11px] text-[#FAF8F4]/85 bg-[#1E2229]/75 border border-white/10 backdrop-blur-sm px-3 py-1.5 rounded-xl inline-block">
                    Astuce : pas besoin de flash, l'IA reconnaît l'œuvre même de biais.
                  </p>
                </div>
              </div>

              {scanError && (
                <div className="mb-4 p-3 rounded-xl bg-[#5C2C35]/10 border border-[#5C2C35]/40 text-xs font-medium text-[#5C2C35] text-center">
                  {scanError}
                </div>
              )}

              <button
                onClick={() => fileInputRef.current?.click()}
                disabled={isScanning}
                className={`w-full py-3.5 rounded-2xl font-bold text-xs flex items-center justify-center gap-2 transition-all shadow-sm ${
                  isScanning
                    ? "bg-[#DCD5C9] text-[#5F636B] cursor-not-allowed"
                    : "bg-[#5C2C35] hover:bg-[#462027] text-[#FAF8F4] border border-[#A68246]/40 active:scale-[0.98]"
                }`}
              >
                <svg className="w-4 h-4 text-[#C5A059]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2">
                  <path d="M3 7V5a2 2 0 0 1 2-2h2M17 3h2a2 2 0 0 1 2 2v2M21 17v2a2 2 0 0 1-2 2h-2M7 21H5a2 2 0 0 1-2-2v-2" />
                  <circle cx="12" cy="12" r="3" />
                </svg>
                <span>{isScanning ? "Analyse Gemini en cours..." : "Prendre une photo ou choisir dans la galerie"}</span>
              </button>
            </section>
          )}

          {/* VUE 3 : QUÊTES & INDICES */}
          {activeTab === "quests" && (
            <section className="px-4 pt-5">
              <header className="mb-4">
                <span className="text-[10px] font-bold uppercase tracking-[0.14em] text-[#A68246]">
                  Parcours & Repérage
                </span>
                <h2 className="font-serif text-2xl font-bold text-[#2B303A]">Indices & Quêtes</h2>
                <p className="text-xs text-[#5F636B] mt-1">
                  Repérez les chefs-d'œuvre manquants grâce aux indices visuels.
                </p>
              </header>

              <div className="space-y-3">
                {artworks.map((art) => {
                  const isUnlocked = unlocked.includes(art.id);
                  return (
                    <div
                      key={art.id}
                      className="bg-[#FAF8F4] border border-[#DCD5C9] rounded-2xl p-4 shadow-[0_2px_8px_rgba(43,48,58,0.03)]"
                    >
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-xs font-bold px-2 py-0.5 rounded bg-[#EBE7E0] border border-[#DCD5C9] text-[#2B303A]">
                          {art.number}
                        </span>
                        {isUnlocked ? (
                          <span className="px-2.5 py-0.5 rounded-full bg-[#5C2C35] border border-[#C5A059]/50 text-[#FAF8F4] text-[10px] font-bold">
                            TROUVÉE
                          </span>
                        ) : (
                          <span className="px-2.5 py-0.5 rounded-full bg-[#2B303A] text-[#C5A059] text-[10px] font-bold">
                            À TROUVER
                          </span>
                        )}
                      </div>

                      <h3 className="font-serif text-lg font-bold text-[#2B303A]">
                        {isUnlocked ? art.title : "Indice : Œuvre mystère"}
                      </h3>
                      <p className="text-xs leading-relaxed text-[#5F636B] mt-1">{art.hint}</p>

                      <div className="mt-3 pt-3 border-t border-[#EBE7E0] flex justify-end">
                        {isUnlocked ? (
                          <button
                            onClick={() => setSelectedArtwork(art)}
                            className="px-3 py-1.5 rounded-xl bg-[#EBE7E0] hover:bg-[#2B303A] hover:text-[#FAF8F4] text-xs font-bold text-[#2B303A] transition-colors"
                          >
                            Ouvrir le cartel
                          </button>
                        ) : (
                          <button
                            onClick={() => {
                              setActiveTab("scanner");
                              setTimeout(() => fileInputRef.current?.click(), 150);
                            }}
                            className="px-3 py-1.5 rounded-xl bg-[#5C2C35] hover:bg-[#462027] text-xs font-bold text-[#FAF8F4] border border-[#A68246]/40 transition-colors"
                          >
                            Scanner cette œuvre
                          </button>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            </section>
          )}
        </main>

        {/* ==================== BARRE DE NAVIGATION BASSE ==================== */}
        <nav className="absolute bottom-0 inset-x-0 z-30 bg-[#FAF8F4]/95 backdrop-blur-md border-t border-[#DCD5C9] px-4 pt-2 pb-5 sm:pb-4">
          <div className="grid grid-cols-3 gap-2 items-center">
            {[
              { id: "artdex", label: "ArtDex" },
              { id: "scanner", label: "Scanner" },
              { id: "quests", label: "Quêtes" },
            ].map((tab) => {
              const active = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`flex flex-col items-center justify-center py-1.5 rounded-xl transition-all ${
                    active ? "text-[#2B303A]" : "text-[#5F636B]"
                  }`}
                >
                  <div
                    className={`px-4 py-1 rounded-full transition-all relative ${
                      active ? "bg-[#5C2C35] text-[#FAF8F4]" : "bg-transparent"
                    }`}
                  >
                    {tab.id === "artdex" && (
                      <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.1">
                        <rect x="3" y="3" width="7" height="7" rx="1.5" />
                        <rect x="14" y="3" width="7" height="7" rx="1.5" />
                        <rect x="3" y="14" width="7" height="7" rx="1.5" />
                        <rect x="14" y="14" width="7" height="7" rx="1.5" />
                      </svg>
                    )}
                    {tab.id === "scanner" && (
                      <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.1">
                        <path d="M3 7V5a2 2 0 0 1 2-2h2M17 3h2a2 2 0 0 1 2 2v2M21 17v2a2 2 0 0 1-2 2h-2M7 21H5a2 2 0 0 1-2-2v-2" />
                        <circle cx="12" cy="12" r="3.2" />
                      </svg>
                    )}
                    {tab.id === "quests" && (
                      <>
                        <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.1">
                          <circle cx="12" cy="12" r="9" />
                          <polygon points="16.24 7.76 14.12 14.12 7.76 16.24 9.88 9.88 16.24 7.76" />
                        </svg>
                        {remaining > 0 && (
                          <span className="absolute top-1 right-3 w-2 h-2 rounded-full bg-[#A68246] ring-2 ring-[#FAF8F4]" />
                        )}
                      </>
                    )}
                  </div>
                  <span className={`text-[11px] mt-1 ${active ? "font-bold" : "font-semibold"}`}>
                    {tab.label}
                  </span>
                </button>
              );
            })}
          </div>
        </nav>

        {/* ==================== FICHE DÉTAILLÉE (CARTEL + ANECDOTE) ==================== */}
        {selectedArtwork && (
          <div
            onClick={() => setSelectedArtwork(null)}
            className="absolute inset-0 z-40 bg-[#1E2229]/60 backdrop-blur-[2px] flex flex-col justify-end"
          >
            <div
              onClick={(e) => e.stopPropagation()}
              className="animate-sheet w-full h-[92%] bg-[#F4F1EA] rounded-t-[30px] border-t border-[#C5A059]/60 flex flex-col overflow-hidden shadow-2xl"
            >
              <div className="touch-none flex items-center justify-between px-5 pt-3 pb-2.5 bg-[#FAF8F4] border-b border-[#DCD5C9]">
                <span className="text-[11px] font-bold px-2.5 py-1 rounded-full bg-[#5C2C35] text-[#FAF8F4] border border-[#A68246]/40 tracking-wide">
                  {selectedArtwork.number} · DÉBLOQUÉ
                </span>
                <div className="w-10 h-1 rounded-full bg-[#CFC7B9]" />
                <button
                  onClick={() => setSelectedArtwork(null)}
                  className="w-8 h-8 rounded-full bg-[#EBE7E0] border border-[#DCD5C9] flex items-center justify-center text-[#2B303A] hover:bg-[#2B303A] hover:text-[#FAF8F4] transition-colors"
                >
                  ✕
                </button>
              </div>

              <div className="flex-1 overflow-y-auto no-scrollbar p-4 space-y-4 pb-10">
                <div className="bg-[#FAF8F4] border-2 border-[#A68246]/55 rounded-2xl p-2.5 shadow-sm">
                  <div className="w-full aspect-[4/3] rounded-xl overflow-hidden border border-[#DCD5C9]">
                    <img
                      src={selectedArtwork.imageUrl}
                      alt={selectedArtwork.title}
                      className="w-full h-full object-cover"
                    />
                  </div>
                </div>

                <div>
                  <h2 className="font-serif text-[26px] font-bold text-[#2B303A] leading-tight">
                    {selectedArtwork.title}
                  </h2>
                  <p className="text-sm font-medium text-[#5F636B] mt-0.5">
                    {selectedArtwork.artist} · {selectedArtwork.year}
                  </p>
                </div>

                {/* Ce qu'il faut voir */}
                <div className="bg-[#FAF8F4] border border-[#DCD5C9] rounded-2xl p-4">
                  <div className="flex items-center gap-2 mb-2">
                    <span className="w-2 h-2 rounded-full bg-[#A68246]" />
                    <h3 className="text-xs font-bold uppercase tracking-[0.12em] text-[#2B303A]">
                      Ce qu'il faut voir
                    </h3>
                  </div>
                  <p className="text-[14px] leading-relaxed text-[#2B303A]">
                    {selectedArtwork.description}
                  </p>
                </div>

                {/* L'Anecdote Insolite */}
                {selectedArtwork.anecdote && (
                  <div className="bg-[#2B303A] text-[#FAF8F4] rounded-2xl p-4 border border-[#A68246]/60 shadow-sm">
                    <div className="flex items-center justify-between mb-2.5">
                      <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-[#5C2C35] border border-[#C5A059]/60 text-[#FAF8F4] text-[10px] font-bold uppercase tracking-wider">
                        ⚡ L'Anecdote Insolite
                      </span>
                      <span className="text-[11px] text-[#C5A059] font-serif italic">Coulisses d'Orsay</span>
                    </div>
                    <p className="text-[13.5px] leading-relaxed text-[#FAF8F4]/90">
                      {selectedArtwork.anecdote}
                    </p>
                  </div>
                )}
              </div>
            </div>
          </div>
        )}

        {/* ==================== MODALE INDICE (VERROUILLÉE) ==================== */}
        {lockedArtwork && (
          <div
            onClick={() => setLockedArtwork(null)}
            className="absolute inset-0 z-40 bg-[#1E2229]/60 backdrop-blur-[2px] flex items-center justify-center p-5"
          >
            <div
              onClick={(e) => e.stopPropagation()}
              className="animate-pop w-full bg-[#FAF8F4] border border-[#A68246]/60 rounded-3xl p-5 shadow-xl"
            >
              <div className="flex items-center justify-between mb-3">
                <span className="text-xs font-bold px-2.5 py-1 rounded-full bg-[#EBE7E0] border border-[#DCD5C9] text-[#2B303A]">
                  {lockedArtwork.number} · VERROUILLÉE
                </span>
                <button
                  onClick={() => setLockedArtwork(null)}
                  className="w-7 h-7 rounded-full bg-[#EBE7E0] flex items-center justify-center text-[#2B303A]"
                >
                  ✕
                </button>
              </div>

              <h3 className="font-serif text-xl font-bold text-[#2B303A] mb-3">Œuvre à découvrir</h3>

              <div className="bg-[#F4F1EA] border border-[#DCD5C9] rounded-2xl p-3.5 mb-4">
                <span className="text-[10px] font-bold uppercase tracking-wider text-[#A68246] block mb-1">
                  Indice de repérage
                </span>
                <p className="text-xs leading-relaxed text-[#2B303A]">{lockedArtwork.hint}</p>
              </div>

              <button
                onClick={() => {
                  setLockedArtwork(null);
                  setActiveTab("scanner");
                  setTimeout(() => fileInputRef.current?.click(), 150);
                }}
                className="w-full py-3 rounded-xl bg-[#5C2C35] hover:bg-[#462027] text-[#FAF8F4] border border-[#A68246]/40 font-bold text-xs flex items-center justify-center gap-2 transition-colors"
              >
                <span>Scanner cette œuvre maintenant</span>
              </button>
            </div>
          </div>
        )}

        {/* ==================== TOAST DE CÉLÉBRATION ==================== */}
        {toast && (
          <div className="absolute top-6 inset-x-4 z-50 pointer-events-none">
            <div className="animate-pop bg-[#2B303A] text-[#FAF8F4] px-4 py-3 rounded-2xl shadow-lg border border-[#C5A059] flex items-center gap-3">
              <div className="w-8 h-8 rounded-xl bg-[#5C2C35] border border-[#C5A059]/60 text-[#C5A059] flex items-center justify-center shrink-0 font-bold text-sm">
                ✓
              </div>
              <div className="min-w-0">
                <p className="text-xs font-bold text-[#C5A059] truncate">{toast.title}</p>
                <p className="text-xs text-[#FAF8F4]/90 truncate">{toast.subtitle}</p>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}