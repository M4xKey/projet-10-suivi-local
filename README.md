# Suivi de présence locale — tracker + rapport mensuel

Projet 10 de la roadmap : le revenu récurrent de l'agence. Chaque client abonné reçoit, chaque mois, la preuve chiffrée que sa présence en ligne travaille pour lui : visites de son site, messages reçus, demandes de réservation, évolution de ses avis Google.

## Les morceaux (et où ils vivent)

| Morceau | Où | Rôle |
|---|---|---|
| `tracker.js` (ici) | à coller dans les sites clients | Compte les visites, sans cookies |
| Endpoint `/stats/vue` + rapport | projet-7-backend-leads | Stocke les compteurs, assemble et envoie les rapports |
| Onglet « Suivi » | projet-8-admin-leads | Consulter les chiffres, saisir le relevé d'avis, envoyer le rapport |
| `6-envoyer-rapports.bat` | projet-7-backend-leads | Envoi mensuel à tous les clients d'un coup |

## Intégrer le tracker (2 lignes, comme le widget)

```html
<script src="https://ton-cdn/tracker.js"
        data-api="https://ton-backend.example.com"
        data-cle="lead_xxxxxxxx" defer></script>
```

La clé est celle du site (dashboard, onglet Sites — la même que le formulaire/widget).

## Vie privée — l'argument de vente

Le tracker n'utilise **ni cookie, ni fingerprint, ni stockage d'IP**. Le backend n'enregistre qu'un compteur par site et par jour (« 31 visites le 3 juillet »). Conséquence directe : pas de bannière de consentement à afficher, et la politique de confidentialité du starter reste vraie. Face à un client : « vos statistiques sans le bandeau cookies qui fait fuir les visiteurs ».

## Le relevé d'avis (v1 manuelle, v2 automatique)

L'API officielle Google Business Profile demande un compte Google Cloud validé — prévu pour la v2. En attendant, le dashboard permet de saisir en 30 secondes par mois la note et le nombre d'avis lus sur la fiche Google du client ; le rapport calcule l'évolution (« +5 avis ce mois-ci »). C'est manuel, mais c'est toi qui le fais en préparant la tournée des rapports — et ça reste facturable.

## Le rapport mensuel

Depuis le dashboard (site par site, bouton « Envoyer le rapport ») ou en masse : `6-envoyer-rapports.bat` dans projet-7 envoie le rapport du mois précédent à tous les sites actifs. Pour l'automatiser complètement : Planificateur de tâches Windows → nouvelle tâche mensuelle (le 1er, 8h) qui lance ce .bat — ou, une fois le backend déployé (Railway/Render), un cron chez l'hébergeur.

## Tester

`1-tester.bat` ici (cœur du tracker) — et côté backend, `npm test` couvre toute la logique du rapport (dates, totaux, meilleur jour, delta d'avis, texte de l'email).
