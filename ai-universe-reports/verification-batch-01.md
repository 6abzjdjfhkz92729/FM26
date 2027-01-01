# AI Universe — vérification accès, licences, hébergement et coût
Date de contrôle : 1er janvier 2027
Périmètre : première passe sur les candidats Cloudflare du lot prioritaire et quelques modèles de code de priorité 2.
Méthode : vérification documentaire des pages officielles et fiches de modèles. Aucun appel de modèle n'a été exécuté depuis le Worker dans cette passe.

## Règles de statut
- **Catalogue confirmé** : fiche officielle actuelle trouvée.
- **Gratuit sous quota** : le modèle est facturé en Neurons mais peut consommer l'allocation Workers Free de 10 000 Neurons/jour, tant qu'elle n'est pas épuisée et que le modèle ne requiert pas Workers Paid.
- **Accès non testé** : présence au catalogue ne prouve pas que le compte AI Universe peut l'appeler avec succès.
- **Licence à confirmer** : les conditions exactes du modèle ou les restrictions de redistribution/usage commercial n'ont pas encore été vérifiées.
- **Hébergement local requis** : poids disponibles, mais une machine GPU/RAM adaptée reste à fournir ; téléchargement ≠ inférence gratuite.

## Résumé
- Cloudflare confirme une allocation commune de **10 000 Neurons par jour** sur Workers Free. Elle se réinitialise à 00:00 UTC. Au-delà, les requêtes échouent sur Free ; aucun dépassement automatique n'est facturé sur ce plan.
- Le tarif est spécifique à chaque modèle. Les prix affichés en dollars correspondent aux Neurons consommés ; les appels ne sont gratuits que tant qu'ils restent dans l'allocation gratuite et que le modèle est autorisé sur Workers Free.
- La liste des modèles qui exigent un plan payant comprend notamment certains modèles frontier ; il faut la relire avant chaque activation.
- Les sept modèles déjà configurés restent configurés, pas nouvellement testés. Aucun candidat de cette vérification n'est déclaré intégré, testé ou actif.

Sources Cloudflare :
- Tarifs et allocation gratuite : https://developers.cloudflare.com/workers-ai/platform/pricing/
- Catalogue actuel : https://developers.cloudflare.com/workers-ai/models/
- Erreurs/quota : https://developers.cloudflare.com/workers-ai/platform/errors/
- Changelog : https://developers.cloudflare.com/changelog/product/workers-ai/

## Lot A — 14 candidats Cloudflare

| Candidat | Accès / hébergement | Coût et quota | Licence | Décision provisoire |
|---|---|---|---|---|
| Qwen2.5-Coder 32B | Fiche Workers AI active ; Cloudflare héberge ; intégration au Worker plausible via AI binding, appel du compte non testé | 60 000 Neurons/M tokens entrée ; 90 909/M sortie. Éligible au quota Free sous réserve de disponibilité du compte | Apache 2.0 vérifiée sur la model card Qwen | **À tester en premier**, sans dépasser le quota |
| GPT-OSS 120B | Fiche Workers AI et hébergement Cloudflare ; appel non testé | 31 818 Neurons/M entrée ; 68 182/M sortie. Quota Free à confirmer par essai court | Licence exacte du dépôt/version à archiver avant usage | **À tester après contrôle de licence et mémoire/latence** |
| Llama 4 Scout | Fiche Workers AI ; hébergement Cloudflare | 24 545 Neurons/M entrée ; 77 273/M sortie | Conditions Meta Llama applicables ; archivage et revue des conditions à faire | **Candidat sous quota**, test multimodal requis |
| Llama 3.2 Vision 11B | Fiche Workers AI ; hébergement Cloudflare ; adaptateur vision séparé requis | 4 410 Neurons/M entrée ; 61 493/M sortie | Conditions Meta Llama 3.2 à vérifier dans la fiche de licence | **Candidat sous quota**, adaptateur vision requis |
| Gemma SEA-LION v4 27B | Fiche Workers AI ; hébergement Cloudflare | 31 876 Neurons/M entrée ; 50 488/M sortie | Conditions Gemma et éventuelles conditions SEA-LION à archiver | **Candidat sous quota**, contrôle licence requis |
| Llama Guard 3 8B | Fiche Workers AI ; hébergement Cloudflare ; classificateur sécurité, pas chatbot | 44 003 Neurons/M entrée ; 2 730/M sortie | Conditions Meta Llama applicables | **À intégrer uniquement comme filtre sécurité** |
| Clairic | Fiche Workers AI officielle ; hébergement Cloudflare ; statut Preview | 21 818 Neurons/M entrée ; pas de frais de sortie ; dans quota Free si autorisé | Conditions liées depuis la fiche à examiner ; statut Preview | **Attendre stabilité et confirmer conditions d'accès** |
| Clairic Flash | Fiche catalogue officielle ; Early Research Preview | 9 091 Neurons/M entrée ; pas de frais de sortie | Conditions et disponibilité du preview à confirmer | **Attendre**, ne pas router en production |
| Clef | Fiche Workers AI officielle ; modèle de décision multimodale, pas chatbot | 21 818 Neurons/M entrée ; pas de frais de sortie | Conditions liées depuis la fiche à examiner | **Adaptateur decision requis** |
| Clef 2 | Présence au catalogue repérée ; accès et tarif individuel non établis dans la table tarifaire consultée | Tarif non confirmé | Licence/conditions exactes non archivées | **Bloqué en attente de prix et d'accès** |
| Clef Flash | Fiche catalogue ; décision multimodale rapide | 3 455 Neurons/M entrée ; pas de frais de sortie | Conditions liées depuis la fiche à examiner | **Adaptateur decision requis** |
| Clef Omni | Fiche catalogue ; décision multimodale texte/image/audio/vidéo | 13 636 Neurons/M entrée ; pas de frais de sortie | Conditions liées depuis la fiche à examiner | **Adaptateur multimodal decision requis** |
| PhoneLLM Mini Alpha 2 | Fiche Workers AI ; hébergement Cloudflare ; modèle vocal | 5 455 Neurons/M entrée ; 21 818/M sortie | Conditions de la fiche et provenance Nemotron à examiner | **Adaptateur voix requis ; pas chatbot généraliste** |
| Mistral 7B Instruct v0.2 LoRA | Fiche catalogue trouvée ; hébergement Cloudflare | Prix exact non retrouvé dans la table tarifaire actuelle | Conditions exactes du checkpoint LoRA à vérifier | **Ne pas activer avant prix et licence confirmés** |

### Interprétation du quota
« Gratuit sous quota » ne veut pas dire illimité. Exemple : Qwen2.5-Coder consomme 60 000 Neurons par million de tokens en entrée et 90 909 par million en sortie ; les 10 000 Neurons quotidiens sont donc une petite enveloppe partagée. La consommation réelle dépend de la taille des prompts et réponses. Le Worker doit mesurer l'usage et couper les appels avant tout dépassement.

## Lot B — premiers modèles de code hors Cloudflare

| Modèle | Licence | Accès / hébergement | Décision |
|---|---|---|---|
| Qwen3-Coder-Next | Apache 2.0 indiqué dans les références publiques du modèle | AWS Bedrock fournit un endpoint mais la tarification est à l'usage ; SageMaker documente de grosses instances GPU. Les poids locaux nécessitent une infrastructure puissante. Pas de voie gratuite hébergée vérifiée | **À conserver en needs-hosting**, pas d'API payante |
| Devstral Small 2 24B | Apache 2.0 vérifiée sur la model card Mistral | Mistral indique exécution locale ou API. La fiche décrit une RTX 4090 ou Mac 32 Go comme configurations possibles ; les providers d'inférence HF n'affichaient pas de déploiement sur la fiche consultée. API non retenue car budget 0 € | **Bon candidat si matériel local compatible déjà disponible ; sinon needs-hosting** |
| DeepSeek-Coder-V2 Lite 16B | Licence DeepSeek dédiée ; la fiche indique usage commercial permis | Déploiement local possible ; le dépôt recommande vLLM. L'API DeepSeek est payante à l'usage ; aucune inférence hébergée gratuite vérifiée | **needs-hosting**, examiner les obligations exactes de la licence |
| StarCoder2 | BigCode OpenRAIL-M v1 selon l'inventaire ; obligations d'utilisation à examiner | Poids ouverts ; aucun endpoint gratuit et durable vérifié dans cette passe | **needs-hosting + revue licence** |
| JetBrains Mellum 2 / Mellum2 | Apache 2.0 selon les conditions JetBrains | JetBrains confirme héberger Mellum et Mellum2 dans sa propre plateforme AI ; cela ne prouve pas l'existence d'une API publique gratuite réutilisable dans AI Universe | **Licence favorable, mais accès externe non démontré** |
| EKA-1 | Apache 2.0 rapportée dans la fiche de l'inventaire ; vérification primaire complète encore requise | Checkpoint BF16 volumineux ; aucun hébergement gratuit partagé vérifié | **needs-hosting, licence à archiver avant intégration** |

Sources primaires / institutionnelles :
- Qwen2.5-Coder model card : https://huggingface.co/Qwen/Qwen2.5-Coder-32B
- Qwen2.5-Coder licence : https://huggingface.co/Qwen/Qwen2.5-Coder-32B/blob/main/LICENSE
- Devstral Small 2 model card : https://huggingface.co/mistralai/Devstral-Small-2-24B-Instruct-2512
- Qwen3-Coder-Next sur Bedrock : https://docs.aws.amazon.com/bedrock/latest/userguide/model-card-qwen-qwen3-coder-next.html
- Qwen3-Coder-Next rapport technique : https://model-cards.github.io/cards/qwen/qwen3-coder-next-tech-report.pdf
- DeepSeek-Coder-V2 Lite : https://huggingface.co/deepseek-ai/DeepSeek-Coder-V2-Lite-Instruct
- Conditions JetBrains AI : https://www.jetbrains.com/legal/docs/terms/jetbrains-ai/service-providers/

## Blocages et décisions
1. **Aucune clé API ou aucun secret ne doit être ajouté au dépôt.**
2. Aucun fournisseur payant, crédit prépayé ou plan payant ne doit être activé.
3. Les modèles Cloudflare facturés en Neurons sont utilisables uniquement dans l'allocation gratuite quotidienne et si le modèle n'exige pas Workers Paid.
4. Les modèles en preview, les prix non trouvés et les licences non archivées restent bloqués.
5. Les modèles auto-hébergés restent `needs-hosting` tant qu'une machine disponible et adaptée n'est pas identifiée.
6. Les spécialistes (sécurité, décision, vision, audio) ne sont pas ajoutés au routeur de chat général.

## Compteurs honnêtes après cette passe
- Candidats Cloudflare examinés dans ce lot : **14/14** (documentairement ; certains prix/licences restent non résolus).
- Modèles de code hors Cloudflare examinés : **6**.
- Nouveaux moteurs configurés : **0**.
- Nouveaux appels réussis depuis AI Universe : **0**.
- Nouveaux moteurs activés : **0**.
- Vérification complète des 93 entrées : **en cours**, pas terminée.

Cette passe est une vérification documentaire, pas un test de connexion ni un déploiement. La prochaine vague doit traiter les autres familles et spécialistes une par une, puis un test d'appel contrôlé ne sera possible qu'avec quota disponible.
