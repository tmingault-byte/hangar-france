# Vérifications de la story « Révoquer un lien de collection »

## Commandes

$ node --test maestro/tests/story-15-revoquer-lien-collection.navigateur.test.mjs
$ python3 -m unittest maestro/tests/test_story_15_partage_http.py

## Observable

- Depuis Collection, le propriétaire republie une liste modifiée. Une session anonyme voit la nouvelle liste à la même adresse. Après deux révocations, cette adresse refuse la lecture. La publication suivante fournit une nouvelle adresse qui s’ouvre, tandis que l’ancienne reste inaccessible. Le destinataire retrouve ses fiches reprises après rechargement.  
  Ne doit pas : retirer les fiches déjà reprises chez le destinataire.  
  Vérifié par : `maestro/tests/story-15-revoquer-lien-collection.navigateur.test.mjs` : test « le propriétaire met à jour puis retire son lien sans effacer les fiches reprises », lancé par `$ node --test maestro/tests/story-15-revoquer-lien-collection.navigateur.test.mjs`

- Une session anonyme ou un autre profil ne peut ni republier ni révoquer le partage. Le lien et sa copie restent accessibles après ces tentatives.  
  Ne doit pas : retirer les fiches déjà reprises chez le destinataire.  
  Vérifié par : `maestro/tests/test_story_15_partage_http.py` : test « test_le_serveur_reserve_la_revocation_au_proprietaire », lancé par `$ python3 -m unittest maestro/tests/test_story_15_partage_http.py`

- La première révocation coupe la lecture publique. Rejouer la révocation laisse le même état, puis la publication suivante crée un lien distinct sans réactiver le précédent.  
  Ne doit pas : retirer les fiches déjà reprises chez le destinataire.  
  Vérifié par : `maestro/tests/test_story_15_partage_http.py` : test « test_la_revocation_repetee_ne_change_pas_le_partage », lancé par `$ python3 -m unittest maestro/tests/test_story_15_partage_http.py`
