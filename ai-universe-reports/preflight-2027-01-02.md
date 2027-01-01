# AI Universe — pré-vérification avant le 2 janvier 2027

Date du contrôle : 1er janvier 2027 (heure de Paris)
Dépôt : `6abzjdjfhkz92729/FM26`

## Verdict

Le **code du Cloudflare Worker est bien déployé**. En revanche, les moteurs IA supplémentaires ne sont **pas prêts à être déclarés actifs** : aucun des 7 moteurs configurés n'est marqué récemment testé par le registre, et le dernier essai de revue s'est arrêté sur une erreur HTTP 503. Le catalogue des 93 entrées n'est pas encore une liste de 93 moteurs uniques vérifiés.

## Vérifications positives

- Le workflow GitHub Actions `Deploy AI Universe Worker`, exécution n°26, s'est terminé avec succès le 1er janvier 2027 à 22:28:59 UTC.
- Le code actuel de `ai-universe-worker/src/index.js` et `wrangler.jsonc` est identique au contenu du commit déployé `f855b4833d967b61cae70488d15c997bdd240374`.
- Le Worker contient les routes `/health` et `/models`, ainsi que le registre honnête des moteurs configurés et des candidats.
- Le site GitHub Pages et les contrôles qualité du dépôt ont aussi eu une exécution réussie sur le commit d'audit `e7d81c266ddd1b28f5d98e428a8e6a4ca930d94e`.

## État technique constaté dans le Worker déployé

| Élément | État vérifié |
|---|---:|
| Moteurs inscrits comme configurés | 7 |
| Moteurs récemment testés selon le registre | 0 |
| Candidats Cloudflare dans le registre | 14 |
| Nouveaux moteurs actifs vérifiés | 0 |
| Profils d'agents spécialisés | 193 |
| Moteurs indépendants prouvés par les 193 profils | 0 — les profils sont des rôles, pas des modèles |

Les deux moteurs principaux du parcours `/dev-review` sont Gemma 4 et GLM-4.7-Flash. Cinq moteurs supplémentaires sont facultatifs et activés dans la configuration. Lors d'une revue, ces cinq appels facultatifs sont lancés en parallèle après les deux appels principaux : ce mode doit être testé avec prudence compte tenu du quota commun.

## Échec à ne pas masquer

Le dernier rapport `ai-universe-reports/last-review.md` indique :
- 79 lots prévus ;
- 0 lot traité ;
- premier lot arrêté sur HTTP 503 ;
- message du Worker : quota Cloudflare gratuit atteint ou service temporairement indisponible.

L'exécution GitHub Actions de revue est pourtant affichée « success » : le script enregistre l'échec dans le rapport puis termine sans code d'erreur. **Un voyant vert GitHub ne prouve donc pas que les modèles ont répondu.**

## Budget et accès

- Workers AI Free fournit 10 000 Neurons par jour, partagés entre les modèles, avec remise à zéro à 00:00 UTC.
- Sur Free, les appels dépassant le quota échouent ; ils ne doivent pas être convertis en usage payant.
- Certains identifiants Cloudflare exigent un plan ou des crédits payants : ils sont exclus du périmètre à 0 €.
- Les modèles locaux à poids ouverts ne sont pas gratuits à exécuter sans machine compatible.
- Aucun fournisseur externe payant, compte soumis à une limite d'âge, crédit d'essai ou secret API ne doit être ajouté pour accélérer ce chantier.

Source officielle des tarifs : https://developers.cloudflare.com/workers-ai/platform/pricing/

## Le « 93 » : comptage à corriger avant toute annonce

Le fichier de tri contient 93 entrées de recherche, mais certaines familles et variantes réapparaissent dans plusieurs catégories. Une variante, un checkpoint, un fournisseur, un adaptateur ou un profil d'agent ne doit pas être compté automatiquement comme un moteur indépendant. Le total de moteurs uniques doit être recalculé à partir des identifiants exacts et des familles sous-jacentes avant de promettre 93 déploiements.

## Conditions à remplir demain pour chaque moteur retenu

1. Confirmer l'identifiant exact et sa présence dans le catalogue actif.
2. Archiver la licence et les conditions d'utilisation de la version précise.
3. Confirmer que le compte peut y accéder sans abonnement, carte, crédit prépayé ni facturation.
4. Confirmer le type d'entrée/sortie et l'adaptateur (chat, code, vision, audio, embeddings, décision, etc.).
5. Faire un appel court et isolé depuis le Worker, puis valider la réponse et les erreurs.
6. Inscrire le résultat dans le registre : `configured`, `call-tested`, `active`, `blocked` ou `needs-hosting`.

Les tests doivent être séquentiels et s'arrêter dès que le quota gratuit est indisponible. Les modèles spécialisés ne doivent pas être branchés au chat général.

## Automatisations : portée réelle

- Le workflow de revue est planifié à 00:07 UTC (01:07 à Paris en hiver). Il analyse le code FM26 par lots ; il ne vérifie pas automatiquement les 93 modèles et ne les déploie pas.
- Le workflow Worker déploie le code du Worker lorsqu'un fichier du dossier `ai-universe-worker/` change et que les secrets de déploiement sont disponibles. Il ne rend pas les candidats actifs par lui-même.

## Compteurs honnêtes au moment de ce contrôle

- 7 moteurs configurés dans le Worker.
- 14 identifiants candidats inscrits.
- 20 candidats examinés plus en détail dans le premier lot documentaire (14 Cloudflare + 6 familles de code).
- 0 nouveau moteur confirmé par appel réussi depuis AI Universe.
- 0 nouveau moteur activé.
- 93 entrées de recherche à dédoublonner ; total de familles uniques non certifié.

**Conclusion :** le Worker est déployé et le registre est prêt à suivre les résultats. Le déploiement de nouveaux moteurs reste bloqué par le quota 503, les vérifications de licence/accès/adaptateur et l'absence de tests réussis. Il serait trompeur de déclarer les 93 prêts ou de promettre qu'ils seront tous activés demain.
