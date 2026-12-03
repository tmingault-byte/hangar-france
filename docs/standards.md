# Conventions de développement

## Langages et style
- Ciblez Python 3.13 avec la bibliothèque standard, HTML5, CSS et les modules JavaScript ES2022 du navigateur.
- Indentez Python avec quatre espaces et le web avec deux. Nommez les fonctions Python en `snake_case` et celles de JavaScript en `camelCase`.
- Regroupez les règles de recherche, de tri et de calcul par usage. Réutilisez-les dans tous les écrans concernés.
- Rédigez les libellés, erreurs et consignes en français. Après un échec d’enregistrement, gardez la saisie et indiquez comment réessayer.

## Fichiers et lancement
- Placez le serveur dans `maestro/app.py`, les ressources web dans `maestro/web/` et les tests dans `maestro/tests/`.
- Lancez le serveur depuis la racine avec `python3 maestro/app.py` dès que « Socle web local » aura créé le point d’entrée. Écoutez sur la boucle locale et lisez `PORT` si la variable est fournie.
- Chargez le catalogue de référence depuis `data/hangar-france.json`. Faites évoluer la collecte dans `build_collection.py` et `templates/`.
- Consignez dans `maestro/README.md` les commandes, les dépendances, les vérifications, les limites, les écarts de présentation, les frais et les temps réels. Rangez les captures dans `maestro/captures/`.

## Tests
Tests : ceux que les contrats nomment, au minimum.
- Dès l’ajout de la suite Python, lancez depuis la racine `python3 -m unittest discover -s maestro/tests -p 'test_*.py'`.
- Pour les contrats d’interface, lancez le serveur local et rejouez les scénarios dans le navigateur. Consignez le résultat et l’environnement de chaque essai.

## Interdits
- Ne corrigez jamais un identifiant wiki. Refusez les doublons et les lots invalides avant activation, et gardez le suivi des variantes retirées.
- Ne remplacez jamais un `null` par zéro. Calculez la liste d’envies avec les prix d’achat en Silver Lions du lot actif, chaque identifiant distinct comptant une seule fois.
- N’envoyez jamais les notes ou photos personnelles au service de partage, ni les notes à la recherche de compléments. Publiez une liste explicite de champs autorisés.
- Ne stockez jamais la collection privée côté serveur et n’intégrez aucun secret aux ressources web. Gardez les unicités dans les clés ou contraintes et validez les écritures liées en une transaction.
