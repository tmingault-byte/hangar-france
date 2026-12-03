# Catalogue Hangar France

`hangar-france.json` est le catalogue de référence des trois versions de
l’exercice. Le catalogue contient 65 variantes de l’arbre France de War Thunder.
Le périmètre couvre les conceptions françaises, les programmes conjoints
Alpha Jet et Jaguar, ainsi que l’Aquilon assemblé sous licence en France.
Les variantes premium et d’événement présentes dans l’arbre sont incluses. Les données ont été relevées à
partir des fiches officielles dont les URL figurent dans chaque entrée.

## Utilisation par les trois projets

- **Expo / LM Studio** et **Maestro** embarquent une copie du JSON au build
  et chargent le tableau `aircraft`. L’app peut fonctionner hors ligne.
- **Base44 ou Lovable** importe le même JSON. Si l’app s’appuie sur une base
  interne, l’import met les lignes à jour par `id`.
- Chaque projet affiche ou consigne `catalogVersion`. Pour le comparatif,
  les trois versions sont testées avec la même valeur.
- Une fois sur GitHub, le dépôt reste la source commune. Pour rafraîchir le
  catalogue à distance, exposer uniquement le JSON sur une URL de lecture
  séparée du dépôt privé. Les apps pourront alors garder le dernier fichier
  valide en cache. Aucun jeton GitHub privé ne doit être intégré aux apps.

## Champs utiles

`id` reprend l’identifiant du véhicule dans l’URL du wiki. Les favoris,
statuts et notes vivent dans les données utilisateur de chaque app et sont
reliés via cet identifiant. Le catalogue peut ainsi être remplacé sans
effacer les collections.

`airBattleRating` contient les valeurs des modes aériens Arcade (`ab`),
Réaliste (`rb`) et Simulation (`sb`). Une valeur `null` signifie que le mode est absent de la fiche. `purchase.silverLions` correspond au
coût d’achat du véhicule. `0` indique « Gratuit ». `null` conserve l’absence
de tarif SL vérifié, notamment pour le D.371 H.S.9 premium. La wishlist
additionne les montants renseignés et affiche séparément les avions sans
tarif SL. `researchPoints` contient le coût de recherche en RP.

Chaque fiche contient son URL et la date du relevé. À chaque mise à jour des
données, changer `catalogVersion`. `schemaVersion` change uniquement si
la structure du JSON devient incompatible avec les lecteurs précédents.

`imageUrl` pointe vers le PNG de la fiche officielle sur le CDN de War Thunder.
La carte peut charger ce lien directement et afficher une vignette de secours
si l’image distante est indisponible. Le lien vers la fiche source reste
disponible dans `source.url`.
