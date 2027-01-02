# AI Universe — lot 05 : deux modèles Llama supplémentaires

Date : 2027-01-02

## Modifications

Commit Worker : `99720e6ebc647a8f96fd7dea47d0ddcae12b295e`

Deux modèles documentés dans le catalogue et la grille tarifaire Cloudflare ont été ajoutés au sélecteur de chat individuel :

1. **Llama 3.1 8B Fast** — `@cf/meta/llama-3.1-8b-instruct-fp8-fast`
2. **Llama 3.1 70B Fast** — `@cf/meta/llama-3.1-70b-instruct-fp8-fast`

Le modèle 70B peut consommer une part importante de l'enveloppe quotidienne ; il reste un choix manuel, jamais un moteur de secours automatique.

La variante **Mistral 7B Instruct v0.2 LoRA** a été retirée du sélecteur : Cloudflare confirme qu'elle reste active, mais son tarif actuel n'est pas publié dans la grille consultée. Elle reste cataloguée avec le statut `pricing-unverified`.

## État du registre après modification

- **14 identifiants sélectionnables** en chat individuel (2 moteurs principaux + 5 moteurs additionnels déjà configurés + 7 moteurs ajoutés/stagés).
- **21 spécialistes** catalogués séparément ; ils nécessitent leurs adaptateurs dédiés et ne sont pas des chatbots.
- **1 modèle bloqué pour tarif non confirmé** : Mistral 7B LoRA.
- **1 modèle explicitement exclu pour paiement requis** : Inkling 2 Small.
- Plusieurs entrées dépréciées ou soumises à une acceptation de licence restent non routables.

Attention : 14 identifiants ne signifient pas 14 familles indépendantes. Les variantes d'une même famille (Llama, Qwen, GPT-OSS) sont distinguées par identifiant mais pas comptées comme nouvelles familles. Les profils d'agents ne sont pas des moteurs.

## Quota et activation

Les deux Llama ajoutés sont marqués `selectable-awaiting-live-test`, et non actifs-vérifiés. Aucun appel de modèle n'a été exécuté pour cette intégration. Workers AI Free fournit une enveloppe totale de 10 000 Neurons par jour, partagée entre les modèles. Le projet reste sans activation de plan payant ni crédits prépayés.

## Sources officielles

- Catalogue : https://developers.cloudflare.com/workers-ai/models/
- Tarifs : https://developers.cloudflare.com/workers-ai/platform/pricing/
- Historique des dépréciations et variantes maintenues : https://developers.cloudflare.com/changelog/post/2026-05-08-planned-model-deprecations/

## Déploiement

Le déploiement Worker est déclenché par GitHub Actions pour le commit ci-dessus. Il est en cours de vérification au moment de la rédaction. Aucun statut de déploiement réussi n'est déclaré tant que l'étape correspondante n'est pas terminée.
