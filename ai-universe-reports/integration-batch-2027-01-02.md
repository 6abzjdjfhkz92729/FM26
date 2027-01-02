# AI Universe — intégration des candidats Cloudflare
Date : 2 janvier 2027

## Ce qui a été intégré au routage de chat

Six nouveaux modèles textuels sont maintenant déclarés sélectionnables pour des tests individuels depuis l'interface AI Universe :

| Modèle | Identifiant Workers AI | Famille distincte ? | Statut |
|---|---|---|---|
| Qwen2.5-Coder 32B | `@cf/qwen/qwen2.5-coder-32b-instruct` | Oui | Sélectionnable, appel réel à tester |
| GPT-OSS 120B | `@cf/openai/gpt-oss-120b` | Non, variante de GPT-OSS déjà représenté par 20B | Sélectionnable, appel réel à tester |
| Llama 4 Scout | `@cf/meta/llama-4-scout-17b-16e-instruct` | Oui | Sélectionnable, appel réel à tester |
| Gemma SEA-LION 27B | `@cf/aisingapore/gemma-sea-lion-v4-27b-it` | Oui | Sélectionnable, appel réel à tester |
| PhoneLLM Mini Alpha 2 | `@cf/daily-co/phonellm-mini-alpha-2` | Oui | Chat texte documenté, sélectionnable, appel réel à tester |
| Mistral 7B Instruct v0.2 LoRA | `@cf/mistral/mistral-7b-instruct-v0.2-lora` | Non, famille Mistral déjà représentée par Mistral Small 3.1 | Sélectionnable, prix exact à vérifier avant test |

Les six sont déclarés dans le registre du Worker pour sélection individuelle. GPT-OSS 120B et Mistral 7B sont des variantes de familles déjà représentées ; PhoneLLM est documenté avec une entrée texte, malgré son orientation agent vocal. Le Worker les route uniquement lorsqu'ils sont explicitement choisis ; ils ne sont pas ajoutés au fallback automatique ni au Conseil des 7. Leurs réponses n'ont pas encore été testées.

## Entrées classées séparément

- PhoneLLM Mini Alpha 2 : spécialiste audio/voix ; non routé dans le chat texte actuel, adaptateur audio nécessaire.
- Llama 3.2 Vision 11B : conservé comme candidat bloqué tant que l'acceptation explicite de la licence Meta et de l'AUP n'a pas été effectuée par le titulaire du compte. Aucun appel d'acceptation n'a été envoyé.
- Mistral 7B Instruct v0.2 LoRA : prix et disponibilité exacte à reconfirmer ; non routé.
- Clairic, Clairic Flash, Clef et variantes : outils de décision structurée spécialisés ; adaptateurs et conditions Preview à vérifier avant routage.
- Llama Guard 3 : classificateur de sécurité, pas un assistant généraliste.
- Qwen3 30B A3B et NVIDIA Nemotron 3 120B : statut de cycle de vie à reconfirmer avant routage.
- Inkling 2 Small : explicitement exclu. La documentation Cloudflare indique que Workers Paid ou des crédits AI Gateway prépayés sont requis. Aucun usage, facturation ou crédit n'a été activé.
- Gemma 3 12B : déprécié par Cloudflare le 30 mai 2026 ; non ajouté.

## Budget et quota

Workers AI Free inclut une allocation partagée de 10 000 Neurons par jour, réinitialisée à 00:00 UTC. Au-delà, les requêtes échouent sur Free ; le dépassement nécessite Workers Paid. La présence d'un prix en Neurons par modèle signifie que les modèles consomment ce quota commun : ils ne sont pas illimités ni gratuits sans limite.

Aucun plan payant, moyen de paiement, crédit prépayé ou fournisseur externe n'a été activé.

## Interface

- Le sélecteur reçoit les modèles chat autorisés depuis `/models`.
- Le registre distingue moteurs configurés, modèles sélectionnables non testés et spécialistes non routés.
- Les raisons de blocage ou d'adaptateur requis sont affichées.
- Les profils d'agents ne sont pas comptés comme des moteurs.

## Validation

- Modifications de code enregistrées dans le dépôt.
- Déploiement Worker terminé avec succès (workflow `53293369118`, étape Deploy Worker réussie et propagation terminée). GitHub Pages déployé avec succès (workflow `53293369084`).
- Le smoke test automatique a été explicitement ignoré dans le workflow ; aucun appel d'inférence n'a été exécuté.
- Aucun test d'inférence n'a été lancé dans cette intégration, conformément à la demande de réserver les tests à la prochaine session et au quota précédemment épuisé. Le Worker est déployé, mais les six modèles supplémentaires restent non vérifiés.
- Aucun nouveau modèle n'est déclaré actif-vérifié.

## Références officielles consultées

- https://developers.cloudflare.com/workers-ai/models/qwen2.5-coder-32b-instruct/
- https://developers.cloudflare.com/workers-ai/models/gpt-oss-120b/
- https://developers.cloudflare.com/workers-ai/models/llama-4-scout-17b-16e-instruct/
- https://developers.cloudflare.com/workers-ai/models/gemma-sea-lion-v4-27b-it/
- https://developers.cloudflare.com/workers-ai/models/phonellm-mini-alpha-2/
- https://developers.cloudflare.com/workers-ai/models/mistral-7b-instruct-v0.2-lora/
- https://developers.cloudflare.com/workers-ai/models/llama-3.2-11b-vision-instruct/
- https://developers.cloudflare.com/workers-ai/models/inkling-2-small/
- https://developers.cloudflare.com/workers-ai/platform/pricing/
