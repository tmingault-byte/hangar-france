# Vérifications de la story « Publier sa collection par lien »

Les tests navigateur démarrent le serveur Python et pilotent Chrome via son protocole de débogage. Les tests de règles appellent les modules de production. Le test HTTP démarre le serveur et appelle les routes publiques dans une session distincte.

## Commandes

$ node --test maestro/tests/story-08-publier-collection-lien.navigateur.test.mjs
$ python3 -m unittest maestro/tests/test_story_08_partage_http.py
$ node --test maestro/tests/story-08-publier-collection-lien.regles.test.mjs

## Observable

- Depuis Collection, publier des envies et des avions débloqués ouvre une liste publique datée dans une session anonyme. Elle affiche les statuts publiés dans l’ordre du hangar. La liste garde ces statuts après une modification locale, même après rechargement du lien.  
  Ne doit pas : divulguer les notes privées.  
  Vérifié par : `maestro/tests/story-08-publier-collection-lien.navigateur.test.mjs` : test « la publication ouvre une copie datée dans une session anonyme », lancé par `$ node --test maestro/tests/story-08-publier-collection-lien.navigateur.test.mjs`

- Publier comme propriétaire puis consulter le lien par HTTP sans session renvoie la copie avec les statuts et les champs publics validés, sans notes ni photo personnelle. Une écriture sans authentification du propriétaire est refusée et la copie publique reste accessible.  
  Ne doit pas : divulguer les notes privées.  
  Vérifié par : `maestro/tests/test_story_08_partage_http.py` : test « test_le_lien_public_exclut_les_donnees_privees_et_protege_les_ecritures », lancé par `$ python3 -m unittest maestro/tests/test_story_08_partage_http.py`

- Construire une copie à partir d’une fiche personnelle ne garde que ses champs publics validés. Modifier ensuite le statut de la fiche privée laisse la copie avec le statut publié.  
  Ne doit pas : divulguer les notes privées.  
  Vérifié par : `maestro/tests/story-08-publier-collection-lien.regles.test.mjs` : test « la copie publique conserve le statut publié et sélectionne les champs autorisés », lancé par `$ node --test maestro/tests/story-08-publier-collection-lien.regles.test.mjs`
