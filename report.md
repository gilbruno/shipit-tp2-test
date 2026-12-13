# TP 2 : un pipeline qui protège

## Les commandes Git

![Commandes Git des jalons 4 et 5 avec leurs résultats : branches, commits, push et état des checks](captures/commandes-git-jalons-4-5.png)

Cette image est générée à partir de la sortie réelle des commandes, ce n'est pas une photo du terminal. On y lit les deux passages du rouge au vert.

![Historique Git en graphe : cinq pull requests fusionnées dans main, une branche par jalon](captures/commandes-git-historique.png)

Image générée à partir de `git log --graph --oneline`. Chaque jalon est passé par sa branche et sa pull request.

## Jalon 1 : lint

![Commits de la pull request 1 : croix rouge, coche verte, croix rouge puis coche verte](captures/pr-lint-rouge-puis-vert.png)

Chaque faute de mise en forme rend le check rouge. La correction le repasse au vert.

## Jalon 2 : matrice et cache

![Job test (24), étape setup-node : le log indique « Cache restored successfully », et les jobs test (24) et test (26) sont verts](captures/matrice-cache.png)

La matrice crée un job par version de Node. Les paquets npm sont relus depuis le cache au lieu d'être retéléchargés.

## Jalon 3 : intégration PostgreSQL

![Étape Initialize containers : deux fois « starting », puis « postgres service is healthy »](captures/postgres-healthy.png)

GitHub attend que la base réponde avant de lancer les tests. Sans ce contrôle, les tests peuvent partir trop tôt.

## Jalon 4 : couverture

![Log de test:coverage : 58,06 % des lignes couvertes, sous le seuil de 80 %, le job échoue](captures/couverture-rouge.png)

Les cinq tests passent, mais le job est rouge : trop peu de code est exécuté par les tests.

![Run vert : 8 tests passés et deux artefacts, couverture-node-24 et couverture-node-26](captures/couverture-artefacts.png)

Les tests ajoutés font passer le seuil. Le rapport de chaque version de Node se télécharge en artefact.

## Jalon 5 : protection de la branche

![Réglage de protection de main : les checks lint, test (24), test (26) et integration sont obligatoires](captures/protection-checks.png)

Une pull request ne peut être fusionnée que si ces quatre checks sont verts.

![Pull request 5 avec un test cassé : deux checks en échec et bouton « Merge pull request » grisé](captures/pr-bloquee.png)

Le pipeline bloque la fusion du code cassé.

![Pull request 5 réparée : tous les checks passent et le bouton « Merge pull request » est vert](captures/pr-reparee.png)

Après la correction, la même pull request redevient fusionnable.
