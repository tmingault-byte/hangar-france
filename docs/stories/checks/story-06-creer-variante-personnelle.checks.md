# Vérifications de la story « Créer une variante personnelle »

Les tests navigateur démarrent le serveur Python et pilotent Chrome via son protocole de débogage. Les tests de règles appellent les modules de production.

## Commandes

$ node --test maestro/tests/story-06-creer-variante-personnelle.navigateur.test.mjs
$ node --test maestro/tests/story-06-creer-variante-personnelle.regles.test.mjs

## Observable

- Envoyer le formulaire sans nom affiche la demande de saisir un nom. Envoyer ensuite un nom, une photo et des notes, puis rejouer le même envoi, laisse une seule fiche personnelle après réouverture. Elle garde sa photo et ses notes à côté de la fiche officielle homonyme.  
  Ne doit pas : modifier une fiche officielle homonyme.  
  Vérifié par : `maestro/tests/story-06-creer-variante-personnelle.navigateur.test.mjs` : test « le formulaire refuse le nom vide puis retrouve une seule fiche personnelle », lancé par `$ node --test maestro/tests/story-06-creer-variante-personnelle.navigateur.test.mjs`

- La création exige un nom et accepte une photo et des notes facultatives. Rejouer le même identifiant personnel produit une seule fiche. Une nouvelle création homonyme reçoit son propre identifiant, distinct de celui du wiki.  
  Ne doit pas : modifier une fiche officielle homonyme.  
  Vérifié par : `maestro/tests/story-06-creer-variante-personnelle.regles.test.mjs` : test « la création valide le nom et distingue les homonymes des envois rejoués », lancé par `$ node --test maestro/tests/story-06-creer-variante-personnelle.regles.test.mjs`
