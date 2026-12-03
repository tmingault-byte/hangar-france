# Vérifications de la story « Suivre la progression du D.520 »

Les tests navigateur démarrent le serveur Python et pilotent Chrome via son protocole de débogage. Les tests de règles appellent les modules de production.

## Commandes

$ node --test maestro/tests/story-02-suivre-progression-d520.navigateur.test.mjs
$ node --test maestro/tests/story-02-suivre-progression-d520.regles.test.mjs

## Observable

- Sur un profil neuf, le D.520 affiche Non suivi. Confirmer Wishlist affiche 22 000 SL dans Collection. Confirmer Débloqué deux fois, fermer puis rouvrir le navigateur avec le même profil laisse 0 SL et un seul D.520 débloqué.  
  Ne doit pas : modifier le favori du D.520.  
  Vérifié par : `maestro/tests/story-02-suivre-progression-d520.navigateur.test.mjs` : test « Collection retrouve le D.520 débloqué après réouverture », lancé par `$ node --test maestro/tests/story-02-suivre-progression-d520.navigateur.test.mjs`

- Confirmer Non suivi pour un D.520 débloqué le retire des deux listes. Après relance, sa fiche affiche Non suivi et garde ses notes.  
  Ne doit pas : effacer ses notes.  
  Vérifié par : `maestro/tests/story-02-suivre-progression-d520.navigateur.test.mjs` : test « la fiche reste annotée après le retour à Non suivi », lancé par `$ node --test maestro/tests/story-02-suivre-progression-d520.navigateur.test.mjs`

- Deux confirmations identiques écrivent le même état courant par profil et identifiant, sans historique ni date de déblocage rétroactive. Le suivi du D.520 reste distinct sur un autre profil.  
  Ne doit pas : modifier le favori du D.520.  
  Vérifié par : `maestro/tests/story-02-suivre-progression-d520.regles.test.mjs` : test « un statut confirmé remplace l’état courant du seul profil », lancé par `$ node --test maestro/tests/story-02-suivre-progression-d520.regles.test.mjs`
