# AI Universe — cap des 100 moteurs

Objectif produit : construire un catalogue d'au moins 100 moteurs IA et spécialistes, sans présenter un modèle comme actif avant une réponse réelle vérifiée.

Date de vérification initiale : 2 janvier 2027.

## Règles non négociables

- Budget utilisateur : 0 €. Ne jamais activer Workers Paid, des crédits prépayés ou une facturation externe.
- Ne jamais faire de bascule silencieuse vers un fournisseur payant.
- Ne jamais placer de clé, jeton ou mot de passe dans le dépôt, le navigateur ou une conversation.
- Un identifiant trouvé dans un catalogue n'est pas une intégration.
- Ne pas appeler les modèles pendant la phase de préparation si les tests sont prévus séparément.
- Conserver les changements du collaborateur sur `main`; toute proposition passe par une branche et une PR.

## Ce que signifie « 100 »

Le compteur cible porte sur 100 entrées distinctes du registre, dédupliquées par identifiant fournisseur + identifiant modèle. Les familles, rôles d'agents, prompts et variantes d'interface ne comptent pas comme des modèles supplémentaires.

Chaque entrée doit avoir :
- fournisseur et identifiant exact ;
- tâche : chat, code, vision, audio, transcription, TTS, embeddings, reranking, classification, extraction, décision ou génération d'image ;
- statut d'accès : gratuit vérifié, quota gratuit à confirmer, clé requise, demande d'accès, payant obligatoire, déprécié ;
- adaptateur nécessaire ;
- état d'intégration et de test ;
- source officielle et date de vérification.

## Source de départ : Cloudflare Workers AI

La documentation officielle Cloudflare affichait 55 modèles dans son catalogue au 2 janvier 2027. Ce chiffre est un catalogue fournisseur, pas 55 modèles gratuits ni 55 moteurs conversationnels. Le catalogue contient des modèles de génération de texte, mais aussi de transcription, synthèse vocale, embeddings, reranking, traduction, vision, classification, extraction/décision et génération d'images.

Sources officielles :
- Catalogue : https://developers.cloudflare.com/workers-ai/models/
- Tarification et allocation : https://developers.cloudflare.com/workers-ai/platform/pricing/
- Changements et dépréciations : https://developers.cloudflare.com/changelog/product/workers-ai/

La documentation de tarification indique une allocation Workers AI de 10 000 Neurons par jour sur Workers Free. Les opérations qui dépassent la limite échouent sur l'offre Free ; les modèles explicitement réservés à Workers Paid ou aux crédits prépayés restent exclus. La consommation réelle dépend du modèle et du volume de tokens/images/audio.

## Plan de progression

### Étape 1 — Consolider le socle Cloudflare
1. Synchroniser le registre avec le catalogue officiel.
2. Ajouter tous les modèles actifs pertinents avec leur vraie tâche.
3. Exclure les modèles dépréciés, les previews inaccessibles et les modèles payants obligatoires du routage.
4. Créer des adaptateurs distincts par tâche : chat, image, audio, embeddings, reranking, classification, traduction et décisions structurées.
5. Faire apparaître les spécialistes dans l'interface sans les présenter comme des chatbots.

### Étape 2 — Ajouter des fournisseurs externes sans frais obligatoires
Pour chaque fournisseur envisagé, vérifier sur sa documentation officielle :
- existence d'un palier gratuit utilisable par un projet ;
- absence de carte bancaire ou de crédits prépayés obligatoires ;
- conditions d'âge et d'utilisation ;
- modèles réellement disponibles via API ;
- limites, restrictions commerciales et politique de données ;
- possibilité de couper strictement toute route payante.

Une clé de fournisseur, si nécessaire, doit être configurée par le propriétaire dans les secrets du serveur. Elle ne doit jamais être demandée dans le chat ni intégrée au dépôt. Tant qu'aucune configuration n'existe, l'entrée reste « catalogue seulement ».

### Étape 3 — Atteindre 100 sans gonfler les chiffres
- Compter les modèles distincts, pas les agents spécialisés.
- Ajouter des modèles locaux uniquement s'ils peuvent réellement être exécutés sur une infrastructure disponible, sans prétendre qu'ils tournent dans le Worker Cloudflare.
- Marquer les doublons de famille ou versions comme variantes.
- Afficher séparément le total catalogue, le total intégrable, le total sélectionnable, le total testé et le total actif.

## Tableau de bord cible

| Mesure | Définition |
|---|---|
| Référencés | Identifiants uniques inscrits au catalogue |
| Intégrables | Accès et protocole connus, adaptateur réalisable |
| Sélectionnables | Appels activables dans l'application, avec garde-fous |
| Testés | Au moins un appel réel réussi, avec date et réponse valide |
| Actifs | Appel vérifié récemment et accès disponible |
| Exclus | Payant obligatoire, déprécié, licence ou accès non validé |

## Critère de réussite

AI Universe atteindra l'objectif lorsque 100 modèles distincts seront documentés dans le registre. Cela ne signifie pas que 100 seront gratuits, sélectionnables ou actifs. La priorité opérationnelle reste d'obtenir le plus grand nombre possible de moteurs réellement utilisables à 0 €, sans activer de facturation.
