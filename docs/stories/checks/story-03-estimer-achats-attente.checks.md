# Vérifications de la story « Estimer les achats en attente »

Les tests navigateur démarrent le serveur Python et pilotent Chrome via son protocole de débogage. Les tests de règles appellent les modules de production.

## Commandes

$ node --test maestro/tests/story-03-estimer-achats-attente.navigateur.test.mjs
$ node --test maestro/tests/story-03-estimer-achats-attente.regles.test.mjs

## Observable

- Ajouter D.520, D.371 et D.371 H.S.9 à Wishlist affiche 22 000 SL et une fiche sans tarif. Le D.371 affiche Gratuit et le D.371 H.S.9 affiche Sans tarif SL. Un autre avion débloqué conserve son statut.  
  Ne doit pas : modifier les statuts des avions hors liste d’envies.  
  Vérifié par : `maestro/tests/story-03-estimer-achats-attente.navigateur.test.mjs` : test « Collection affiche le total et distingue Gratuit de Sans tarif SL », lancé par `$ node --test maestro/tests/story-03-estimer-achats-attente.navigateur.test.mjs`

- Le calcul additionne une fois le prix d’achat courant, en SL entiers, de chaque identifiant distinct en Wishlist. Pour D.520, D.371 et D.371 H.S.9, avec le D.520 répété et un autre avion débloqué, il renvoie 22 000 SL et un tarif manquant. Seul null incrémente le compteur.  
  Ne doit pas : modifier les statuts des avions hors liste d’envies.  
  Vérifié par : `maestro/tests/story-03-estimer-achats-attente.regles.test.mjs` : test « le total déduplique les identifiants et compte seulement les tarifs nuls », lancé par `$ node --test maestro/tests/story-03-estimer-achats-attente.regles.test.mjs`
