# AI Universe — priorité aux moteurs gratuits et à la programmation

Date du contrôle : 2 janvier 2027  
Périmètre : modèles actuellement publiés dans le catalogue Cloudflare Workers AI et réutilisables avec le binding `env.AI` déjà présent dans le Worker.

## Règles d'acceptation

1. Aucun fournisseur, compte, crédit prépayé ou service facturable supplémentaire.
2. Le modèle doit apparaître dans le catalogue actuellement publié, avec un identifiant exact.
3. Il doit être utilisable avec l'allocation Workers Free sans exiger un plan payant.
4. Le type de tâche doit être correctement identifié : génération de code, chat généraliste, vision, audio, embeddings ou décision structurée.
5. Le registre ne passe jamais un modèle à `active_verified` après son seul ajout au code. Il faut un appel réel réussi ; pour un modèle de programmation, le test doit aussi vérifier un résultat de code minimal.

## Ce que le catalogue confirme

Le catalogue Workers AI affichait 55 modèles lors de cette vérification, mais le total comprend plusieurs types de tâches : texte, embeddings, vision, audio, classification et décision structurée. Les 55 entrées ne représentent donc pas 55 moteurs de chat ou de programmation interchangeables.

### Priorité programmation

| Modèle | Identifiant | Qualification | Décision |
|---|---|---|---|
| Qwen2.5-Coder 32B | `@cf/qwen/qwen2.5-coder-32b-instruct` | LLM explicitement spécialisé en code | Priorité n°1 ; déjà ajouté à la sélection, en attente d'un test réel réussi |
| GPT-OSS 120B | `@cf/openai/gpt-oss-120b` | Modèle généraliste de raisonnement avec cas d'usage développeur | Priorité n°2 ; utile pour le code, mais pas un spécialiste de code |
| GPT-OSS 20B | `@cf/openai/gpt-oss-20b` | Modèle généraliste plus léger, documentation orientée développeurs | Déjà présent dans le parc existant |
| IBM Granite 4.0 H Micro | `@cf/ibm-granite/granite-4.0-h-micro` | Modèle léger pour suivi d'instructions, appels d'outils et workflows agentiques | Déjà présent ; rôle de soutien technique/agentique, pas classé comme spécialiste du code |

**Constat :** parmi les modèles du catalogue actuel examinés, Qwen2.5-Coder 32B est le seul nouveau modèle explicitement spécialisé en programmation qui soit retenu dans le périmètre Workers Free. GPT-OSS 120B est un moteur développeur généraliste complémentaire, pas un deuxième modèle spécialisé.

Les autres modèles généralistes déjà présents — GLM-4.7-Flash, Qwen 3.8 27B, Llama 3.3 70B et Mistral Small 3.1 — peuvent aider sur des tâches de développement, mais ne sont pas comptés comme modèles spécialisés en code sur la seule base de leur nom ou de leur taille.

### Modèles exclus du périmètre à 0 €

Les identifiants suivants exigent un plan Workers Paid ou des crédits AI Gateway prépayés selon la page tarifaire Cloudflare, et sont donc exclus :
- `@cf/zai-org/glm-5.2`
- `@cf/zai-org/glm-5.3`
- `@cf/zai-org/glm-5.3-flash`
- `@cf/moonshotai/kimi-k2.7-code`
- `@cf/moonshotai/kimi-k2.6`
- modèles DeepSeek V4 indiqués dans la liste des modèles payants obligatoires

Le tutoriel Cloudflare consacré à DeepSeek Coder mentionne des identifiants `@hf/thebloke/deepseek-coder-6.7b-...`, mais ceux-ci ne figurent pas dans le catalogue actif examiné ici. Ils ne sont donc pas ajoutés au routage sans confirmation officielle de disponibilité actuelle.

Les modèles uniquement téléchargeables ne sont pas intégrés comme moteurs opérationnels : ils nécessitent un hôte d'inférence compatible, qui n'est pas fourni gratuitement par le dépôt.

## Quota gratuit et comportement

- Workers Free inclut 10 000 Neurons par jour, partagés entre tous les modèles et les appels du compte.
- Le quota est remis à zéro à 00:00 UTC.
- Au-delà de la limite, les requêtes Free échouent ; AI Universe ne doit pas basculer vers un plan payant.
- Le dernier rapport de test réel du dépôt signale que le test Qwen2.5-Coder a été bloqué par le quota ou une indisponibilité temporaire. GPT-OSS 120B et les autres candidats n'ont alors pas été appelés.
- En conséquence, aucun des nouveaux modèles n'est déclaré actif sur la base de cette vérification.

## Changements techniques préparés dans cette branche

- Le chat contient maintenant un rôle « Développeur logiciel · mode code » avec des instructions qui demandent du code complet, une explication d'intégration et des vérifications réalistes.
- Le mode programmation collaboratif s'appuie sur les deux moteurs de base et n'appelle pas automatiquement les modèles facultatifs ; cela limite la consommation du quota commun.
- Le smoke test teste sept moteurs séquentiellement. Les deux premières requêtes portent sur une petite fonction JavaScript et vérifient que le résultat contient bien la fonction demandée. Les cinq autres requêtes sont des vérifications très courtes de disponibilité.
- Le lot s'arrête dès qu'une erreur de quota, de permission ou de facturation obligatoire est détectée.
- Un appel réussi au smoke test ne passe pas à lui seul un modèle à `active_verified` : le statut doit aussi être reporté et confirmé dans le registre.

## Sources officielles consultées

- Catalogue Workers AI : https://developers.cloudflare.com/workers-ai/models/
- Fiche Qwen2.5-Coder 32B : https://developers.cloudflare.com/workers-ai/models/qwen2.5-coder-32b-instruct/
- Tarification Workers AI et liste des modèles exigeant un plan payant : https://developers.cloudflare.com/workers-ai/platform/pricing/
- Dépréciations Cloudflare du 20 novembre 2026 : https://developers.cloudflare.com/changelog/post/2026-11-05-planned-model-deprecations/
- Fiche GLM-5.3 et statut d'accès : https://developers.cloudflare.com/changelog/product/workers-ai/

## Mise à jour complémentaire — moteur spécialisé

- Ajout de Llama Guard 3 8B (@cf/meta/llama-guard-3-8b) comme moteur spécialisé de classification de sécurité, et non comme assistant de programmation.
- Le modèle est sélectionnable individuellement avec une consigne de classification ; il reste configured-awaiting-live-test jusqu’à une réponse réelle contrôlée.
- Le modèle est dans le catalogue officiel Cloudflare. Son coût est imputé au quota Workers AI commun ; il n’est pas annoncé comme illimité ni actif.
- Retrait de Gemma 3 12B de la sélection et du smoke test : il n’apparaît plus dans le catalogue courant des modèles, même si une ancienne ligne tarifaire existe encore.
- Aucun nouveau modèle de programmation spécialisé supplémentaire n’est confirmé dans le catalogue courant : Qwen2.5-Coder 32B reste le candidat spécialisé principal. GPT-OSS 120B, GPT-OSS 20B, Qwen 3.8 27B, Granite et Llama 3.3 sont des modèles généralistes utilisables pour aider au développement.

## Modèles à accès restreint — non comptés comme disponibles

Cloudflare indique que les deux modèles ci-dessous nécessitent de remplir un formulaire de demande d'accès. Ils ne sont donc pas exposés dans le sélecteur ni comptés parmi les moteurs immédiatement accessibles :

- `@cf/swiss-ai/apertus-v1.5-8b` — Swiss AI Apertus 1.5 8B.
- `@cf/utter-project/eurollm-9b-it` — EuroLLM 9B.

Ils restent dans le registre des candidats avec le statut `access-request-required`. Aucun accès n'est supposé accordé. Sources officielles : https://developers.cloudflare.com/workers-ai/models/apertus-v1.5-8b/ et https://developers.cloudflare.com/workers-ai/models/eurollm-9b-it/.
