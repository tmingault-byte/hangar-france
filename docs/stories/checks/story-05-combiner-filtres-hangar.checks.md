# Vérifications de la story « Combiner les filtres du hangar »

Les tests navigateur démarrent le serveur Python et pilotent Chrome via son protocole de débogage. Les tests de règles appellent les modules de production.

## Commandes

$ node --test maestro/tests/story-05-combiner-filtres-hangar.navigateur.test.mjs
$ node --test maestro/tests/story-05-combiner-filtres-hangar.regles.test.mjs

## Observable

- Appliquer ensemble un rang, un statut et les favoris affiche uniquement les fiches qui satisfont les trois choix. Réinitialiser rend toutes les fiches accessibles dans l’ordre prévu, avec leurs favoris d’origine.  
  Ne doit pas : changer le favori d’une fiche filtrée.  
  Vérifié par : `maestro/tests/story-05-combiner-filtres-hangar.navigateur.test.mjs` : test « le hangar affiche l’intersection puis rétablit toutes les cartes », lancé par `$ node --test maestro/tests/story-05-combiner-filtres-hangar.navigateur.test.mjs`

- Sur un lot qui couvre les rangs I à IX, chaque rang sélectionné retient toutes les fiches de ce rang exact. Avec le statut et les favoris, le résultat ne contient que l’intersection.  
  Ne doit pas : changer le favori d’une fiche filtrée.  
  Vérifié par : `maestro/tests/story-05-combiner-filtres-hangar.regles.test.mjs` : test « les filtres retiennent le rang exact et intersectent les trois choix », lancé par `$ node --test maestro/tests/story-05-combiner-filtres-hangar.regles.test.mjs`

- Inverser le lot ne change pas l’ordre. Le tri compare le rang croissant, place les rangs absents en dernier, compare le nom sans casse ni accents, puis départage deux homonymes par identifiant exact.  
  Ne doit pas : changer le favori d’une fiche filtrée.  
  Vérifié par : `maestro/tests/story-05-combiner-filtres-hangar.regles.test.mjs` : test « le tri départage les homonymes indépendamment de l’ordre du lot », lancé par `$ node --test maestro/tests/story-05-combiner-filtres-hangar.regles.test.mjs`
