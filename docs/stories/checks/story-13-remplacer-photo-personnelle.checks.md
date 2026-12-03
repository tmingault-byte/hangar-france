# Vérifications de la story « Remplacer une photo personnelle »

## Commandes

$ node --test maestro/tests/story-13-remplacer-photo-personnelle.navigateur.test.mjs
$ node --test maestro/tests/story-13-remplacer-photo-personnelle.regles.test.mjs

## Observable

- Après un échec simulé de remplacement, la fiche affiche encore l’ancienne photo. Après un nouvel essai réussi, elle affiche la nouvelle photo. Après confirmation du retrait, elle s’ouvre sans photo. Les notes restent lisibles à chaque étape.  
  Ne doit pas : effacer les notes de la fiche.  
  Vérifié par : `maestro/tests/story-13-remplacer-photo-personnelle.navigateur.test.mjs` : test « la fiche conserve sa photo après un échec puis affiche chaque changement confirmé », lancé par `$ node --test maestro/tests/story-13-remplacer-photo-personnelle.navigateur.test.mjs`

- Un échec d’enregistrement laisse l’ancienne photo et sa référence intactes. Un remplacement réussi supprime l’ancienne photo après validation de la nouvelle. Un retrait confirmé supprime la photo restante et sa référence.  
  Ne doit pas : effacer les notes de la fiche.  
  Vérifié par : `maestro/tests/story-13-remplacer-photo-personnelle.regles.test.mjs` : test « le stockage retire la photo précédente seulement après confirmation », lancé par `$ node --test maestro/tests/story-13-remplacer-photo-personnelle.regles.test.mjs`
