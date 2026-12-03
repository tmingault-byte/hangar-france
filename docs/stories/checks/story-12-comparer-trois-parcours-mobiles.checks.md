# Vérifications de la story « Comparer les trois parcours mobiles »

## Commandes

$ python3 -m unittest maestro/tests/test_story_12_comparatif.py

## Observable

- Les trois comptes rendus présentent côte à côte, pour le lot 2026-12-03.3, les résultats des mêmes gestes : chercher D.520, changer son statut et relancer, distinguer Gratuit de Sans tarif SL, puis ouvrir une fiche dont l’image manque. Chaque réussite renvoie à un essai exécuté et à une preuve dans son dossier.  
  Ne doit pas : comptabiliser comme réussi un geste non exécuté.  
  Vérifié par : `maestro/tests/test_story_12_comparatif.py` : test « test_les_trois_parcours_relient_chaque_reussite_a_une_preuve », lancé par `$ python3 -m unittest maestro/tests/test_story_12_comparatif.py`

- Les comptes rendus donnent les commandes, les dépendances, les captures, les frais, les limites, les exports ou leur état, les écarts de présentation et les temps réels au premier parcours puis au dernier test. Ils identifient le téléphone utilisé avec Expo Go ou Snack, l’export no-code et la validation de la spec Maestro suivie des tests écrits avant le code.  
  Ne doit pas : comptabiliser comme réussi un geste non exécuté.  
  Vérifié par : `maestro/tests/test_story_12_comparatif.py` : test « test_les_dossiers_documentent_les_conditions_et_les_resultats », lancé par `$ python3 -m unittest maestro/tests/test_story_12_comparatif.py`

- Les captures montrent la présentation de la fiche D.520 et de sa vignette de secours dans les trois parcours. Les écarts visibles correspondent aux écarts de présentation consignés.  
  Ne doit pas : comptabiliser comme réussi un geste non exécuté.  
  Vérifié par : à l’écran, refaire l’ouverture du D.520 avec l’image indisponible sur chaque version et comparer le rendu aux captures datées
