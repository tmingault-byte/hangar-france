# Vérifications de la story « Marquer un avion favori »

Les tests navigateur démarrent le serveur Python et pilotent Chrome via son protocole de débogage. Les tests de règles appellent les modules de production.

## Commandes

$ node --test maestro/tests/story-04-marquer-avion-favori.navigateur.test.mjs
$ node --test maestro/tests/story-04-marquer-avion-favori.regles.test.mjs

## Observable

- Un avion débloqué avec une note commence sans favori. Après deux confirmations du favori puis une réouverture, sa carte affiche le favori. Après retrait et nouvelle réouverture, elle affiche son retrait. La fiche reste débloquée et garde sa note.  
  Ne doit pas : modifier le statut Débloqué.  
  Vérifié par : `maestro/tests/story-04-marquer-avion-favori.navigateur.test.mjs` : test « la carte retrouve le favori puis son retrait après réouverture », lancé par `$ node --test maestro/tests/story-04-marquer-avion-favori.navigateur.test.mjs`

- Le favori est initialement désactivé et se conserve par profil et identifiant. Confirmer deux fois la même valeur laisse le même booléen et les mêmes notes. L’autre profil garde sa propre valeur.  
  Ne doit pas : modifier le statut Débloqué.  
  Vérifié par : `maestro/tests/story-04-marquer-avion-favori.regles.test.mjs` : test « le favori confirmé reste indépendant du statut et du profil voisin », lancé par `$ node --test maestro/tests/story-04-marquer-avion-favori.regles.test.mjs`
