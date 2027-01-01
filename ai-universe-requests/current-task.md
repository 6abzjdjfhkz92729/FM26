Revue indépendante de l’audit externe de FM26 fourni par le manager.

Attention : le document d’audit annonce 247 problèmes dans son introduction, mais sa liste numérotée va jusqu’à 285. Signale cette incohérence et ne reprends pas son total sans contrôle.

Objectif : aider à améliorer FM26 sans réécrire tout le jeu. Vous êtes deux relecteurs indépendants (Gemma propose, GLM conteste et synthétise). Vérifiez les affirmations avec les extraits exacts transmis. Pour chaque affirmation, classez-la CONFIRMÉE, PARTIELLEMENT CONFIRMÉE, NON CONFIRMÉE ou CONTEXTE MANQUANT. Ne traitez pas automatiquement une demande de fonctionnalité comme un bug.

À examiner en priorité :
1. Cohérence de la composition : source de vérité entre S.lineup, M.lu et xi(); lineupIds() a-t-elle un effet de bord en lecture ? assign(), swap(), formation() et les chemins de remplacement peuvent-ils perdre/doubler un joueur ?
2. Remplacements : les chemins substitute() et subFromForm() appliquent-ils les mêmes règles ? La limite de cinq changements est-elle réellement appliquée ? Un joueur entrant prend-il le slot exact de celui qui sort ?
3. Notes de match : calculatePlayerRatings() attribue-t-il un index valide à un remplaçant absent du onze initial et du onze courant ? Ne déduisez pas un slot depuis le poste naturel si plusieurs slots partagent le même poste.
4. Rendu et messagerie : render() et V.inbox ont-ils des effets de bord vérifiables ? L’état lu/non lu est-il muté pendant le rendu ?
5. Sécurité : quelles valeurs dynamiques sont injectées dans le HTML ou les attributs onclick sans échappement dans les extraits fournis ? Distinguez risque prouvé et risque seulement possible.

Pour chaque point retenu : fichier/fonction, preuve dans le code, impact, gravité, correction minimale et test de non-régression précis. Donnez ensuite les trois améliorations qui apportent le plus de fiabilité pour le moins de risque, dans l’ordre recommandé. Indiquez exactement quels fichiers ou fonctions supplémentaires seraient nécessaires pour vérifier les autres points du grand audit.

N’appliquez aucun patch et ne modifiez aucun fichier. Ne prétendez pas avoir exécuté des tests. Répondez en français et signalez explicitement vos désaccords.