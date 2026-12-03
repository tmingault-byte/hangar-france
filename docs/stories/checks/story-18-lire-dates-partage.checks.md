# Vérifications de la story « Lire les dates du partage »

## Commandes

$ node --test maestro/tests/story-18-lire-dates-partage.navigateur.test.mjs
$ node --test maestro/tests/story-18-lire-dates-partage.regles.test.mjs
$ python3 -m unittest maestro/tests/test_story_18_dates_partage.py

## Observable

- Depuis un navigateur réglé sur un autre fuseau, les liens ouverts pour des publications de part et d’autre de minuit à Paris affichent leurs jours parisiens respectifs, y compris pendant une semaine de changement d’heure. Le classement bascule sur la nouvelle semaine le lundi à Paris.  
  Ne doit pas : décaler la date civile du relevé wiki sur une fiche.  
  Vérifié par : `maestro/tests/story-18-lire-dates-partage.navigateur.test.mjs` : test « les liens affichent le jour parisien quel que soit le fuseau du navigateur », lancé par `$ node --test maestro/tests/story-18-lire-dates-partage.navigateur.test.mjs`

- La conversion d’instants UTC en Europe/Paris prend minuit local pour frontière et le lundi pour début de semaine. Les cas de mars et d’octobre utilisent le décalage applicable à chaque instant. Une date civile wiki reste identique.  
  Ne doit pas : décaler la date civile du relevé wiki sur une fiche.  
  Vérifié par : `maestro/tests/story-18-lire-dates-partage.regles.test.mjs` : test « les bornes parisiennes suivent les changements d’heure et préservent les dates wiki », lancé par `$ node --test maestro/tests/story-18-lire-dates-partage.regles.test.mjs`

- L’instant enregistré pour une publication représente en UTC le moment de sa création, indépendamment du jour affiché à Paris. La date civile du relevé wiki reste identique dans la copie.  
  Ne doit pas : décaler la date civile du relevé wiki sur une fiche.  
  Vérifié par : `maestro/tests/test_story_18_dates_partage.py` : test « test_la_publication_enregistre_un_instant_utc_et_preserve_la_date_wiki », lancé par `$ python3 -m unittest maestro/tests/test_story_18_dates_partage.py`
