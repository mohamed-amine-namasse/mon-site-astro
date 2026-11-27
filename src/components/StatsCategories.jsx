export default function StatsCategories({ items = [] }) {
  const total = items.length;

  // le cas total === 0 pour éviter NaN% (0 / 0)
  if (total === 0) {
    return (
      <div className="p-4 my-4 bg-white border border-slate-200 rounded-lg text-sm text-slate-500">
        Aucun article affiché (Total : 0)
      </div>
    );
  }

  // Regrouper les articles visibles par category
  const compteurs = items.reduce((acc, item) => {
    const cat = item.category || "Sans catégorie";
    acc[cat] = (acc[cat] || 0) + 1;
    return acc;
  }, {});

  return (
    <div className="p-4 my-4 bg-white border border-slate-200 rounded-lg space-y-3">
      <div className="flex justify-between items-center border-b pb-2">
        <h2 className="text-sm font-semibold text-slate-700">
          Répartition par catégorie
        </h2>
        <span className="text-xs font-medium bg-slate-100 text-slate-700 px-2 py-1 rounded">
          Total : {total} article{total > 1 ? "s" : ""}
        </span>
      </div>

      <div className="space-y-2">
        {Object.entries(compteurs).map(([categorie, nb]) => {
          const pct = Math.round((nb / total) * 100);
          return (
            <div key={categorie} className="text-xs">
              <div className="flex justify-between mb-1">
                <span className="font-medium capitalize text-slate-700">
                  {categorie}
                </span>
                <span className="text-slate-500">
                  {nb} ({pct}%)
                </span>
              </div>
              <div className="h-2 bg-slate-200 rounded overflow-hidden">
                <div
                  className="h-2 bg-sky-700 rounded transition-all duration-300"
                  style={{ width: `${pct}%` }}
                />
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
