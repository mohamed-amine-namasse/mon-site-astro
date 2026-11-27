import { Search, BarChart } from "lucide-react";
export default function SearchBar({
  recherche,
  onRechercheChange,
  categorie,
  onCategorieChange,
  categories = [],
}) {
  return (
    <div className="flex flex-col sm:flex-row gap-2">
      <div className="flex items-center">
        <Search className="w-4 h-4 text-slate-500" />
      </div>

      <input
        id="champ-recherche"
        type="text"
        value={recherche}
        onChange={(e) => onRechercheChange(e.target.value)}
        placeholder="Rechercher un produit..."
        className="flex-1 px-3 py-2 border border-slate-300 rounded text-sm bg-white"
      />
      <div className="flex items-center">
        <BarChart className="w-4 h-4 text-slate-500" />
      </div>
      <select
        id="filtre-categorie"
        value={categorie}
        onChange={(e) => onCategorieChange(e.target.value)}
        className="px-3 py-2 border border-slate-300 rounded text-sm bg-white"
      >
        <option value="TOUTES">Toutes les catégories</option>
        {categories.map((cat) => (
          <option key={cat} value={cat}>
            {cat}
          </option>
        ))}
      </select>
    </div>
  );
}
