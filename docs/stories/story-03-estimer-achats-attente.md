# Estimer les achats en attente

Status: Approved
Epic: Suivre un avion

En tant que collectionneur,  
Je veux lire le prix et le total de ma liste d’envies,  
Afin de prévoir mes achats en SL.

## Critères d’acceptation

Étant donné une liste vide.  
Quand j’ajoute D.520, D.371 et D.371 H.S.9 à Wishlist.  
Alors le total affiche 22 000 SL et le compteur indique une fiche sans tarif. Le D.371 affiche Gratuit et le D.371 H.S.9 Sans tarif SL.  
Ne doit pas : modifier les statuts des avions hors liste d’envies.  
Vérifié par : ouvrir les trois fiches puis comparer le total, le compteur et la liste des avions débloqués.

## Contexte embarqué

Fiche et Collection. Somme exacte des prix d’achat courants en SL entiers pour les identifiants Wishlist distincts. Les prix JSON null alimentent le compteur séparé.
