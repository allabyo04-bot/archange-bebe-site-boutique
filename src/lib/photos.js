// Version allégée d'une photo hébergée sur Cloudinary : largeur limitée (sans recadrage),
// qualité et format automatiques. Sans cela, chaque visiteur télécharge la photo d'origine
// (plusieurs Mo) — c'est ce qui avait fait dépasser le quota de bande passante Cloudinary.
// Une URL qui n'est pas Cloudinary est renvoyée telle quelle.
export function urlOptimisee(url, largeur = 600) {
  if (!url) return url;
  const repere = '/image/upload/';
  if (!url.includes('res.cloudinary.com') || !url.includes(repere)) return url;
  return url.replace(repere, `${repere}w_${largeur},c_limit,q_auto,f_auto/`);
}
