# Comparer les trois parcours mobiles

Status: Draft
Epic: Suivre un avion

En tant que responsable de l’exercice,  
Je veux exécuter le même parcours sur trois versions,  
Afin de comparer les résultats à données égales.

## Critères d’acceptation

Étant donné les trois parcours préparés avec le lot 2026-12-03.3.  
Quand j’effectue la recherche D.520, le changement de statut, les contrôles de tarifs et l’ouverture avec image indisponible sur chaque version.  
Alors je peux comparer les résultats à partir des commandes, dépendances, captures, frais, limites, exports et temps réels au premier parcours puis au dernier test.  
Ne doit pas : comptabiliser comme réussi un geste non exécuté.  
Vérifié par : rapprocher chaque résultat du compte rendu avec son essai et sa preuve dans le dossier du parcours.

## Contexte embarqué

`maestro/README.md`, `lm-studio-expo/README.md`, `base44/README.md`. Maestro : spec validée puis tests d’acceptation écrits avant implémentation. Expo : Expo Go ou Snack sur téléphone. No-code : Base44 ou Lovable avec export conservé. Consigner aussi les variantes de design par plateforme.
