# Vérifications de la story « Réessayer un enregistrement local »

## Commandes

$ node --test maestro/tests/story-16-reessayer-enregistrement-local.navigateur.test.mjs
$ node --test maestro/tests/story-16-reessayer-enregistrement-local.regles.test.mjs

## Observable

- Quand l’enregistrement échoue, la fiche garde la dernière valeur confirmée. Le formulaire garde la modification saisie et indique comment réessayer. Après rétablissement du stockage, réessayer enregistre et affiche la modification sans ressaisie.  
  Ne doit pas : modifier le statut de la fiche.  
  Vérifié par : `maestro/tests/story-16-reessayer-enregistrement-local.navigateur.test.mjs` : test « le formulaire conserve la saisie et permet de réessayer », lancé par `$ node --test maestro/tests/story-16-reessayer-enregistrement-local.navigateur.test.mjs`

- Profil avertit que la désinstallation peut faire perdre les données locales. Ouvrir Profil depuis le parcours de reprise laisse le statut de la fiche intact.  
  Ne doit pas : modifier le statut de la fiche.  
  Vérifié par : `maestro/tests/story-16-reessayer-enregistrement-local.navigateur.test.mjs` : test « le profil avertit du risque de perte des données locales », lancé par `$ node --test maestro/tests/story-16-reessayer-enregistrement-local.navigateur.test.mjs`

- Une écriture locale interrompue garde la dernière valeur confirmée. Le nouvel essai enregistre la valeur saisie et conserve le statut.  
  Ne doit pas : modifier le statut de la fiche.  
  Vérifié par : `maestro/tests/story-16-reessayer-enregistrement-local.regles.test.mjs` : test « une écriture interrompue préserve la fiche confirmée jusqu’au nouvel essai », lancé par `$ node --test maestro/tests/story-16-reessayer-enregistrement-local.regles.test.mjs`
