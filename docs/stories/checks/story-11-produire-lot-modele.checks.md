# Vérifications de la story « Produire un lot par modèle »

## Commandes

$ node --test maestro/tests/story-11-produire-lot-modele.navigateur.test.mjs
$ python3 -m unittest maestro/tests/test_story_11_collecte.py

## Observable

- Après import du JSON de collecte, ouvrir une fiche affiche les nombres attendus et son lien source daté. Si une collecte suivante refuse un nombre ambigu, le dernier lot exploitable reste importable.  
  Ne doit pas : écraser le dernier lot exploitable si la collecte échoue.  
  Vérifié par : `maestro/tests/story-11-produire-lot-modele.navigateur.test.mjs` : test « le hangar ouvre la fiche produite avec ses valeurs et sa provenance », lancé par `$ node --test maestro/tests/story-11-produire-lot-modele.navigateur.test.mjs`

- Le collecteur applique les champs du modèle et conserve les textes, la provenance datée et l’ordre des clés du PRD. Il convertit les nombres avec virgule, point ou groupements valides par espace ordinaire ou insécable. Un nombre ambigu produit un refus explicite et laisse la sortie précédente intacte.  
  Ne doit pas : écraser le dernier lot exploitable si la collecte échoue.  
  Vérifié par : `maestro/tests/test_story_11_collecte.py` : test « test_le_collecteur_normalise_les_nombres_et_preserve_le_dernier_lot », lancé par `$ python3 -m unittest maestro/tests/test_story_11_collecte.py`
