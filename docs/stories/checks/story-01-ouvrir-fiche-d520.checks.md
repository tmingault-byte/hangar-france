# Vérifications de la story « Ouvrir la fiche D.520 »

Les tests navigateur démarrent le serveur Python et pilotent Chrome via son protocole de débogage. Les tests de règles appellent les modules de production.

## Commandes

$ node --test maestro/tests/story-01-ouvrir-fiche-d520.navigateur.test.mjs
$ node --test maestro/tests/story-01-ouvrir-fiche-d520.regles.test.mjs

## Observable

- Au premier lancement, Aviation militaire ouvre le hangar. Calculatrices, Synthétiseurs, Consoles de jeux et Ordinateurs sont visibles et indisponibles. L’essai des quatre entrées laisse Collection vide.  
  Ne doit pas : enregistrer de statut pour une variante.  
  Vérifié par : `maestro/tests/story-01-ouvrir-fiche-d520.navigateur.test.mjs` : test « seule Aviation militaire ouvre le hangar », lancé par `$ node --test maestro/tests/story-01-ouvrir-fiche-d520.navigateur.test.mjs`

- Chercher « d 520 », puis l’identifiant wiki, donne une seule carte D.520 à chaque essai. Ouvrir la carte affiche l’image, le rang, les BR AB/RB/SB, les points de recherche, 22 000 SL et le lien wiki daté du lot.  
  Ne doit pas : ouvrir la fiche d’une autre variante.  
  Vérifié par : `maestro/tests/story-01-ouvrir-fiche-d520.navigateur.test.mjs` : test « la recherche ouvre la fiche exacte du D.520 », lancé par `$ node --test maestro/tests/story-01-ouvrir-fiche-d520.navigateur.test.mjs`

- La recherche associe à une même fiche les écritures avec ou sans accents, séparateurs ou majuscules, ainsi que l’identifiant wiki. Les résultats contiennent au plus une carte par identifiant.  
  Ne doit pas : résoudre la recherche du D.520 vers une autre variante.  
  Vérifié par : `maestro/tests/story-01-ouvrir-fiche-d520.regles.test.mjs` : test « la recherche normalise le nom sans changer l’identité », lancé par `$ node --test maestro/tests/story-01-ouvrir-fiche-d520.regles.test.mjs`

- Sans accès Internet dès le premier lancement, avec le serveur local en marche et l’image distante en échec, la fiche D.520 affiche la vignette de secours, les données embarquées et le lien wiki.  
  Ne doit pas : effacer le lien wiki.  
  Vérifié par : `maestro/tests/story-01-ouvrir-fiche-d520.navigateur.test.mjs` : test « la fiche garde ses données et son lien sans Internet », lancé par `$ node --test maestro/tests/story-01-ouvrir-fiche-d520.navigateur.test.mjs`

- Une fiche avec un champ absent l’indique à côté du champ. Quand la source documente un autre mode d’obtention, la fiche le présente avec ses données d’achat.  
  Ne doit pas : ouvrir la fiche d’une autre variante.  
  Vérifié par : `maestro/tests/story-01-ouvrir-fiche-d520.navigateur.test.mjs` : test « la fiche explique les données absentes et les autres modes d’obtention », lancé par `$ node --test maestro/tests/story-01-ouvrir-fiche-d520.navigateur.test.mjs`
