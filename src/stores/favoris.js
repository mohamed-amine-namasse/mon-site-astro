import { atom } from "nanostores";

export const $favoris = atom([]);

export function toggleFavori(id) {
  const numId = Number(id);
  const actuels = $favoris.get().map(Number);

  if (actuels.includes(numId)) {
    $favoris.set(actuels.filter((item) => item !== numId));
  } else {
    $favoris.set([...actuels, numId]);
  }
}
