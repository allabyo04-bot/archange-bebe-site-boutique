
// Photos hébergées sur le nouvel hébergement : chaque photo existe en 3 tailles fabriquées
// à l'envoi (…-400.webp, …-800.webp, …-1600.webp). L'URL enregistrée est celle de la plus
// grande ; on en déduit la plus petite taille qui suffit à l'affichage demandé.
const TAILLES_PHOTOS = [400, 800, 1600];
const MOTIF_PHOTO_VARIANTES = /-1600\.webp(\?.*)?$/;

function urlTailleSuffisante(url, largeur) {
  if (!MOTIF_PHOTO_VARIANTES.test(url)) return null;
  const taille = TAILLES_PHOTOS.find((t) => t >= largeur) || TAILLES_PHOTOS[TAILLES_PHOTOS.length - 1];
  return url.replace(MOTIF_PHOTO_VARIANTES, `-${taille}.webp`);
}

// Version allégée d'une photo hébergée sur Cloudinary : largeur limitée (sans recadrage),
// qualité et format automatiques. Sans cela, chaque visiteur télécharge la photo d'origine
// (plusieurs Mo) — c'est ce qui avait fait dépasser le quota de bande passante Cloudinary.
// Une URL qui n'est pas Cloudinary est renvoyée telle quelle.
export function urlOptimisee(url, largeur = 600) {
  if (!url) return url;
  const variante = urlTailleSuffisante(url, largeur);
  if (variante) return variante;
  const repere = '/image/upload/';
  if (!url.includes('res.cloudinary.com') || !url.includes(repere)) return url;
  return url.replace(repere, `${repere}w_${largeur},c_limit,q_auto,f_auto/`);
}
