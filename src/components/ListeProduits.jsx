import { useState, useEffect } from "react";
import Card from "./Card.jsx";
import StatsCategories from "./StatsCategories.jsx";
import { Loader2 } from "lucide-react";

export default function ListeProduits({
  recherche,
  categorie,
  favoris,
  onToggleFavori,
  onCategoriesLoaded,
}) {
  const [produits, setProduits] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const controller = new AbortController();

    async function chargerProduits() {
      try {
        setLoading(true);
        setError(null);

        const res = await fetch("https://dummyjson.com/products?limit=20", {
          signal: controller.signal,
        });

        if (!res.ok) throw new Error(`Erreur HTTP ${res.status}`);

        const json = await res.json();
        setProduits(json.products);

        // Extraire les catégories uniques et les envoyer à App.jsx
        const categoriesUniques = [
          ...new Set(json.products.map((p) => p.category)),
        ];
        onCategoriesLoaded(categoriesUniques);
      } catch (err) {
        if (err.name !== "AbortError") {
          setError(err.message);
        }
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      }
    }

    chargerProduits();
    return () => controller.abort();
  }, []);

  // 1. Affichage pendant le chargement

  if (loading) {
    return (
      <div className="flex items-center gap-2 my-6 text-slate-500">
        <Loader2 className="w-5 h-5 animate-spin text-blue-600" />
        <span>Chargement des produits...</span>
      </div>
    );
  }

  // 2. Affichage en cas d'erreur
  if (error !== null) {
    return (
      <div className="my-6 p-4 bg-red-50 border border-red-300 text-red-700 rounded">
        <strong>Impossible de charger les articles :</strong> {error}
      </div>
    );
  }

  // 3. Filtrage des produits selon les props reçues de App.jsx
  const produitsFiltres = produits.filter((produit) => {
    const matchTexte = produit.title
      .toLowerCase()
      .includes(recherche.toLowerCase());
    const matchCategorie =
      categorie === "TOUTES" ||
      categorie === "" ||
      produit.category === categorie;
    return matchTexte && matchCategorie;
  });

  // 4. Affichage de la grille de cartes
  return (
    <>
      <StatsCategories items={produitsFiltres} />
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-4">
        {produitsFiltres.map((produit) => (
          <Card
            key={produit.id}
            titre={produit.title}
            categorie={produit.category}
            prix={produit.price}
            estFavori={favoris.includes(produit.id)}
            onToggleFavori={() => onToggleFavori(produit.id)}
          />
        ))}
      </div>
    </>
  );
}
