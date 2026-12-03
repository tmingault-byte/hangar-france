# Parcours A · Bionic et Expo Web

Générer le code avec Gemma dans Bionic et utiliser le catalogue local
commun. Le premier essai couvre la recherche, la fiche D.520 et la wishlist
persistante. Conserver le code généré et consigner les essais dans le navigateur.

## Premier écran généré par Bionic

Gemma 4 12B QAT a produit `App.js` en local. Il importe le catalogue commun
et affiche les cartes, la recherche et les prix en Silver Lions. Le point
d’entrée Expo et la configuration Metro ont été ajoutés lors de l’intégration.

Depuis `lm-studio-expo/`, installe les dépendances avec `npm install` puis
démarre la webapp avec `npm start`. Pour compiler les fichiers web statiques,
utilise `npm run build`. Cet incrément inclut le catalogue, la recherche et
la fiche détaillée. La wishlist reste à implémenter.
