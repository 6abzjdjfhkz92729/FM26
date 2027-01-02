# AI Universe — tests courts de modèles candidats
- Date UTC : 2027-01-02T11:11:49.789Z
- Transport : binding Workers AI du Worker, sans appel API REST direct.
- Requêtes : une requête séquentielle par modèle, réponse limitée à 8 tokens.
- Aucun service payant ni basculement payant n'est utilisé.
- Réponses validées : 0/4
- Erreur de lancement : Le Worker a répondu HTTP 404.
| Modèle | Rôle | Statut | Détail |
|---|---|---|---|
| Qwen2.5-Coder 32B | code | not-run | Le Worker a répondu HTTP 404. |
| GPT-OSS 120B | reasoning-code | not-run | Le Worker a répondu HTTP 404. |
| Llama 4 Scout | general-multimodal | not-run | Le Worker a répondu HTTP 404. |
| Gemma SEA-LION 27B | multilingual | not-run | Le Worker a répondu HTTP 404. |
Un statut `call-tested` prouve uniquement qu'un appel court a réussi ; il ne signifie pas que le modèle est déjà activé dans le routage normal d'AI Universe.
