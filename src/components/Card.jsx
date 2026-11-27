import Badge from "./Badge.jsx";
import Button from "./Button.jsx";
import { Heart } from "lucide-react";
export default function Card({
  titre,
  categorie,
  prix,
  estFavori,
  onToggleFavori,
}) {
  return (
    <article className="p-4 bg-white border border-slate-300 rounded-md">
      <div className="flex items-center justify-between ">
        <h3 className="font-bold">{titre}</h3>
        <Badge variant="info">{categorie}</Badge>
      </div>
      <p>{prix} EUR</p>
      <Button
        variant={estFavori ? "primary" : "secondary"}
        onClick={onToggleFavori}
        className="inline-flex items-center gap-2"
      >
        <span className="inline-flex items-center gap-2">
          {!estFavori && <Heart className="w-4 h-4 shrink-0" />}
          <span>{estFavori ? "Retirer" : "Ajouter aux favoris"}</span>
        </span>
      </Button>
    </article>
  );
}
