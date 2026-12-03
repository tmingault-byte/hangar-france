# Parcours A · LM Studio et Expo

Générer le code avec Gemma dans LM Studio et utiliser le catalogue local
commun. Le premier essai couvre la recherche, la fiche D.520 et la wishlist
persistante. Conserver le code généré et consigner les essais Expo.

## Premier écran généré par Bionic

Gemma 4 12B QAT a produit `App.js` en local. Il importe le catalogue commun
et affiche les cartes, la recherche et les prix en Silver Lions. Le point
d’entrée Expo et la configuration Metro ont été ajoutés lors de l’intégration.

Depuis `lm-studio-expo/`, installe les dépendances avec `npm install` puis
démarre Expo avec `npm start`. Cet incrément couvre le catalogue et la
recherche. La fiche détaillée et la wishlist restent à implémenter.
