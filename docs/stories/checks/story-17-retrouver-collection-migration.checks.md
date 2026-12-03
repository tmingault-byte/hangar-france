# Vérifications de la story « Retrouver sa collection après migration »

## Commandes

$ node --test maestro/tests/story-17-retrouver-collection-migration.navigateur.test.mjs
$ node --test maestro/tests/story-17-retrouver-collection-migration.regles.test.mjs

## Observable

- Depuis une base privée d’une version précédente, une migration invalide laisse l’état précédent disponible au nouvel essai. Après migration valide, Collection et ses fiches retrouvent les mêmes identifiants, notes, statuts, favoris et champs manquants.  
  Ne doit pas : changer la version du catalogue pendant la migration privée.  
  Vérifié par : `maestro/tests/story-17-retrouver-collection-migration.navigateur.test.mjs` : test « Collection retrouve les fiches après le nouvel essai de migration », lancé par `$ node --test maestro/tests/story-17-retrouver-collection-migration.navigateur.test.mjs`

- Une migration qui échoue après une première écriture annule toute modification et conserve l’ancienne version privée. Une migration valide met à jour la version privée en une transaction et préserve les identifiants et valeurs manquantes. La version du catalogue reste identique dans les deux cas.  
  Ne doit pas : changer la version du catalogue pendant la migration privée.  
  Vérifié par : `maestro/tests/story-17-retrouver-collection-migration.regles.test.mjs` : test « la migration privée est atomique et indépendante du catalogue », lancé par `$ node --test maestro/tests/story-17-retrouver-collection-migration.regles.test.mjs`
