# Vérifications de la story « Supprimer une variante personnelle »

## Commandes

$ node --test maestro/tests/story-14-supprimer-variante-personnelle.navigateur.test.mjs
$ node --test maestro/tests/story-14-supprimer-variante-personnelle.regles.test.mjs

## Observable

- Après confirmation de la suppression, la fiche disparaît du hangar et de la Wishlist. Sur deux essais isolés, le total baisse du prix d’achat si la fiche est tarifée et le compteur baisse d’une unité si son tarif est null. La fiche homonyme reste accessible.  
  Ne doit pas : supprimer une autre fiche homonyme.  
  Vérifié par : `maestro/tests/story-14-supprimer-variante-personnelle.navigateur.test.mjs` : test « la suppression retire la bonne fiche et actualise Collection », lancé par `$ node --test maestro/tests/story-14-supprimer-variante-personnelle.navigateur.test.mjs`

- La suppression retire la fiche, ses notes, sa photo, son statut et son favori pour l’identifiant visé. Rejouer la suppression laisse le même état, y compris les données de l’homonyme.  
  Ne doit pas : supprimer une autre fiche homonyme.  
  Vérifié par : `maestro/tests/story-14-supprimer-variante-personnelle.regles.test.mjs` : test « la suppression rejouée conserve les données de la fiche homonyme », lancé par `$ node --test maestro/tests/story-14-supprimer-variante-personnelle.regles.test.mjs`
