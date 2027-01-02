# AI Universe — audit de préparation au déploiement
Date : 1er janvier 2027
Sources de travail : `100-model-engine-research.md`, `tri-93-models.md`, `verification-batch-01.md`, source du Worker.

## Résultat exécutif

**Aucun des nouveaux candidats n'est prêt pour une activation en production aujourd'hui.** Cela ne signifie pas que les modèles sont mauvais : cela signifie qu'aucun des candidats n'a encore passé, depuis AI Universe, les contrôles d'accès, de coût, d'adaptateur et d'appel réel exigés.

- Candidats Cloudflare examinés dans le lot précédent : 14.
- Modèles de code supplémentaires examinés dans le lot précédent : 6.
- Nouveaux modèles configurés : 0.
- Nouveaux appels réussis depuis AI Universe : 0.
- Nouveaux modèles activés : 0.
- Les sept modèles existants restent configurés, mais pas tous récemment testés.

## Important : le « 93 » doit être réconcilié

Le fichier de tri annonce 93 entrées (70 familles/candidats + 23 spécialistes), mais l'inventaire maître dédoublonné contient une section consolidée antérieure de 47 familles/candidats + 5 spécialistes, puis plusieurs vagues d'ajouts. Les lots de tri répètent également certains noms (ex. Llama Guard, Clairic, Clef, PhoneLLM et Llama Vision apparaissent dans plusieurs catégories), et regroupent des variantes sous une même famille. Le nombre 93 est donc un **volume de travail documentaire**, pas une preuve de 93 familles indépendantes. Le registre technique devra compter séparément familles, checkpoints, fournisseurs et adaptateurs.

## Règles d'acceptation

Un candidat est « prêt à déployer » seulement si les six conditions sont satisfaites :
1. Identifiant et version exacts confirmés dans le catalogue actuel du fournisseur.
2. Licence et conditions d'utilisation compatibles avec le projet.
3. Accès autorisé pour le compte et l'âge de l'utilisateur, sans contournement.
4. Coût total démontré à 0 € dans le scénario d'utilisation retenu (pas seulement un crédit d'essai).
5. Hébergement réel disponible et adaptateur compatible avec le type de tâche.
6. Appel réel réussi, réponse validée et gestion d'erreur testée.

Aucun modèle ne reçoit le statut `ready` sur la seule base d'une model card ou de poids téléchargeables.

## A. Candidats hébergés dans Workers AI

| Entrée du tri | Accès / hébergement | Coût / licence / compatibilité | Statut |
|---|---|---|---|
| Qwen2.5-Coder 32B | Cloudflare-hosted, identifiant exact documenté | Licence Apache 2.0 ; consommation en Neurons ; appel Worker non testé | `catalogue`, candidat prioritaire, pas `ready` |
| Llama 4 Scout | Fiche Workers AI documentée | Conditions Meta Llama à archiver ; entrée multimodale à tester | `catalogue`, licence/format à vérifier |
| Llama 3.2 Vision 11B | Fiche Workers AI documentée | Adaptateur image requis ; conditions Meta à archiver | `catalogue`, adaptateur à faire |
| Gemma SEA-LION v4 27B | Fiche Workers AI documentée | Conditions Gemma/SEA-LION à archiver ; consommation quota | `catalogue`, licence à finaliser |
| Llama Guard 3 8B | Fiche Workers AI documentée | Classificateur de sécurité, pas assistant généraliste ; adaptateur de modération requis | `catalogue`, spécialiste |
| Clairic / Clairic Flash | Fiches Workers AI ; certains statuts Preview/Early Research Preview | Conditions Preview et schémas JSON à valider | `preview`, pas production |
| Clef / Clef 2 / Clef Flash / Clef Omni | Fiches Workers AI / documentation decision models | Modèles de décision structurée ; adaptateur spécifique, pas routeur chat ; disponibilité/tarif exact de chaque variante à confirmer | `specialist`, adaptateur requis |
| PhoneLLM Mini Alpha 2 | Fiche Workers AI documentée | Audio/voix ; adaptateur audio requis ; conditions à archiver | `specialist`, adaptateur requis |
| Mistral 7B Instruct v0.2 LoRA | Fiche catalogue retrouvée | Prix exact et conditions du LoRA non confirmés | `blocked-pending-price` |
| GPT-OSS 120B | Fiche Workers AI retrouvée | Variante de GPT-OSS 20B déjà dans le parc ; forte charge et doublon de famille ; licence/version à archiver | `variant`, pas nouvelle famille |
| Apertus 1.5 8B | Accès sur demande | Autorisation non obtenue | `blocked-access-request` |
| EuroLLM 9B Instruct | Accès sur demande | Autorisation non obtenue | `blocked-access-request` |

### Quota Cloudflare — décision

Workers AI Free fournit 10 000 Neurons par jour, partagés entre tous les modèles. Au-delà, les requêtes échouent sur Free ; le plan Paid est nécessaire pour dépasser la limite. Certains modèles exigent un plan payant ou des crédits prépayés et sont exclus du budget 0 €. La disponibilité catalogue ne garantit ni l'accès du compte ni un quota suffisant pour un test complet.

Sources :
- https://developers.cloudflare.com/workers-ai/platform/pricing/
- https://developers.cloudflare.com/workers-ai/models/
- https://developers.cloudflare.com/workers-ai/platform/errors/
- https://developers.cloudflare.com/changelog/post/2026-11-05-planned-model-deprecations/

## B. Familles de programmation et d'ingénierie logicielle

| Famille / entrée | Licence / accès documenté | Hébergement | Statut de déploiement |
|---|---|---|---|
| Qwen3-Coder / Qwen3-Coder-Next | Apache 2.0 pour Qwen3-Coder-Next | Auto-hébergement GPU ; aucune API gratuite durable confirmée | `needs-hosting` |
| IBM Granite 4.2 | Apache 2.0 selon les fiches ; même famille Granite déjà représentée dans le Worker | Auto-hébergement ou fournisseur à vérifier | `variant-needs-hosting` |
| StarCoder2 | BigCode OpenRAIL-M v1 ; obligations à lire | Auto-hébergement ; pas d'endpoint gratuit vérifié | `needs-hosting-license-review` |
| DeepSeek-Coder-V2 | Licence dédiée DeepSeek ; texte exact à archiver | Auto-hébergement/vLLM ; API payante | `needs-hosting-license-review` |
| Devstral Small 2 24B | Apache 2.0 | Fiche validée pour une RTX 4090 ou Mac 32 Go ; aucun endpoint gratuit hébergé confirmé | `needs-hosting` |
| Devstral 2 123B | Licence modifiée MIT ; conditions à lire | Matériel multi-GPU important ou service externe | `needs-hosting` |
| CodeGemma | Conditions Gemma à accepter ; pas Apache 2.0 | Auto-hébergement ou fournisseur autorisé | `needs-hosting-license-review` |
| Ai2 SERA (8B/14B/32B et GA) | Apache 2.0 ; variantes d'une famille | Modal ou endpoint vLLM ; Modal nécessite un environnement/compute facturable | `needs-hosting` |
| Amazon LAR 9B/27B | Apache 2.0 dans la fiche citée | Auto-hébergement GPU ; aucune voie gratuite permanente confirmée | `needs-hosting` |
| JetBrains Mellum 2.1 | Apache 2.0 | Fiches ouvertes ; service JetBrains n'est pas une API publique gratuite réutilisable démontrée | `needs-hosting` |
| Microsoft AesCode 8B/32B | Apache 2.0 | AesCode 32B requiert environ 65 Go de mémoire accélérateur BF16 selon le rapport | `needs-hosting` |
| IQuest-Q1 | Licence spécifique IQuest-Q1 | 320B total/15B actifs ; serveur multi-GPU et parseur outils requis | `needs-hosting-license-review` |
| Cohere North Mini Code | Apache 2.0 | 30B-A3B ; aucun endpoint gratuit durable confirmé | `needs-hosting` |
| Ornith 1.0 | MIT selon fiche officielle ; plusieurs tailles regroupées | Modèles jusqu'à 397B ; serveur adapté requis | `needs-hosting` |
| Recursive Flint 1.1 | Poids ouverts ; licence à archiver depuis le dépôt exact | vLLM/serveur local ; outil agentique à isoler | `needs-hosting-license-review` |
| Xiaomi MiMo / MiMo-V2.6-Distill-Qwen-9B | MIT indiqué sur la fiche du checkpoint | Auto-hébergement ; aucun endpoint gratuit vérifié | `needs-hosting` |
| Xing4.1 | Identité exacte et licence à réconcilier avec la fiche officielle du registre | Hébergement non démontré | `needs-verification` |
| EKA-1 | Apache 2.0 rapportée ; model card et conditions à archiver | Checkpoint BF16 volumineux ; GPU requis | `needs-hosting` |
| FLUNG 8B | CC BY-NC 4.0 | Non commercial seulement | `blocked-commercial-use` |
| Reflection Beam | Apache 2.0 annoncée dans l'inventaire | Modèle massif ; infrastructure GPU importante | `needs-hosting` |
| Amazon Ergo | Poids ouverts ; licence exacte à archiver | Checkpoint cité d'environ 626 Go ; Bedrock payant | `blocked-zero-cost` |
| Motif 3 | Identité/version/licence à revalider | Hébergement non démontré | `needs-verification` |
| Ripple-65B Preview | Preview ; licence et stabilité à confirmer | Serveur lourd requis | `preview-needs-hosting` |
| Ling 3.1 Flash | Identité et endpoint exacts à confirmer | Hébergement gratuit non démontré | `needs-verification` |
| Mistral Large 4 | Licence et endpoint exacts à vérifier ; API à coût potentiel | Pas d'hébergement gratuit AI Universe confirmé | `blocked-zero-cost-pending-check` |
| K2-Horizon | Apache 2.0 selon les fiches de famille ; tailles jusqu'à 375B | Auto-hébergement ; API partenaire pas synonyme de gratuité | `needs-hosting` |

## C. Généralistes, raisonnement et agents polyvalents

| Famille / entrée | Accès / licence / coût | Hébergement et décision |
|---|---|---|
| MiniMax M3.1 Flash | NVIDIA affiche un Free Endpoint au moment de la vérification ; conditions d'âge, quota et durée à confirmer | `prototype-only-pending-terms`, pas production prête |
| NVIDIA Nemotron 3.5 (Super VL/Bolt/Lightning) | Plusieurs endpoints NVIDIA marqués Free Endpoint ; variantes à dédupliquer ; termes trial/API à vérifier | Les poids nécessitent infrastructure ; endpoint d'essai non assimilé à une garantie de production |
| GLM-5.3 Flash | NVIDIA affiche un Free Endpoint ; l'API Z.AI et les conditions du fournisseur restent distinctes | `prototype-only-pending-terms` |
| GLM-4.5 Flash | Z.AI affiche le prix gratuit dans sa grille consultée | Accès/âge/quotas et API externe non vérifiés depuis AI Universe |
| GLM-4.6V Flash | Z.AI affiche le prix gratuit dans sa grille consultée | Vision ; adaptateur séparé et conditions à vérifier |
| Step-5 Preview | NVIDIA Free Endpoint affiché ; preview et conditions d'accès à confirmer | `preview-prototype-only` |
| Inkling 2 Mini/Small | NVIDIA Free Endpoint affiché ; compte et limites à vérifier | `prototype-only-pending-terms` |
| Kimi K3.1 Pro | NVIDIA affiche Free Endpoint mais aussi Downloadable ; disponibilité endpoint à confirmer | `endpoint-ambiguous`, ne pas router avant test |
| DeepSeek V4.1 Flash | Certains IDs Cloudflare sont explicitement Workers Paid/credits only | `blocked-zero-cost` pour ces IDs |
| Nemotron 3 Ultra 550B | NIM Developer gratuit pour expérimentation selon termes ; production NIM Certified Production Branch requiert abonnement NVIDIA AI Enterprise | `prototype-only-needs-hosting` |
| Qwen-SEA-LION v5 | API POC gratuite, limitée à 10 appels/min ; production via partenaires | `prototype-only`, pas gratuit permanent de production |
| Cohere Command A+ | Apache 2.0 selon fiche ; configuration BF16 très lourde | `needs-hosting` |
| Tencent Hunyuan Hy4 Preview | Apache 2.0 selon fiche ; 770B total/49B actifs | `preview-needs-hosting` |
| Meta Muse Glimmer | Famille ouverte multimodale ; conditions et besoins mémoire à archiver | `needs-hosting` |
| Atria Dawn Preview | Preview ; licence, stabilité et endpoint à revalider | `preview-needs-verification` |
| Intern-S2 Preview 397B | Preview et très grande taille ; aucun endpoint gratuit confirmé | `preview-needs-hosting` |
| K-EXAONE 2.0 | Licence et fiche exacte à archiver ; poids ouverts ne prouvent pas l'inférence gratuite | `needs-hosting-license-review` |
| Olmo 3 | Conditions de la variante exacte à vérifier | Auto-hébergement/endpoint non confirmé |
| A.X LLM Series | Famille à variantes ; licence et endpoint de la version exacte à archiver | `needs-verification` |
| Ring / Ming | Familles Ant Group ; modèles/checkpoints à dédupliquer et licence exacte à archiver | `needs-hosting-license-review` |
| Arcee Neo | Fiche de famille à archiver ; aucun endpoint gratuit confirmé | `needs-hosting` |
| River | Fiche et version exacte à revalider | `needs-verification` |
| HyperCLOVA X | Conditions d'accès et licence commerciale à vérifier ; service fournisseur non présumé gratuit | `blocked-pending-terms` |
| Olmicro | Fiche officielle et poids documentés ; capacité d'hébergement AI Universe non démontrée | `needs-hosting` |

## D. Outils spécialisés — ne pas les brancher au chat général

| Outil / famille | Tâche | Préparation requise |
|---|---|---|
| NVIDIA Nemotron Decision 8B | Décision/scoring | Schéma d'entrée-sortie, endpoint et licence à vérifier |
| Perplexity Decider v1.3 | Décision/scoring | Endpoint NVIDIA marqué Free Endpoint ; conditions et quota à vérifier |
| Sarvam-Prism | Scoring probabiliste | Apache 2.0 selon fiche ; besoin mémoire GPU important ; `needs-hosting` |
| SPECTER3 | Embeddings/recherche documentaire | Pipeline embeddings, index vectoriel et licence à vérifier |
| Clipstral | Embeddings multimodaux | Apache 2.0 selon Mistral ; calcul d'indexation requis ; pas chatbot |
| Molmo 2 / Molmo 3 / MolmoWeb 2 | Vision et interfaces | Adaptateur image/vision, matériel et licence de chaque checkpoint |
| Phi-4 Reasoning Vision | Raisonnement visuel | Entrées image et matériel à vérifier ; adaptateur vision |
| Granite Docling V2 | Conversion documentaire | Apache 2.0 ; adaptateur document/OCR et validation des sorties |
| Unlimited-SVG | Image vers SVG | MIT indiqué ; modèle spécialisé, GPU et validation SVG requise |
| Fara 1.5 | Interaction d'interface | Bac à sable, permissions strictes et tests de sécurité |
| MiniCPM-o | Audio/multimodal | Adaptateur audio/vidéo, licence et runtime |
| LLaDA3.0 | Multimodal/génération | Modalité et interface d'inférence à confirmer |
| Chronos-3 | Prévision séries temporelles | Apache/conditions du dépôt à archiver ; adaptateur forecast, pas chat |
| Kumo Tabular / Relational | Prédiction tabulaire/relationnelle | Endpoint NVIDIA Free Endpoint affiché ; schéma data et limites à vérifier |
| Fastino GLiNER2 PII | Détection données personnelles | Endpoint NVIDIA Free Endpoint affiché ; adaptateur PII et tests faux positifs |
| PAN 2 / FastPAN2 | Simulation/modèle du monde | Identité, licence, poids et hébergement à vérifier |
| SeedWorld 1.0 Preview | Simulation/modèle du monde | Preview ; licence et ressources à vérifier |
| NVIDIA Cosmos 3 | Modèle du monde/vidéo | Ressources GPU et licence du checkpoint à vérifier |
| Hy-Nomas | Modèle spatial/monde | Fiche, licence et runtime à confirmer |
| FAR-1 | Modèle spatial/monde | Fiche et environnement à confirmer |
| DR Tulu 2 | Recherche documentaire | Pipeline retrieval, licence et hébergement à vérifier |
| MedGemma 2 | Recherche santé | Conditions Google spécifiques ; ne pas utiliser pour des décisions médicales ; adaptateur séparé |
| Fastino GLiNER2 PII | Extraction de données personnelles | Compte comme une seule spécialité, même si listé dans plusieurs lots |
| Llama Guard 3 / Clairic / Clef / PhoneLLM / Llama Vision | Référencés aussi en Lot A | Doublons inter-lots : ne pas les compter une deuxième fois |

## E. Accès temporaires, restrictions et exclusions

- NVIDIA NIM : endpoints hébergés marqués Free Endpoint et accès développeur gratuit pour prototypage ; les offres NIM et NIM Certified Production Branch ne sont pas équivalentes. La production stable/certifiée peut exiger NVIDIA AI Enterprise.
- SEA-LION : API POC gratuite, limitée à 10 appels/min ; production via partenaires. Ne pas traiter le POC comme un endpoint gratuit illimité.
- Hugging Face Inference Providers : les comptes Free n'ont pas de crédits mensuels inclus ; achat de crédits requis pour l'inférence hébergée.
- Google Gemini API et OpenRouter : exclus de ce projet pour raisons d'éligibilité d'âge ; aucun compte ni contournement ne doit être proposé.
- Alibaba Cloud Model Studio : allocation de bienvenue limitée et risque de facturation après période/région ; exclu du critère « gratuit durable sans risque ».
- Groq : les modèles de génération listés avec prix par token ne sont pas automatiquement gratuits.
- FLUNG 8B : non-commercial uniquement, exclu si le jeu est distribué commercialement.
- Apertus/EuroLLM : accès sur demande non accordé.
- Previews et modèles dépréciés : pas de production sans garantie de disponibilité et de support.

## F. Décision de déploiement

### Peuvent être étudiés en premier
1. Qwen2.5-Coder 32B via Workers AI, sous contrôle strict des Neurons et après vérification de licence/compte.
2. Llama 4 Scout et Gemma SEA-LION, après revue de licence et test de l'entrée/sortie.
3. Llama 3.2 Vision, uniquement avec adaptateur vision.
4. Les modèles NVIDIA Free Endpoint pour un essai technique uniquement, après vérification des conditions du compte et du statut de l'endpoint.
5. Les modèles spécialisés Cloudflare Clef/Clairic comme outils séparés, pas comme chatbots.

### Pas prêts sans matériel ou fournisseur d'inférence
Qwen3-Coder-Next, Devstral Small 2, SERA, StarCoder2, Granite 4.2, DeepSeek-Coder-V2, Amazon LAR, Mellum, AesCode, IQuest-Q1, North Mini Code, Ornith, Flint, MiMo, EKA-1, Beam, Ergo, Command A+, Hy4, Muse Glimmer, K2-Horizon, et la plupart des familles généralistes ouvertes.

### Pas activables au titre du budget 0 €
Modèles nécessitant Workers Paid/crédits prépayés, APIs payantes, hébergement GPU facturable, accès sur demande non accordé, conditions d'âge incompatibles, ou licence incompatible avec l'usage.

## G. Prochaines étapes techniques

1. Réconcilier le compte exact des familles et des checkpoints ; corriger le 93 si les doublons le réduisent.
2. Transformer les candidats retenus en registre machine avec champs `provider`, `model_id`, `task_adapter`, `license_url`, `free_tier`, `hosting`, `status`, `last_verified`.
3. Préparer les adaptateurs sans activer les modèles non testés.
4. Tester d'abord les sept modèles déjà configurés et les candidats Cloudflare éligibles, un appel court à la fois, uniquement quand le quota est disponible.
5. Ne passer à `active` qu'après réponse réelle, validation et vérification de l'absence de coût.

**Conclusion :** le catalogue a été examiné et trié au niveau documentaire, mais aucun des 93 n'est prêt à être annoncé comme nouvellement déployé. Les modèles cloud les plus proches d'un essai sont ceux hébergés dans Workers AI ou les endpoints de prototypage ; les autres attendent un serveur compatible ou un accès fournisseur vérifié. Le budget 0 € et les conditions d'âge restent des contraintes absolues.

## Sources externes vérifiées pour cette synthèse
- Cloudflare pricing, dernière mise à jour 23 décembre 2026 : https://developers.cloudflare.com/workers-ai/platform/pricing/
- Cloudflare model catalog : https://developers.cloudflare.com/workers-ai/models/
- Cloudflare planned deprecations : https://developers.cloudflare.com/changelog/post/2026-11-05-planned-model-deprecations/
- NVIDIA model catalog (91 models, 28 Free Endpoint au crawl) : https://build.nvidia.com/models
- NVIDIA NIM offerings and licensing: https://docs.nvidia.com/nim/large-language-models/about-nim-llm/nim-offerings
- NVIDIA NIM free developer access / production terms: https://docs.api.nvidia.com/nim/docs/run-anywhere
- Ai2 SERA docs: https://docs.allenai.org/models/sera
- Hugging Face Inference Providers pricing: https://huggingface.co/docs/inference-providers/main/pricing
- SEA-LION API and deployment options: https://sea-lion.ai/try-sea-lion/
- Devstral Small 2 model card: https://huggingface.co/RedHatAI/Devstral-Small-2-24B-Instruct-2512


## Mise à jour de conformité — NVIDIA NIM (2 janvier 2027)

Le catalogue NVIDIA affiche actuellement plusieurs modèles orientés programmation ou agents, notamment MiniMax M3.1 Flash, Nemotron 3.5 Super VL et Laguna XS 2.1. Leur étiquette « Free Endpoint » ne suffit toutefois pas à en faire des intégrations utilisables dans AI Universe.

Les conditions officielles NVIDIA API Trial Terms indiquent que l'accord ne peut être accepté que par une personne majeure selon la loi du pays d'utilisation. Elles encadrent aussi les API d'essai comme des services de prototypage, recherche, développement et évaluation ; l'utilisation en production, notamment pour servir de vrais utilisateurs finaux, requiert une licence NVIDIA AI Enterprise. La FAQ NVIDIA confirme la séparation entre accès de développement et usage de production.

Décision pour ce projet :
- aucun compte d'essai NVIDIA, aucune clé API et aucun appel ne sont créés ou demandés ;
- aucun endpoint NVIDIA Free n'est ajouté au Worker ni présenté comme moteur opérationnel ;
- les références NVIDIA restent de la veille documentaire uniquement ;
- elles ne seront reconsidérées que si une voie d'accès et une licence adaptées sont légalement disponibles, sans contourner les conditions d'âge ni les restrictions de production.

Sources officielles :
- Conditions d'essai NVIDIA API (PDF) : https://assets.ngc.nvidia.com/products/api-catalog/legal/NVIDIA%20API%20Trial%20Terms%20of%20Service.pdf
- FAQ officielle NVIDIA NIM : https://docs.api.nvidia.com/nim/docs/product
- Catalogue de modèles NVIDIA : https://build.nvidia.com/models?q=coding

