# AI Universe — contrôle de démarrage du 2 janvier 2027

## État de départ

- Inventaire documentaire : 100 entrées dans le rapport maître.
- Moteurs configurés dans le Worker : 7.
- Moteurs récemment validés par un appel réussi : 0 selon le registre actuellement publié.
- Candidats Cloudflare supplémentaires recensés : 14, non testés.
- Profils d'agents : 193 ; ce sont des rôles et non des moteurs indépendants.

Le compteur de déploiement reste donc **7/100 configurés**, et non 7/100 testés ou actifs. Aucun candidat n'est promu automatiquement.

## Contrôle tarifaire officiel des deux candidats prioritaires

Consultation des fiches officielles Cloudflare Workers AI :

| Modèle | Identifiant | Prix affiché | Statut pour AI Universe |
|---|---|---:|---|
| Qwen2.5-Coder 32B | `@cf/qwen/qwen2.5-coder-32b-instruct` | 0,66 $ / million de tokens entrants ; 1,00 $ / million de tokens sortants | Candidat catalogue ; quota gratuit partagé seulement ; appel Worker non testé |
| GPT-OSS 120B | `@cf/openai/gpt-oss-120b` | 0,35 $ / million de tokens entrants ; 0,75 $ / million de tokens sortants | Candidat catalogue ; quota gratuit partagé seulement ; appel Worker non testé |

Workers AI Free comprend une allocation globale de 10 000 Neurons par jour, partagée entre tous les modèles et les appels du compte. Au-delà, les requêtes échouent sur le plan gratuit ; elles ne doivent pas être considérées comme illimitées ni basculer vers un plan payant.

À titre indicatif, en consacrant théoriquement toute l'allocation journalière à la seule sortie, les tarifs publiés correspondent à environ 110 tokens de sortie Qwen2.5-Coder ou 146 tokens de sortie GPT-OSS 120B. Les tokens entrants consomment eux aussi le quota ; le volume réel disponible pour une requête complète serait donc inférieur. Ce calcul est une estimation à partir des tarifs publiés, pas un test de consommation du compte.

## Décision de déploiement

1. Ne pas ajouter ces deux candidats au routage de production avant un test réel court et une vérification du quota restant.
2. Ne pas activer de facturation, de crédits prépayés ou de bascule payante.
3. Ne pas compter les modèles comme installés tant qu'ils ne sont pas configurés, appelés avec succès et intégrés au registre actif.
4. Continuer l'audit des 100 entrées en séparant les LLM de chat/code des outils spécialisés (vision, audio, embeddings, classement, prévision, documents et computer-use).
5. Les modèles à poids ouverts nécessitent un hôte d'inférence compatible : télécharger des poids ne constitue pas une installation opérationnelle dans le Worker.

## Conclusion de cette vérification

Aucun nouveau moteur n'est déclaré installé ou actif par cette vérification. Le total opérationnel demeure **7 configurés / 0 récemment testés / 0 nouveau activé**. Le cap de 60 moteurs actifs ne peut pas être annoncé comme atteignable aujourd'hui sur la seule base du catalogue Cloudflare : le catalogue est limité, le quota gratuit est partagé et les autres candidats nécessitent un hébergement ou un accès distinct.

## Sources officielles

- Qwen2.5-Coder 32B : https://developers.cloudflare.com/workers-ai/models/qwen2.5-coder-32b-instruct/
- GPT-OSS 120B : https://developers.cloudflare.com/workers-ai/models/gpt-oss-120b/
- Tarification et allocation gratuite : https://developers.cloudflare.com/workers-ai/platform/pricing/
- Erreurs de quota et de disponibilité : https://developers.cloudflare.com/workers-ai/platform/errors/
