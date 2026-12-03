# Vérifications de la story « Valider un complément sourcé »

Les tests navigateur démarrent le serveur Python et pilotent Chrome via son protocole de débogage. Les tests de règles appellent les modules de production.

## Commandes

$ node --test maestro/tests/story-07-valider-complement-source.navigateur.test.mjs
$ node --test maestro/tests/story-07-valider-complement-source.regles.test.mjs

## Observable

- Ouvrir une proposition de rang affiche sa source et une cause possible de l’absence de résultat initial. La fiche garde son rang initial jusqu’à la confirmation, puis affiche le rang proposé après les deux confirmations. Les notes restent présentes et la requête de recherche ne les transmet pas.  
  Ne doit pas : remplacer les notes saisies.  
  Vérifié par : `maestro/tests/story-07-valider-complement-source.navigateur.test.mjs` : test « la proposition sourcée attend la confirmation et garde les notes privées », lancé par `$ node --test maestro/tests/story-07-valider-complement-source.navigateur.test.mjs`

- Une recherche infructueuse laisse le brouillon intact. Si une variante officielle homonyme apparaît, le hangar ouvre deux fiches distinctes, chacune avec son identifiant et son propre état de favori.  
  Ne doit pas : rattacher le favori personnel à l’identifiant wiki.  
  Vérifié par : `maestro/tests/story-07-valider-complement-source.navigateur.test.mjs` : test « la recherche garde le brouillon et le hangar sépare les homonymes », lancé par `$ node --test maestro/tests/story-07-valider-complement-source.navigateur.test.mjs`

- Confirmer deux fois le même rang met à jour le seul champ validé et laisse les mêmes valeurs après le second envoi.  
  Ne doit pas : remplacer les notes saisies.  
  Vérifié par : `maestro/tests/story-07-valider-complement-source.regles.test.mjs` : test « la confirmation répétée conserve les notes de la fiche », lancé par `$ node --test maestro/tests/story-07-valider-complement-source.regles.test.mjs`
