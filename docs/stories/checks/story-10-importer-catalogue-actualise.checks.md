# Vérifications de la story « Importer un catalogue actualisé »

## Commandes

$ node --test maestro/tests/story-10-importer-catalogue-actualise.navigateur.test.mjs
$ node --test maestro/tests/story-10-importer-catalogue-actualise.regles.test.mjs

## Observable

- Quand un lot retire le D.520 de la Wishlist, il disparaît du hangar, du total et d’une publication créée après l’import. Un lot plus récent le réintroduit avec ses notes, son favori, son statut et son nouveau prix dans le total. La publication antérieure garde son contenu après rechargement.  
  Ne doit pas : modifier une copie déjà publiée.  
  Vérifié par : `maestro/tests/story-10-importer-catalogue-actualise.navigateur.test.mjs` : test « le hangar retrouve le suivi et le total applique le nouveau prix », lancé par `$ node --test maestro/tests/story-10-importer-catalogue-actualise.navigateur.test.mjs`

- Rejouer le lot actif garde la version affichée. Un lot ancien, divergent sous la même version, avec doublon, encodage ou identifiant invalide affiche son motif de refus. Un lot valide plus récent avec BOM affiche « Sans tarif SL » pour un prix null.  
  Ne doit pas : effacer les données personnelles lors du refus.  
  Vérifié par : `maestro/tests/story-10-importer-catalogue-actualise.navigateur.test.mjs` : test « l’import affiche les refus et ouvre le lot valide avec BOM », lancé par `$ node --test maestro/tests/story-10-importer-catalogue-actualise.navigateur.test.mjs`

- La validation compare la date puis la révision numérique, accepte l’UTF-8 avec ou sans BOM et conserve les valeurs nulles. Elle refuse les octets invalides, les doublons, les identifiants non canoniques ou divergents de l’URL, les types et dates invalides, les lots anciens et les contenus divergents sous une même version. Le rejeu identique laisse le lot actif en place.  
  Ne doit pas : effacer les données personnelles lors du refus.  
  Vérifié par : `maestro/tests/story-10-importer-catalogue-actualise.regles.test.mjs` : test « la validation protège le lot actif et les données personnelles », lancé par `$ node --test maestro/tests/story-10-importer-catalogue-actualise.regles.test.mjs`
