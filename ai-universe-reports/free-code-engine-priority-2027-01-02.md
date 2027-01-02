# AI Universe — moteurs gratuits orientés programmation

Date : 2 janvier 2027  
Branche : `feat/free-local-coding-models`

## Règles d'acceptation

1. Budget cible : 0 €. Aucun abonnement, crédit prépayé, fournisseur d'inférence payant ou activation de facturation.
2. Un identifiant de modèle doit exister dans le catalogue actif du moteur retenu.
3. Les modèles Cloudflare restent soumis à l'allocation Free commune du compte ; une entrée catalogue ne garantit pas que le compte dispose encore de Neurons.
4. Le statut « actif vérifié » exige un appel réel réussi. Pour la programmation, le test doit vérifier une structure de code attendue.
5. Les modèles exécutés localement sont suivis séparément : leur résultat vaut seulement pour le navigateur et l'appareil qui ont réussi le test.

## Cloudflare Workers AI : ce que l'on retient

Le catalogue Workers AI contient différentes familles de tâches ; son nombre total n'est pas le nombre de chatbots. Il inclut aussi embeddings, vision, audio, classification, traduction et décision structurée.

| Modèle | Identifiant | Classe | Décision |
|---|---|---|---|
| Qwen2.5-Coder 32B | `@cf/qwen/qwen2.5-coder-32b-instruct` | Spécialiste de programmation explicite | Priorité cloud n°1 ; appel réel à confirmer |
| GPT-OSS 120B | `@cf/openai/gpt-oss-120b` | Raisonnement généraliste, évalué en code | Test de génération de code ; pas un spécialiste |
| Qwen 3.8 27B | `@cf/qwen/qwen3.8-27b` | Généraliste agentique | Test de génération de code |
| GPT-OSS 20B | `@cf/openai/gpt-oss-20b` | Généraliste compact | Test de génération de code |
| GLM-4.7-Flash | `@cf/zai-org/glm-4.7-flash` | Généraliste rapide | Test de génération de code |
| IBM Granite 4.0 H Micro | `@cf/ibm-granite/granite-4.0-h-micro` | Généraliste agentique / appels d'outils | Test de génération de code |
| Llama 3.3 70B | `@cf/meta/llama-3.3-70b-instruct-fp8-fast` | Généraliste | Test de génération de code |
| Mistral Small 3.1 24B | `@cf/mistralai/mistral-small-3.1-24b-instruct` | Généraliste | Test de génération de code |

Seul Qwen2.5-Coder 32B est décrit comme spécialiste code dans ce groupe. Les sept autres sont des généralistes testés sur un exercice de programmation. Ils ne doivent pas être présentés comme des codeurs spécialisés.

## Test de génération Cloudflare

Le Worker possède maintenant un contrôle manuel de huit modèles. Chaque moteur reçoit la même consigne de générer une fonction JavaScript `isEven(n)`, avec une limite de 120 tokens. Un résultat n'est `call-tested` que si :
- l'appel réel `env.AI.run` réussit ;
- la réponse contient une déclaration de fonction `isEven(n)` (ou une fonction fléchée correspondante) et une expression de parité (`% 2` ou `& 1`).

Les tests sont séquentiels. Une erreur de quota, de limite, de paiement requis ou d'autorisation arrête immédiatement le lot. La CI des pull requests ne déploie pas le Worker et ne déclenche pas ce test ; le workflow de déploiement conserve un déclenchement manuel et opt-in pour les inférences.

Le test n'a pas été lancé pendant la préparation de cette PR afin de ne pas consommer le quota du compte. Aucun des nouveaux moteurs cloud n'est donc déclaré actif dans ce rapport.

## Modèles locaux Qwen2.5-Coder via WebLLM / WebGPU

Quatre variantes quantifiées sont intégrées dans le sélecteur AI Universe :

| Variante locale | Mémoire GPU estimée dans la liste WebLLM |
|---|---:|
| Qwen2.5-Coder 0.5B | 945 Mo |
| Qwen2.5-Coder 1.5B | 1,6 Go |
| Qwen2.5-Coder 3B | 2,4 Go |
| Qwen2.5-Coder 7B | 5 Go |

Ces variantes tournent sur l'appareil via WebGPU. Elles ne font pas d'appel au Worker Cloudflare et ne consomment donc pas son quota Neurons. Le navigateur doit prendre en charge WebGPU et disposer d'assez de mémoire GPU. Le premier usage, après sélection explicite et envoi d'un message, télécharge le modèle ; le cache du navigateur peut accélérer les usages suivants.

Chaque variante passe un test réel local : elle doit générer la fonction JavaScript demandée et une expression de parité avant que l'interface affiche « test réussi sur cet appareil ». Ce résultat local n'est pas inscrit dans le registre Worker et ne change pas `active_verified`.

## Coût et exclusions

- Workers AI Free fournit une allocation de 10 000 Neurons par jour, partagée entre les modèles du compte. Le dépassement bloque les appels Free ; AI Universe ne doit pas activer un plan payant ou contourner une limite.
- GLM-5.3, DeepSeek V4.1 Flash et Kimi K2.7 Code sont exclus lorsqu'un plan payant ou des crédits prépayés sont requis.
- Qwen3 30B A3B et NVIDIA Nemotron 3 120B sont indiqués comme dépréciés dans les données du projet ; ils ne sont pas routés.
- Llama 3.2 Vision reste soumis à une acceptation explicite des conditions de licence Meta et de l'AUP Cloudflare par le titulaire du compte ; il n'est pas ajouté à la sélection avant cela.
- Mistral 7B Instruct v0.2 LoRA reste non sélectionnable tant que son coût exact n'est pas confirmé ; une fiche catalogue ne garantit pas un coût de 0 €.
- Swiss AI Apertus et EuroLLM restent à part tant que l'accès sur demande n'est pas accordé et vérifié pour le compte.
- Les modèles ouverts sans endpoint hébergé nécessitent un runtime local/serveur dédié ; ils ne sont pas comptés comme moteurs Cloudflare gratuits disponibles.

## Registre

Le Worker garde `active_verified: 0` tant qu'un appel réel n'a pas été réussi et pris en compte. Les statuts « configuré » et « sélectionnable » ne signifient jamais « actif ».

## Sources officielles

- Catalogue Cloudflare Workers AI : https://developers.cloudflare.com/workers-ai/models/
- Fiche Qwen2.5-Coder 32B sur Cloudflare : https://developers.cloudflare.com/workers-ai/models/qwen2.5-coder-32b-instruct/
- Tarification Workers AI : https://developers.cloudflare.com/workers-ai/platform/pricing/
- Dépréciations Cloudflare : https://developers.cloudflare.com/changelog/post/2026-11-05-planned-model-deprecations/
- Modèles WebLLM et VRAM estimée : https://webllm.mlc.ai/models/
- WebLLM — initialisation de CreateMLCEngine et génération : https://webllm.mlc.ai/docs/user/basic_usage.html
- WebLLM — WebGPU et CDN : https://webllm.mlc.ai/docs/user/get_started.html
- Qwen2.5-Coder — fiche et licence : https://huggingface.co/Qwen/Qwen2.5-Coder-1.5B-Instruct
