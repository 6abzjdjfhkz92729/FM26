# AI Universe — premier tri des 93 entrées à intégrer

Date : 1er janvier 2027  
Base : `ai-universe-reports/100-model-engine-research.md`  
Méthode : tri documentaire réalisé par ChatGPT à partir du catalogue existant. Les perspectives Gemini/Groq/OpenRouter ne sont pas des réponses de modèles connectés.

## Résultat et règle de comptage

Les 93 entrées restantes se répartissent dans l'inventaire en **70 familles/candidats** et **23 outils ou modèles spécialisés**. Ce sont des entrées documentées, pas 93 installations. Le compteur d'intégration reste **0/93** tant qu'un modèle n'a pas son adaptateur, son accès autorisé, un appel réussi et son activation vérifiée.

## Ordre de traitement proposé

### Lot 1 — Vérifications Cloudflare en premier

But : commencer par les candidats qui pourraient être appelés depuis l'infrastructure Worker déjà en place, sans serveur GPU à gérer.

- Qwen2.5-Coder 32B : premier candidat code.
- Llama 4 Scout : généraliste multimodal.
- Llama 3.2 Vision 11B : analyse d'images et captures.
- Gemma SEA-LION v4 27B : multilingue.
- Llama Guard 3 8B : contrôle de sécurité, pas assistant de code.
- Clairic et Clairic Flash : extraction/calcul structurés.
- Clef, Clef 2, Clef Flash et Clef Omni : décisions multimodales.
- PhoneLLM Mini Alpha 2 : voix.
- Mistral 7B Instruct v0.2 LoRA : chat léger, tarif à confirmer.
- GPT-OSS 120B : variante de la famille GPT-OSS déjà représentée par le moteur 20B ; à évaluer comme variante, **pas comme nouvelle famille distincte**.

**Contrôle préalable obligatoire :** revalider chaque identifiant, son endpoint, son tarif exact et son admissibilité au quota gratuit. La documentation Cloudflare évolue : le catalogue consulté affiche maintenant 78 modèles, et le changelog signale des dépréciations au 20 novembre 2026. Un ancien identifiant présent dans notre rapport ne doit donc pas être activé sans vérification de sa disponibilité actuelle.

### Lot 2 — Priorité programmation et ingénierie logicielle

Ce sont les candidats à examiner en premier pour augmenter réellement les capacités de développement du jeu.

- Qwen3-Coder.
- IBM Granite 4.2.
- StarCoder2.
- DeepSeek-Coder-V2.
- Devstral.
- CodeGemma.
- Ai2 SERA.
- Amazon LAR.
- JetBrains Mellum 2.1.
- Microsoft AesCode.
- IQuest-Q1.
- Cohere North Mini Code.
- Ornith 1.0.
- Recursive Flint 1.1.
- Xiaomi MiMo.
- Xing4.1.
- EKA-1.
- FLUNG 8B — **à exclure d'une version commerciale** en raison de sa licence CC BY-NC 4.0.
- Autres candidats code/agentiques du registre : Beam, Amazon Ergo, Motif 3, Ripple-65B Preview, Ling 3.1 Flash, Mistral Large 4 et K2-Horizon.

**Décision technique :** les poids ouverts ne sont pas une API gratuite. Ces modèles passent en file « hébergement à étudier » tant qu'une machine compatible n'est pas identifiée. Les checkpoints et tailles d'une même famille ne sont pas recomptés comme moteurs indépendants.

### Lot 3 — Généralistes, raisonnement et agents polyvalents

À tester après les candidats code, selon leur accès réel et leur coût d'exécution :

- MiniMax M3.1 Flash.
- NVIDIA Nemotron 3.5 (famille regroupant Super VL, Bolt et autres variantes).
- Z.AI GLM-5.3 Flash et GLM-4.5/4.6V Flash.
- Step-5 Preview.
- Inkling 2.
- Kimi K3.1 Pro.
- DeepSeek V4.1 Flash.
- NVIDIA Nemotron 3 Ultra.
- AI Singapore Qwen-SEA-LION v5.
- Cohere Command A+.
- Tencent Hunyuan Hy4 Preview.
- Meta Muse Glimmer.
- Atria Dawn Preview.
- Intern-S2 Preview 397B.
- K-EXAONE 2.0.
- Olmo 3.
- A.X LLM Series.
- Ring.
- Ming.
- Arcee Neo.
- River.
- HyperCLOVA X.
- Olmicro.
- Mistral Large 4.

Les endpoints temporaires, previews, modèles de base non ajustés pour le dialogue et modèles nécessitant plusieurs GPU restent en attente jusqu'à preuve d'un hébergement gratuit et compatible.

### Lot 4 — Outils spécialisés à intégrer avec des adaptateurs dédiés

Ils peuvent enrichir AI Universe, mais ne doivent pas être présentés comme des chatbots généralistes ni ajoutés au routeur de conversation par défaut.

- **Sécurité / décision / extraction :** Llama Guard 3, Clairic, Clef, NVIDIA Nemotron Decision, Perplexity Decider, Sarvam-Prism.
- **Recherche et embeddings :** SPECTER3, Clipstral.
- **Vision, documents et interfaces :** Llama 3.2 Vision, Molmo 2, Molmo 3, MolmoWeb 2, Phi-4 Reasoning Vision, Granite Docling V2, Unlimited-SVG, Fara1.5.
- **Audio / multimodal temps réel :** PhoneLLM Mini Alpha 2, MiniCPM-o, LLaDA3.0.
- **Prévision et données structurées :** Chronos-3, Kumo Tabular, Kumo Relational, Fastino GLiNER2 PII.
- **Simulation et modèles du monde :** PAN 2 / FastPAN2, SeedWorld 1.0 Preview, NVIDIA Cosmos 3, Hy-Nomas, FAR-1.
- **Recherche documentaire :** DR Tulu 2.
- **Santé :** MedGemma 2 — uniquement comme outil de recherche/expérimentation sous validation appropriée, jamais pour prendre des décisions médicales.

Un adaptateur séparé est requis selon la tâche : vision, audio, embeddings, documents, prévision, décision, navigation ou génération vectorielle.

### Lot 5 — Bloqués, exclus ou soumis à conditions

Ne pas tenter de les activer tant que le blocage n'est pas levé de façon légitime :

- FLUNG 8B pour tout usage commercial : licence non commerciale.
- Apertus 1.5 et EuroLLM : accès soumis à demande, pas considéré comme accordé.
- Modèles dont le tarif Cloudflare exige un plan payant ou un moyen de paiement : exclus du budget 0 €.
- Modèles dépréciés ou endpoints preview non garantis : à remplacer ou à laisser en attente.
- Fournisseurs dont les conditions d'âge ne permettent pas l'accès : exclus, sans contournement.
- Modèles géants (par ex. 120B à plusieurs centaines de milliards de paramètres) sans serveur adapté : `needs-hosting`, pas `active`.
- Modèles dérivés ou variantes d'une famille déjà comptée : ne pas les ajouter au compteur des moteurs distincts.

## Architecture de routage à construire

1. **Chat/code :** seuls les LLM de génération de texte validés peuvent répondre aux conversations et revues de code.
2. **Vision/audio/documents :** appels déclenchés uniquement lorsqu'une tâche correspond à leur modalité.
3. **Embeddings/recherche :** indexation et recherche séparées du chat.
4. **Décision/prévision :** sorties structurées, jamais interprétées comme une réponse conversationnelle libre.
5. **Orchestrateur :** sélection selon capacité, statut, quota, latence et résultat des tests ; limite stricte du nombre d'appels parallèles.

## Critères pour faire avancer le compteur

Une entrée ne passe de « triée » à « intégrée » qu'après :
- compatibilité et licence vérifiées ;
- coût réel nul dans les conditions d'utilisation retenues ;
- adaptateur enregistré dans AI Universe ;
- appel réel réussi depuis l'environnement désigné ;
- test de sortie et gestion d'erreur réussis ;
- statut affiché dans le registre.

## Vérifications documentaires récentes

- Catalogue Workers AI : https://developers.cloudflare.com/workers-ai/models/ — le catalogue consulté affiche 78 modèles toutes tâches confondues.
- Changelog Workers AI : https://developers.cloudflare.com/changelog/product/workers-ai/ — signale des dépréciations d'identifiants au 20 novembre 2026.
- Les modèles Cloudflare ne sont pas tous des LLM de chat : le catalogue inclut embeddings, audio, image, classification et reranking.

## Compteurs après ce premier tri

- Entrées documentaires restantes classées : **93/93** (70 familles/candidats + 23 spécialisés, selon l'inventaire de référence).
- Moteurs nouvellement configurés : **0/93**.
- Moteurs nouvellement testés avec succès : **0/93**.
- Moteurs nouvellement activés : **0/93**.

Ce document est un tri de préparation, pas un déploiement. Le total de 93 devra être réconcilié avec les doublons et les variantes lors de la conversion en registre technique.


## Classement opérationnel — ordre conseillé d'intégration

Ce classement privilégie d'abord les modèles utiles au code du projet, puis les moteurs généralistes, puis les outils spécialisés. Il ne signifie pas que les modèles sont déjà installables gratuitement : chaque ligne reste soumise aux contrôles d'accès, de licence, de coût et de compatibilité décrits plus haut.

### Priorité 1 — premiers essais dans l'environnement existant

1. **Qwen2.5-Coder 32B** — premier choix pour la programmation et la revue de code ; candidat Cloudflare à revalider.
2. **Llama 4 Scout** — généraliste multimodal, utile pour analyser des demandes mêlant texte et images.
3. **Gemma SEA-LION v4 27B** — complément multilingue.
4. **Llama 3.2 Vision 11B** — analyse de captures d'écran et d'interfaces ; adaptateur vision distinct.
5. **GPT-OSS 120B** — raisonnement et code, mais variante de la famille GPT-OSS déjà représentée ; ne pas compter comme nouvelle famille distincte et vérifier les limites de ressources.
6. **Mistral 7B Instruct v0.2 LoRA** — candidat de chat léger, seulement après confirmation du tarif exact.
7. **Llama Guard 3 8B** — filtre de sécurité, pas moteur de génération de code.

Règle d'exécution : un seul essai court à la fois, après vérification du catalogue et du coût en Neurons. Ne pas lancer ces appels si le quota est épuisé. Les identifiants Clairic/Clef et PhoneLLM restent dans la file spécialisée, pas dans le routeur de chat.

### Priorité 2 — programmation et ingénierie logicielle à évaluer

8. **Qwen3-Coder-Next** — agent de programmation et modifications multi-étapes ; hébergement à vérifier.
9. **Devstral Small 2 24B** — exploration et modification de codebases ; hébergement à vérifier.
10. **IBM Granite 4.2** — raisonnement et code ; famille déjà représentée par Granite 4.0, donc ne pas compter automatiquement comme famille distincte.
11. **Ai2 SERA** — candidat pour les tâches de développement et d'ingénierie logicielle.
12. **Amazon LAR** — candidat orienté développement/agents.
13. **JetBrains Mellum 2.1** — spécialité code.
14. **Microsoft AesCode** — spécialité code.
15. **IQuest-Q1** — raisonnement et programmation.
16. **Cohere North Mini Code** — programmation.
17. **CodeGemma** — génération et complétion de code ; famille dérivée de Gemma, à traiter comme variante spécialisée et non comme nouvelle lignée généraliste.
18. **StarCoder2** — complétion de code ; licence BigCode OpenRAIL-M à examiner.
19. **DeepSeek-Coder-V2** — programmation ; licence et ressources à examiner.
20. **Xiaomi MiMo** — candidat code/raisonnement.
21. **EKA-1** — candidat mathématiques, code et raisonnement ; matériel requis à vérifier.

Les autres candidats de programmation du registre suivent dans cette priorité après vérification individuelle de leur identité, licence et mode d'hébergement. Les poids ouverts sans hôte disponible restent en statut needs-hosting, jamais active.

### Priorité 3 — généralistes et raisonnement

À traiter après les premiers moteurs de code : MiniMax M3.1 Flash, NVIDIA Nemotron (famille), GLM-5.x et GLM-4.x (en tenant compte des familles déjà représentées), Step-5 Preview, Kimi, DeepSeek V4, Qwen-SEA-LION, Cohere Command, Hunyuan, Meta Muse, Atria, Intern-S2, K-EXAONE, Olmo, A.X LLM, Ring, Ming, Arcee Neo, River, HyperCLOVA X et Olmicro.

Les previews, variantes déjà représentées et modèles nécessitant plusieurs GPU sont relégués derrière les modèles dont l'accès et l'hébergement peuvent être démontrés.

### Priorité 4 — outils spécialisés

22. **Granite Docling V2** — extraction et compréhension de documents.
23. **SPECTER3** — représentation et recherche documentaire.
24. **Clipstral** — recherche multimodale.
25. **Molmo 2 / Molmo 3 / MolmoWeb 2** — vision et compréhension d'interfaces.
26. **Phi-4 Reasoning Vision** — raisonnement visuel.
27. **Fara 1.5** — interaction avec interfaces, à isoler derrière des contrôles stricts.
28. **PhoneLLM Mini Alpha 2** et **MiniCPM-o** — audio/voix.
29. **Chronos-3** — prévision de séries temporelles.
30. **Kumo Tabular / Kumo Relational** — analyse de données structurées.
31. **Fastino GLiNER2 PII** — détection de données personnelles.
32. **NVIDIA Nemotron Decision / Perplexity Decider / Sarvam-Prism** — décision et scoring structurés.
33. **Clairic / Clef** — calcul, extraction et décisions multimodales.
34. **PAN 2 / SeedWorld / NVIDIA Cosmos 3 / Hy-Nomas / FAR-1** — simulation et modèles du monde.
35. **MedGemma 2** — recherche santé uniquement, jamais décision médicale.

### Priorité 5 — en attente ou exclus

- FLUNG 8B : exclu de tout usage commercial sous la licence non commerciale signalée.
- Apertus et EuroLLM : attendre une autorisation officielle d'accès.
- Tout modèle payant, déprécié, non compatible ou dont les conditions d'âge ne conviennent pas : ne pas activer.
- Tout modèle sans infrastructure d'inférence : conserver en statut needs-hosting.

### Compteur de suivi

- Entrées documentaires classées : 93/93 (selon l'inventaire actuel, à dédupliquer lors du registre machine).
- Nouveaux moteurs configurés : 0/93.
- Nouveaux moteurs testés avec succès : 0/93.
- Nouveaux moteurs activés : 0/93.

Ordre de travail recommandé : vérifier d'abord les candidats Cloudflare de priorité 1, puis les modèles de code de priorité 2 qui disposent d'un hébergement réel. Ne jamais confondre priorité de recherche et disponibilité immédiate.
