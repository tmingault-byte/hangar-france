# Produire un lot par modèle

Status: Draft
Epic: Suivre un avion

En tant que responsable du catalogue,  
Je veux construire un lot avec le script Python puis l’ouvrir dans le hangar,  
Afin de contrôler les fiches produites à partir des sources.

## Critères d’acceptation

Étant donné un modèle et des relevés avec virgule décimale, point et espaces de groupement ordinaires ou insécables.  
Quand je lance le script avec ce modèle, importe son JSON et ouvre une fiche.  
Alors les nombres valides se lisent sur la fiche et sa source reste consultable. Un relevé avec un nombre ambigu déclenche un refus explicite.  
Ne doit pas : écraser le dernier lot exploitable si la collecte échoue.  
Vérifié par : exécuter le script selon son aide, comparer le JSON aux relevés et vérifier la fiche après import.

## Contexte embarqué

`build_collection.py`, `templates/` et import. Le modèle sélectionne les champs. Garder le contrat et l’ordre des clés du PRD, les textes d’origine et la provenance datée par fiche.

## Existant

`build_collection.py` et `templates/` servent de point de départ pour la collecte par modèle.
