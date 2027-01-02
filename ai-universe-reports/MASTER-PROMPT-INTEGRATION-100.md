# Mission unique — AI Universe : intégrer le maximum de moteurs gratuits et vérifiables

Tu interviens dans le dépôt GitHub https://github.com/6abzjdjfhkz92729/FM26, dans le projet AI Universe et son Worker Cloudflare.

## Objectif
Augmenter autant que possible le nombre de modèles IA réellement intégrables, en priorité les modèles de programmation, de raisonnement, généralistes et multilingues. Viser progressivement 100 moteurs distincts, sans prétendre qu'ils sont actifs tant qu'ils n'ont pas répondu avec succès.

## Contraintes non négociables
- Budget strict : 0 €. Ne jamais activer un abonnement, une facturation, un plan payant, une carte bancaire ou un fournisseur payant.
- Ne jamais demander ni afficher de clé API, token, mot de passe ou secret. Ne jamais placer de secret dans GitHub ou le navigateur.
- Utiliser uniquement des offres gratuites déjà configurées et accessibles sans contourner de restriction d'âge, de licence ou de compte.
- Ne pas désactiver CORS, l'authentification ni les protections du Worker.
- Ne pas compter les profils d'agents, les alias ou les variantes d'une même famille comme des familles indépendantes.
- Distinguer strictement : catalogué, documenté, sélectionnable, appel tenté, appel réussi, actif dans le routage.
- Ne jamais inventer un test, une disponibilité gratuite, un tarif, une licence ou une réponse de fournisseur.
- Ne jamais lancer un grand lot d'appels si le quota partagé est épuisé. Faire d'abord des contrôles sans inférence.

## Travail à réaliser dans un seul passage
1. Lire le Worker, la page de chat, le registre /models, les workflows et tous les rapports existants. Préserver les changements déjà présents.
2. Consulter le catalogue officiel Cloudflare Workers AI et les pages officielles de chaque modèle. Écarter les modèles dépréciés, réservés au plan payant, soumis à une inscription/acceptation non faite, ou nécessitant un adaptateur non disponible.
3. Détecter le maximum de modèles de génération de texte qui peuvent être sélectionnés en chat texte dans le Worker existant. Priorité aux modèles de code (Qwen Coder et autres modèles code disponibles), puis raisonnement, généralistes, multilingues.
4. Ajouter les candidats valides dans le registre avec leur identifiant officiel, famille, spécialité, état exact et raison. Les candidats non testés doivent être sélectionnables uniquement en essai individuel et exclus du relais automatique.
5. Conserver un catalogue séparé pour les outils spécialisés non conversationnels (embeddings, transcription, vision, classification, TTS, décisions structurées). Ne pas les présenter comme des chatbots s'ils ne peuvent pas répondre comme tels.
6. Corriger l'interface de chat afin que le sélecteur récupère réellement /models, montre le nombre exact de moteurs, distingue équipe collaborative et moteur individuel, et affiche clairement les erreurs de quota.
7. Améliorer le routage : un moteur indisponible ne doit pas faire croire qu'un autre a répondu. N'essayer un relais que si le quota le permet et si l'erreur est compatible avec un relais sûr.
8. Ajouter un prévol sans consommation de quota, vérifier les identifiants et les statuts du registre, lancer les contrôles de build et déploiement. Effectuer des tests d'inférence seulement si le quota est explicitement disponible et sans dépasser le budget gratuit.
9. Mettre à jour un rapport daté avec les liens des sources officielles, la liste des modèles ajoutés, le nombre exact par statut, les tests réellement exécutés, les erreurs, les déploiements et les limites restantes.
10. Faire une revue finale du diff et corriger toute incohérence. Ne pas supprimer les fonctionnalités FM26.

## Critères de réussite
- Le dépôt et la page de discussion restent fonctionnels.
- Les moteurs ajoutés apparaissent dans le sélecteur après déploiement.
- Aucun service payant ni secret n'est utilisé.
- Les états du registre sont exacts et les chiffres réconciliés.
- Les modèles non testés ne sont jamais présentés comme actifs.
- Le rapport final permet de reprendre la mission sans refaire les mêmes recherches.

Commence par le code et les sources déjà présentes dans le dépôt. Effectue le maximum de modifications sûres et vérifiables en une seule passe, puis donne les commits, les liens, le nombre exact et les tests.