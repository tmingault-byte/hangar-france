## L'essentiel
**Dedans**
- Trouver un avion, consulter sa fiche, le mettre dans la liste d’envies puis le marquer comme débloqué.
- Filtrer le hangar, garder ses favoris et voir combien coûtent les avions souhaités.
- Ajouter un avion à la main, avec une photo et des notes, puis vérifier les compléments proposés.
- Consulter un catalogue actualisé et publier une liste qu’un autre profil peut reprendre.
**Pas dedans**
- La publication des notes privées.
**Les règles**
- Un avion gratuit compte pour zéro. Un avion sans prix d’achat connu est compté à part.
- Les favoris et les statuts restent enregistrés après fermeture. Changer l’un ne change pas l’autre.
- Le hangar reste consultable sans connexion, avec une vignette de secours si la photo manque.
**À trancher avec toi**
Rien : toutes les décisions sont prises.

# Hangar France
Application mobile de cartes à collectionner pour les joueurs qui suivent les avions français de War Thunder. Le catalogue initial couvre 65 variantes, dont les programmes conjoints Alpha Jet et Jaguar, l’Aquilon assemblé sous licence, ainsi que les variantes premium et d’événement présentes dans l’arbre. Le lot comparatif est `2026-12-03.3`.

## Objectifs
- En moins de 60 secondes à partir du choix de collection, trouver le D.520, l’ajouter à la liste d’envies puis le déclarer débloqué. La réouverture de l’app confirme son statut.
- Afficher les 65 variantes du lot et retrouver sur chaque fiche le lien et la date du relevé. Restituer les valeurs absentes sur toutes les fiches concernées.
- Réutiliser une liste depuis un second profil. Vérifier que la liste et ses données échangées contiennent zéro note privée.

## Suivre un avion
- **Choisir l’aviation militaire.** Au premier lancement, seule Aviation militaire ouvre le hangar. Calculatrices, Synthétiseurs, Consoles de jeux et Ordinateurs restent visibles et indisponibles. Décision de l’utilisateur du 03/12/2026 : garder les autres collections visibles et concentrer l’essai sur le catalogue d’aviation commun.
- **Trouver une variante.** Rechercher par nom ou identifiant sans tenir compte de la casse, des accents ni des séparateurs du nom. Garder une seule carte par identifiant.
- **Lire la fiche.** Afficher le visuel, le rang, les indices de bataille aériens en Arcade, Réaliste et Simulation, les points de recherche, l’achat en Silver Lions (SL) et le lien wiki daté. Indiquer les autres modes d’obtention documentés par la source. Une donnée absente affiche un libellé explicite.
- **Suivre sa progression.** Choisir l’un des états « Non suivi », « Wishlist » (liste d’envies) ou « Débloqué ». Enregistrer le choix par identifiant et profil dès confirmation. Les fiches existantes sans statut commencent à « Non suivi ». Un changement remplace l’état courant sans créer d’historique ni dater rétroactivement le déblocage. Réappliquer la même valeur laisse la collection intacte.

Étant donné un nouveau profil et le catalogue embarqué.  
Quand la personne choisit Aviation militaire, cherche « D.520 » et ouvre sa fiche.  
Alors seule Aviation militaire ouvre une collection au démarrage. La fiche du D.520 affiche l’achat à 22 000 SL, les données de la fiche et le lien vers le relevé wiki.  
Ne doit pas : ouvrir une fiche d’une autre variante.  
Vérifié par : vérifier au premier lancement que les quatre autres catégories sont visibles et indisponibles, puis comparer la fiche à l’entrée D.520 du catalogue.

Étant donné le D.520 sans statut et une liste d’envies vide.  
Quand la personne ajoute le D.520 à la liste, confirme « Débloqué » deux fois puis ferme et rouvre l’app.  
Alors le total passe de 22 000 à 0 SL et la collection affiche un seul D.520 débloqué après réouverture.  
Ne doit pas : changer le favori du D.520.  
Vérifié par : observer le total à chaque changement et contrôler la carte et son favori après réouverture complète.

## Retrouver sa collection
- **Filtrer le hangar.** Combiner rang exact, statut et favoris par intersection. Un rang sélectionné inclut toutes les fiches de ce rang, de I à IX pour le lot initial. Remettre les filtres à zéro rend toutes les fiches accessibles.
- **Garder ses favoris.** Enregistrer le choix oui ou non dès confirmation, par profil et variante. Un profil sans valeur commence à non. Réappliquer le même choix laisse le statut et les notes intacts.
- **Estimer ses achats.** Afficher les avions débloqués et la liste d’envies dans Collection. Le total utilise les tarifs actuels, en SL entiers, sans conversion, répartition ni arrondi. Zéro affiche « Gratuit ». Un prix absent s’affiche « Sans tarif SL », contribue pour zéro au total et ajoute un au compteur séparé. Lors d’une actualisation, les prix en vigueur s’appliquent à toute la liste.

- **Ordre des cartes.** Dans le hangar, les résultats, la collection et les listes publiées, trier par rang croissant (rang absent en dernier), puis par nom sans tenir compte de la casse ni des accents, puis par identifiant exact. Cette dernière clé départage les homonymes quel que soit l’ordre du lot.

**Invariant.** Le total égale la somme exacte des coûts d’achat SL renseignés des identifiants distincts au statut Wishlist. Le compteur égale le nombre d’identifiants Wishlist au tarif nul au sens JSON (`null`).

Étant donné une liste vide et les fiches D.520, D.371 et D.371 H.S.9.  
Quand la personne ajoute ces trois fiches à sa liste d’envies.  
Alors elle lit 22 000 SL et un avion sans tarif. Le D.371 affiche « Gratuit ».  
Ne doit pas : ajouter le D.371 aux avions sans tarif SL.  
Vérifié par : ouvrir les trois fiches puis comparer leurs libellés, le total et le compteur dans Collection.

## Ajouter une variante
- **Créer une fiche personnelle.** Saisir un nom obligatoire de 1 à 120 caractères hors espaces de bord, une photo facultative de 5 Mio maximum et des notes facultatives de 2 000 caractères maximum. Les bornes sont inclusives et valent aussi en édition. L’app attribue un identifiant personnel distinct des identifiants wiki. Deux homonymes peuvent coexister. Chaque envoi rejoué avec le même identifiant crée au plus une fiche. La suppression retire la fiche et ses données personnelles liées, y compris le statut, le favori et la photo. Une seconde suppression est sans effet.
- **Vérifier des compléments.** Afficher chaque proposition avec sa source et la raison possible de l’absence de résultat initial. Aucun champ ne change avant validation explicite. Revalider la même proposition est sans effet. Une recherche infructueuse conserve la saisie. Si une variante officielle correspondante apparaît ensuite, afficher les deux fiches sans fusion automatique.

- **Remplacer une photo.** Supprimer l’ancienne photo après confirmation de l’enregistrement de la nouvelle ou du retrait. En cas d’échec, garder l’ancienne afin que la fiche reste intacte.

Étant donné une fiche personnelle avec des notes et une proposition sourcée pour son rang.  
Quand la personne ouvre la proposition, puis confirme deux fois le rang.  
Alors la fiche garde sa valeur initiale avant confirmation et affiche le rang proposé après confirmation.  
Ne doit pas : remplacer les notes saisies.  
Vérifié par : relever le rang et les notes avant ouverture, avant confirmation et après la seconde confirmation.

## Publier une collection
- **Partager une liste sur demande.** Enregistrer une copie datée des fiches de la liste d’envies et des avions débloqués, avec leur statut et les champs publics issus du catalogue. Pour un ajout manuel, inclure le nom et les données publiques validées, sans photo personnelle. Toute personne qui détient le lien non répertorié peut ouvrir la liste, même sans profil. Le propriétaire peut désactiver le lien. Décision de l’utilisateur du 03/12/2026 : partager la liste sans gérer d’invitations et pouvoir retirer l’accès à tout moment. Les changements privés prennent effet dans le partage à la prochaine publication explicite. Une republication remplace la copie au même lien. Une révocation répétée est sans effet. Republier après révocation crée un nouveau lien.
- **Reprendre une liste.** Ouvrir le lien depuis un autre profil et copier les entrées dans sa collection. Pour les entrées déjà suivies, conserver les choix du profil destinataire. Une entrée manuelle garde une correspondance avec son identifiant publié et reçoit un identifiant personnel chez le destinataire. Rejouer la reprise ne crée aucun doublon. Le retrait du partage coupe l’accès au lien, et chaque copie déjà reprise reste chez son destinataire.

Étant donné une liste du profil A avec une note privée et un profil B ayant déjà marqué le D.520 comme débloqué.  
Quand A publie sa liste, qu’une personne sans profil ouvre le lien, que B reprend deux fois la liste et qu’A désactive le lien.  
Alors le lien ouvre la liste même sans profil tant qu’il est actif, puis coupe l’accès. La réponse de partage exclut la note privée et B garde le statut du D.520 et ses entrées reprises.  
Ne doit pas : créer une deuxième fiche pour une entrée reprise.  
Vérifié par : ouvrir le lien sans profil avant et après désactivation, comparer les collections des profils A et B et contrôler les données de partage.

## Actualiser le catalogue
- **Charger un catalogue commun.** Embarquer `data/hangar-france.json` et consigner `catalogVersion`. Appliquer un remplacement complet après validation. Recharger un lot identique est sans effet. Refuser un lot plus ancien ou un contenu différent sous une version déjà chargée. Une entrée retirée disparaît du hangar, du total et des nouvelles publications. Ses données personnelles restent conservées et reviennent si le même identifiant réapparaît. Les copies déjà publiées restent datées.
- **Construire un catalogue par modèle.** Reprendre le script Python et ses modèles pour produire les fiches depuis les sources, en conservant la provenance par entrée. Le modèle sélectionne les champs à collecter, le contrat de sortie reste identique.

Le format JSON utilise, dans l’ordre du lot, `schemaVersion` (entier), `catalogVersion` (`AAAA-MM-JJ.révision`, comparaison date puis révision numérique), `id` (identifiant du catalogue) et `aircraft` (liste de fiches). Une fiche suit l’ordre `id`, `name`, `techTree`, `rank`, `role`, `airBattleRating` (`ab`, `rb`, `sb`, nombres ou `null`), `purchase` (`kind`, `silverLions`, entier positif ou nul, ou `null`), `researchPoints` (entier positif ou nul, ou `null`), `source` (`url`, `checkedOn`) et `imageUrl`. Les champs textuels conservent leurs valeurs d’origine. Un identifiant wiki doit respecter `[a-z0-9_]+` et correspondre au dernier segment de l’URL source. Valider sa forme canonique avant comparaison exacte, sans corriger la casse ni rogner le texte. Refuser tout lot qui répète un identifiant. `checkedOn` est une date civile du relevé au format AAAA-MM-JJ. Pour toute date générée par l’app, enregistrer l’instant en UTC et afficher le jour en Europe/Paris, avec minuit local comme frontière et lundi comme début de semaine, y compris lors des changements d’heure.

- **Lire les valeurs sources.** Accepter le JSON en UTF-8 avec ou sans marque d’encodage (BOM) initiale et refuser les octets invalides. Lors de la collecte de nombres sous forme de texte, retirer les espaces de bord, accepter le point ou la virgule comme séparateur décimal et les espaces ordinaires ou insécables entre groupes de trois chiffres. Rejeter les formes ambiguës et produire des nombres JSON, afin que le lecteur applique le même format quel que soit le relevé.

Étant donné un catalogue actif et un D.520 déjà suivi.  
Quand la personne charge un nouveau lot valide qui retire le D.520 puis un lot plus récent qui le réintroduit.  
Alors le D.520 disparaît du hangar puis revient avec son statut et son favori d’origine.  
Ne doit pas : effacer les notes personnelles liées à la variante pendant son absence.  
Vérifié par : charger successivement deux lots de démonstration datés, puis ouvrir le D.520 et comparer ses données personnelles aux valeurs initiales.

## Qualité et exploitation
Étant donné une première ouverture hors connexion et une illustration indisponible.  
Quand la personne ouvre le hangar puis la fiche du D.520.  
Alors la carte affiche une vignette de secours et la fiche affiche les données du catalogue embarqué.  
Ne doit pas : effacer le lien wiki de la fiche.  
Vérifié par : passer le téléphone en mode avion avant le premier lancement, ouvrir la fiche et vérifier la vignette, les données et le lien.

- **Vitesse et disponibilité.** Sur téléphone de référence avec les 65 fiches, écran Hangar utilisable en 2 s maximum à froid hors réseau et résultat de recherche en 200 ms maximum après saisie. Mesurer sur cinq essais et consigner le maximum et l’appareil. Une image indisponible déclenche la vignette de secours. Vérifier en mode avion au premier lancement avec le lot embarqué.
- **Stockage et reprise.** La collection privée reste sur l’appareil. Profil indique l’espace utilisé, le plafond de 100 Mio pour les données personnelles et le risque de perte à la désinstallation. Un quota plein ou un disque indisponible conserve l’état confirmé et la saisie à l’écran, signale l’échec et propose de réessayer après libération d’espace. Un lot ou une migration invalide conserve les données précédentes. Versionner le catalogue et les données personnelles séparément, migrer en une transaction et préserver les identifiants et les valeurs manquantes.
- **Écritures concurrentes et confidentialité.** Deux instances d’un même profil sur un appareil rechargent les données à la reprise et écrivent dans des transactions sérialisées. Refuser l’enregistrement d’une fiche modifiée depuis son ouverture et proposer de la recharger. Les appareils distincts ont des collections privées distinctes. Le service de partage authentifie le propriétaire pour écrire ou révoquer, contrôle le lien à chaque lecture et transmet uniquement les champs publics autorisés en HTTPS. Les notes ne partent ni au partage ni à la recherche de compléments. Aucun jeton privé dans l’app.
- **Capacité à un an.** Viser 200 variantes de catalogue et 100 fiches personnelles par profil, dans la limite de 100 Mio pour les données personnelles. Vérifier les mêmes plafonds de 2 s au démarrage et 200 ms en recherche sur ce lot, pour couvrir la croissance du hangar.
- **Garantie de cohérence.** Le stockage impose l’unicité par profil et identifiant de variante. Il vérifie la révision attendue dans la même opération qui écrit et avance cette révision, afin qu’une écriture concurrente ne puisse ni créer un doublon ni écraser un changement confirmé.

- **Accessibilité.** Cibles de 44 points au minimum, contraste d’au moins 4,5:1 pour les textes courants, état lisible sans couleur et champs et commandes nommés pour le lecteur d’écran. Vérifier le parcours D.520 avec le lecteur d’écran et à 200 % de taille de texte, y compris les statuts et le total.
- **Comparatif.** Tester le même lot sur les trois parcours. Consigner côté Maestro les commandes, dépendances, fonctions vérifiées, limites, écarts de présentation, captures, frais et temps réel jusqu’au premier parcours puis au dernier test. Valider ce PRD avant les tests d’acceptation, puis l’implémentation.

## Non tranché
Rien : toutes les décisions sont prises.
