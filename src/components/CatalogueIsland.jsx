import { useState } from "react";
import { useStore } from "@nanostores/react";
import { $favoris, toggleFavori } from "../stores/favoris.js";
import SearchBar from "./SearchBar.jsx";
import Badge from "./Badge.jsx";
import ListeProduits from "./ListeProduits.jsx";

export default function CatalogueIsland() {
  const [recherche, setRecherche] = useState("");
  const [categorie, setCategorie] = useState("TOUTES");
  const [categories, setCategories] = useState([]);

  const favoris = useStore($favoris);

  return (
    <div>
      <div className="flex justify-end mb-4">
        <Badge variant="success">{favoris.length} favori(s)</Badge>
      </div>

      <SearchBar
        recherche={recherche}
        onRechercheChange={setRecherche}
        onCategorieChange={setCategorie}
        categorie={categorie}
        categories={categories}
      />

      <ListeProduits
        recherche={recherche}
        categorie={categorie}
        favoris={favoris}
        onToggleFavori={toggleFavori}
        onCategoriesLoaded={setCategories}
      />
    </div>
  );
}
