## Ce que ça change pour toi
Tes envies, tes favoris, tes notes et tes photos resteront dans le navigateur où tu les ajoutes.
Tu pourras consulter le hangar et suivre tes avions sans créer de compte.
Tu pourras ouvrir la version d’essai sans Internet depuis ton ordinateur, une fois qu’elle y tourne.
Tes collections privées ne se retrouveront pas d’un appareil à l’autre.
Dans la version d’essai, tu pourras publier, reprendre et retirer une liste sur le même ordinateur.
Une liste publiée ne contiendra ni tes notes ni tes photos personnelles.
Partager avec quelqu’un sur un autre appareil demandera de mettre le partage en ligne. Retrouver aussi tes données privées ailleurs demanderait de revoir où elles sont gardées.

## Les choix techniques

### Stack et hébergement

Base en ligne : requise (listes partagées)

- **Prototype web.** HTML, CSS et JavaScript natifs pour le hangar. La bibliothèque standard Python 3 servira l’interface et les routes de partage sur la boucle locale, sans dépendance à installer ni compte externe.
- **Lancement.** La story « Socle web local » créera `maestro/app.py`. Depuis `maestro/`, Maestro pourra alors lancer `python3 app.py` sur une origine locale fixe pour retrouver les données du même navigateur.
- **Stockage privé.** IndexedDB gardera les collections par profil dans le navigateur. Les notes et photos resteront côté navigateur et une transaction couvrira les modifications liées.
- **Partage local.** SQLite gardera les seules copies publiques et leurs droits d’écriture côté serveur. Les liens fonctionneront dans un autre profil ou navigateur de la même machine, avec les mêmes opérations qu’un partage hébergé.
- **Évolution.** Le contrat HTTP du partage restera indépendant d’IndexedDB. Pour le partage entre appareils, le défaut retenu est un service HTTPS avec PostgreSQL managé et une identité propriétaire vérifiée.

### Dossiers et stories

| Emplacement | Rôle |
| --- | --- |
| `data/hangar-france.json` | Lot de référence des trois parcours, avec 65 variantes, identifiants wiki et provenance conservés. |
| `build_collection.py`, `templates/` | « Collecte par modèle » adaptera le collecteur Python et ajoutera le modèle aviation pour produire le contrat du PRD. |
| `maestro/app.py`, `maestro/web/` | « Socle web local » créera le point d’entrée et les ressources web. « Partage et reprise » ajoutera les routes et écrans dédiés. |
| `maestro/tests/`, `maestro/README.md`, `maestro/captures/` | Les tests d’acceptation précéderont le code. Le README consignera commandes, dépendances, vérifications, limites, écarts de présentation, frais et temps réels jusqu’au premier parcours puis au dernier test. |

### Modèle de données essentiel

| Données | Clés et invariants |
| --- | --- |
| Lot de catalogue | Clé unique `(id, catalogVersion)` et empreinte du contenu validé. Un pointeur désigne le lot actif. Les versions du catalogue et du stockage privé évoluent séparément. |
| Variante wiki | Clé unique `(id du catalogue, catalogVersion, id wiki)`. L’identifiant respecte `[a-z0-9_]+` et égale le dernier segment de l’URL source. Les valeurs d’origine, les `null` et la date civile `checkedOn` restent intacts. |
| Profil et suivi | Clé de suivi `(profil, id variante)`, indépendante du lot. Valeurs par défaut « Non suivi » et favori désactivé. Une confirmation identique ne crée ni doublon ni historique. |
| Fiche personnelle | Clé `(profil, id personnel)`, avec UUID préfixé. Le nom est obligatoire, les homonymes sont permis. Au plus une photo par fiche, avec la même clé. |
| Publication | Jeton de lecture opaque et unique. Index unique partiel sur le propriétaire pour limiter à une publication active par profil. Une copie contient sa date, les statuts et les champs publics autorisés, avec une clé `(publication, id de la variante publiée)` par entrée. |
| Reprise | Clé unique `(profil destinataire, id d’origine de la fiche personnelle publiée)`. Cet identifiant public stable suivra la fiche lors des republications, y compris après révocation. La correspondance pointe vers un identifiant personnel du destinataire. |

### Flux principaux

1. **Socle web local.** Le serveur local fournira dès la première ouverture le lot embarqué et une vignette de secours. Sans Internet, le lien wiki restera visible et les fiches resteront lisibles. Seule Aviation militaire ouvrira un catalogue.
2. **Hangar et collection.** La recherche normalisera casse, accents et séparateurs. Les filtres rang, statut et favoris se combineront par intersection. Hangar, résultats, collection et listes publiées suivront le même ordre par rang (absent en dernier), nom normalisé, puis identifiant exact.
3. **Hangar et collection.** La confirmation écrira le suivi ou le favori sans toucher aux autres champs. En cas d’échec, l’écran gardera la saisie et le dernier état confirmé. Le total additionnera les prix d’achat actuels des identifiants distincts en liste d’envies. Zéro donnera « Gratuit » et `null` donnera « Sans tarif SL » avec un compteur séparé.
4. **Fiches personnelles.** La création et la suppression seront rejouables. La suppression retirera fiche, photo, notes, statut et favori dans la même transaction. Un remplacement de photo gardera l’ancienne si l’écriture échoue.
5. **Fiches personnelles.** La recherche de compléments interrogera le lot avec le nom saisi et présentera les propositions avec leur source et, si elle est établie, la raison de l’absence initiale. La confirmation seule modifiera le champ, sans effacer la saisie ni fusionner deux fiches.
6. **Actualisation du catalogue.** Le chargement validera tout le JSON UTF-8, BOM initial accepté, avant de remplacer le lot en une transaction. Il comparera la date puis la révision numérique, ignorera un lot identique et refusera un lot ancien ou divergent sous la même version. Une variante retirée sortira du hangar, du total et des nouvelles publications. Son suivi reviendra avec le même identifiant.
7. **Collecte par modèle.** Le collecteur conservera la provenance et convertira les nombres textuels autorisés en nombres JSON. Il rejettera les formes ambiguës et émettra les champs dans l’ordre du PRD.
8. **Partage et reprise.** Le serveur associera le profil émetteur à une session locale en cookie HttpOnly et vérifiera le propriétaire à chaque écriture ou révocation. La publication transmettra une liste explicite de champs autorisés, sans notes ni photos personnelles. Une lecture anonyme vérifiera que le lien est actif. Republier remplacera la copie au même lien et publier après révocation créera un lien neuf.
9. **Partage et reprise.** L’import copiera les entrées en une transaction, gardera les choix du profil destinataire et réutilisera les correspondances des fiches personnelles. Révoquer un lien coupera les lectures suivantes. Les entrées reprises resteront chez le destinataire.

### Décisions actées et validation

- Le stockage privé n’a pas de dépendance vers une variante active. Une migration invalide annule la transaction et préserve le dernier état. Profil indiquera le risque de perte lié à la suppression des données locales.
- Les instants générés seront stockés en UTC. Les jours et semaines s’afficheront en Europe/Paris, avec minuit local, lundi comme début de semaine et prise en compte des changements d’heure.
- Les tests « Hangar et collection » couvriront le D.520 à 22 000 SL après réouverture, ainsi que l’écart entre le D.371 gratuit et le D.371 H.S.9 sans tarif. « Actualisation du catalogue » vérifiera le retrait puis le retour du suivi.
- « Partage et reprise » vérifiera la lecture anonyme avant et après révocation, l’absence de notes dans les données échangées et la double reprise sans doublon avec un D.520 déjà débloqué chez le destinataire.
- « Accessibilité du parcours D.520 » vérifiera les cibles de 44 points, le contraste de 4,5:1, les états lisibles sans couleur, les libellés au lecteur d’écran et le texte à 200 %.

### Voies écartées et pourquoi

- **Écartée · Application web avec collections sur le serveur.** Elle déplace les collections privées hors de l’appareil et complique la première ouverture en mode avion.
- **Écartée · Applications locales avec échange de fichiers.** Un fichier distribué ne permet ni de révoquer l’accès ni de republier au même lien.

### À trancher

- **Partage en ligne.** Aucune base connectée pour cette session. Le service local donnera accès au cycle complet sur une machine. Pour ouvrir les liens sur d’autres appareils et permettre au propriétaire de les gérer depuis un autre navigateur, raccorder le service HTTPS, PostgreSQL et l’identité propriétaire avant diffusion.
- **Portage mobile.** Le débat retenait une interface par parcours. Maestro livrera ici le prototype web avec le serveur local en marche pour le test sans Internet. Un portage mobile permettra une première ouverture sur téléphone sans serveur local grâce au lot embarqué, avec un effort de distribution et de validation par plateforme.
