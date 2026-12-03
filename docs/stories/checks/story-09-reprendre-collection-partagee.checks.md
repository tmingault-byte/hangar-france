# Vérifications de la story « Reprendre une collection partagée »

## Commandes

$ node --test maestro/tests/story-09-reprendre-collection-partagee.navigateur.test.mjs
$ node --test maestro/tests/story-09-reprendre-collection-partagee.regles.test.mjs

## Observable

- Depuis un lien actif, le destinataire reprend deux fois une liste qui contient une fiche manuelle et le D.520. Après réouverture, Collection affiche une seule copie manuelle et le D.520 reste Débloqué.  
  Ne doit pas : modifier la collection du propriétaire.  
  Vérifié par : `maestro/tests/story-09-reprendre-collection-partagee.navigateur.test.mjs` : test « le destinataire retrouve une seule copie et garde son D.520 débloqué », lancé par `$ node --test maestro/tests/story-09-reprendre-collection-partagee.navigateur.test.mjs`

- La reprise donne à la copie manuelle un identifiant personnel distinct de l’identifiant publié et réutilise la même correspondance au second import. Elle conserve le suivi déjà choisi par le destinataire.  
  Ne doit pas : modifier la collection du propriétaire.  
  Vérifié par : `maestro/tests/story-09-reprendre-collection-partagee.regles.test.mjs` : test « la reprise réutilise la correspondance et préserve le suivi existant », lancé par `$ node --test maestro/tests/story-09-reprendre-collection-partagee.regles.test.mjs`
