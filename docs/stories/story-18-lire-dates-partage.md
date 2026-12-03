# Lire les dates du partage

Status: Draft
Epic: Qualité et exploitation

En tant que lecteur d’une collection,  
Je veux lire le jour de publication à Paris,  
Afin de situer la copie consultée.

## Critères d’acceptation

Étant donné des publications autour de minuit à Paris, dont une semaine de changement d’heure.  
Quand j’ouvre les liens depuis un appareil réglé sur un autre fuseau.  
Alors les dates suivent le jour parisien et le classement par semaine commence le lundi.  
Ne doit pas : décaler la date civile du relevé wiki sur une fiche.  
Vérifié par : comparer les jours attendus aux dates affichées et contrôler l’instant UTC stocké.

## Contexte embarqué

Lecteur de lien et dates générées par l’app. Stocker les instants en UTC, utiliser Europe/Paris pour le jour, minuit local pour la frontière et lundi pour le début de semaine.
