# Vérifications de la story « Utiliser le hangar avec assistance »

## Commandes

$ node --test maestro/tests/story-19-utiliser-hangar-assistance.navigateur.test.mjs

## Observable

- Avec le texte à 200 %, chercher le D.520, le passer en Wishlist et ouvrir Collection laisse les commandes nommées dans l’arbre d’accessibilité. Le statut apparaît en texte, le total de 22 000 SL est lisible en entier et le lien wiki demeure visible et accessible.  
  Ne doit pas : masquer le lien wiki quand le texte grandit.  
  Vérifié par : `maestro/tests/story-19-utiliser-hangar-assistance.navigateur.test.mjs` : test « le parcours D.520 reste lisible et nommé à deux cents pour cent », lancé par `$ node --test maestro/tests/story-19-utiliser-hangar-assistance.navigateur.test.mjs`

- Les cibles interactives du parcours mesurent au moins 44 points et le contraste des textes courants atteint 4,5:1. Le lien wiki reste visible et utilisable après agrandissement du texte.  
  Ne doit pas : masquer le lien wiki quand le texte grandit.  
  Vérifié par : `maestro/tests/story-19-utiliser-hangar-assistance.navigateur.test.mjs` : test « les cibles et les textes respectent les seuils du parcours D.520 », lancé par `$ node --test maestro/tests/story-19-utiliser-hangar-assistance.navigateur.test.mjs`

- Le lecteur d’écran annonce les commandes, le statut Wishlist, le total de 22 000 SL et le lien wiki lors du parcours avec le texte à 200 %.  
  Ne doit pas : masquer le lien wiki quand le texte grandit.  
  Vérifié par : à l’écran, activer le lecteur d’écran, chercher D.520, ouvrir son lien wiki, revenir à la fiche, choisir Wishlist puis écouter le total dans Collection
