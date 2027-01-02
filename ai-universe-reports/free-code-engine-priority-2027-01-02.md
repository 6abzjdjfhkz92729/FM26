# AI Universe — priorité aux moteurs gratuits et à la programmation

Date de vérification : 2 janvier 2027  
Dépôt : `6abzjdjfhkz92729/FM26`

## Règles d'acceptation

1. Budget total : 0 €. Aucun abonnement, crédit prépayé, fournisseur externe payant ou bascule de facturation.
2. Identifiant exact présent dans le catalogue actif Cloudflare ou dans un fournisseur déjà configuré.
3. Appel compatible avec l'allocation Workers AI Free du compte.
4. Type du modèle distingué : spécialiste code, généraliste utile au développement, vision, audio, embeddings ou classification.
5. Le registre ne passe jamais un modèle à `active_verified` sans appel réel réussi. Pour la programmation, le test doit vérifier un résultat de code, pas seulement la présence d'une réponse.

## Ce que le catalogue Cloudflare confirme

Le catalogue Workers AI actuel présente 55 modèles répartis entre plusieurs tâches. Ce nombre n'est pas un nombre de chatbots : il inclut notamment embeddings, vision, audio, classification et décision structurée.

### Modèles les plus pertinents pour le code

| Modèle | Identifiant | Classe | Utilisation dans AI Universe |
|---|---|---|---|
| Qwen2.5-Coder 32B | `@cf/qwen/qwen2.5-coder-32b-instruct` | Spécialiste de code explicite | Priorité n°1, sélection individuelle et test de code à effectuer |
| GPT-OSS 120B | `@cf/openai/gpt-oss-120b` | Raisonnement généraliste, usages développeur | Test de code ; ne pas le présenter comme un modèle spécialisé |
| Qwen 3.8 27B | `@cf/qwen/qwen3.8-27b` | Généraliste agentique | Test de génération de code ; déjà présent dans le parc principal |
| GPT-OSS 20B | `@cf/openai/gpt-oss-20b` | Généraliste plus léger | Test de génération de code ; déjà présent dans le parc principal |
| GLM-4.7-Flash | `@cf/zai-org/glm-4.7-flash` | Généraliste rapide et multilingue | Test de génération de code ; déjà présent dans le parc principal |
| IBM Granite 4.0 H Micro | `@cf/ibm-granite/granite-4.0-h-micro` | Généraliste agentique / appels d'outils | Test de génération de code ; déjà présent dans le parc principal |
| Llama 3.3 70B | `@cf/meta/llama-3.3-70b-instruct-fp8-fast` | Généraliste | Test de génération de code ; déjà présent dans le parc principal |
| Mistral Small 3.1 24B | `@cf/mistralai/mistral-small-3.1-24b-instruct` | Généraliste | Test de génération de code ; déjà présent dans le parc principal |

**Conclusion technique :** dans le catalogue Workers AI actuel examiné, Qwen2.5-Coder 32B est le seul nouveau candidat clairement spécialisé en programmation que l'on peut retenir. Les sept autres entrées du banc d'essai sont des généralistes ou modèles agentiques évalués sur du code ; aucune ne doit être comptée comme « spécialiste code » sur la seule base de son nom.

### Modèles explicitement exclus

- `@cf/zai-org/glm-5.3`, `@cf/zai-org/glm-5.3-flash` et les autres identifiants listés comme nécessitant un moyen de paiement : exclus du budget 0 €.
- `@cf/moonshotai/kimi-k2.7-code` : exige une méthode de paiement selon la tarification Cloudflare ; exclu.
- `@cf/qwen/qwen3-30b-a3b-fp8` et `@cf/nvidia/nemotron-3-120b-a12b` : dépréciés depuis le 20 novembre 2026 ; retirés du registre de sélection.
- `@cf/meta/llama-3.2-11b-vision-instruct` : modèle visible dans le catalogue, mais l'acceptation des conditions de licence Meta et Cloudflare par le titulaire du compte est requise avant tout appel. Il reste non sélectionnable tant que cette étape n'est pas faite.
- `@cf/google/gemma-3-12b-it` : absent du catalogue Workers AI actif consulté ; ne pas ajouter sur la seule base d'un ancien identifiant ou d'une fiche non actuelle.
- Les poids ouverts sans endpoint hébergé ne sont pas considérés comme une intégration Cloudflare gratuite : il faut une machine et un serveur d'inférence.

## Quota et coût réel

Workers AI Free inclut 10 000 Neurons par jour, partagés entre les modèles du compte. Le compteur est remis à zéro à 00:00 UTC. Au-delà, les appels échouent sur Free ; aucun dépassement payant ne doit être déclenché. Les tarifs par million de tokens peuvent être affichés pour un modèle, mais le compte Free est limité à son allocation quotidienne.

Le précédent rapport de test réel du dépôt signale que Qwen2.5-Coder 32B avait été bloqué par le quota ou une indisponibilité temporaire. Cela ne constitue pas un test réussi. Aucun des nouveaux moteurs ne doit être marqué actif sur cette seule base.

## Changements techniques dans cette branche

- Retrait des identifiants Qwen3 30B A3B et Nemotron 3 120B dépréciés.
- Conservation de cinq modèles supplémentaires en sélection individuelle et en attente de test réel ; aucun n'est routé automatiquement en secours.
- Ajout du rôle « Développeur logiciel · mode code » dans le chat AI Universe, avec consigne de fournir un code complet, emplacement d'intégration, vérifications et limites explicites.
- Augmentation du budget de réponse du mode développeur pour permettre des blocs de code plus utiles.
- En mode code collaboratif standard, les deux moteurs de base sont utilisés ; le Conseil de sept reste une action distincte.
- Ajout d'un banc d'essai séquentiel sur huit moteurs, qui demande la même fonction JavaScript `isEven(n)` et vérifie que la réponse contient effectivement sa définition.
- Arrêt immédiat du banc d'essai sur quota, limite ou erreur d'autorisation.
- La route `/models` maintient `active_verified: 0` tant qu'aucun résultat de test réel n'est confirmé ; les statuts de sélection ne sont pas assimilés à une activation.

## Sources officielles

- Catalogue Workers AI : https://developers.cloudflare.com/workers-ai/models/
- Fiche Qwen2.5-Coder 32B : https://developers.cloudflare.com/workers-ai/models/qwen2.5-coder-32b-instruct/
- Tarification Workers AI : https://developers.cloudflare.com/workers-ai/platform/pricing/
- Dépréciations Cloudflare du 20 novembre 2026 : https://developers.cloudflare.com/changelog/post/2026-11-05-planned-model-deprecations/


## Moteur supplémentaire sans quota Cloudflare : exécution locale WebGPU

L'interface contient une option locale séparée : `Qwen2.5-Coder-1.5B-Instruct-q4f16_1-MLC`, exécutée avec WebLLM dans le navigateur via WebGPU.

- La liste officielle WebLLM contient cette variante quantifiée ; la mémoire GPU estimée est d'environ 1,6 Go et le contexte configuré est limité à 4 096 tokens.
- Le modèle est chargé à la demande : aucun téléchargement n'est lancé tant que l'utilisateur n'a pas choisi l'option locale et envoyé un message.
- Le premier usage télécharge les fichiers du modèle ; les appels suivants peuvent réutiliser les ressources mises en cache par le navigateur.
- WebGPU est obligatoire. Si l'API `navigator.gpu` est absente ou si l'initialisation échoue, l'interface affiche une erreur et conserve les modèles Cloudflare.
- Un appel local de vérification demande une fonction JavaScript `isEven`. L'option n'est marquée « test réussi sur cet appareil » que si la réponse réelle contient la fonction demandée.
- Ce moteur local n'est pas compté dans `/models` ni dans `active_verified` du Worker : le succès ne prouve que le fonctionnement sur le navigateur et l'appareil courants.

Cette voie est sans coût d'inférence cloud et sans API key, mais elle dépend des capacités GPU locales et du téléchargement initial. Elle ne doit pas être présentée comme une disponibilité universelle.

Sources :
- WebLLM — liste des modèles intégrés : https://webllm.mlc.ai/models/
- WebLLM — installation CDN et compatibilité WebGPU : https://webllm.mlc.ai/docs/user/get_started.html
- WebLLM — chargement et exécution d'un modèle : https://webllm.mlc.ai/docs/user/basic_usage.html
- Qwen2.5-Coder 1.5B Instruct — fiche et licence Apache 2.0 : https://huggingface.co/Qwen/Qwen2.5-Coder-1.5B-Instruct
