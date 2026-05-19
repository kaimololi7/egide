# 0001 — Utiliser des Architecture Decision Records (ADR)

- **Statut** : Accepted
- **Date** : YYYY-MM-DD
- **Décideurs** : équipe fondatrice

## Contexte

Les décisions d'architecture s'accumulent. Sans trace écrite, l'équipe (et les futurs arrivants) ne comprend plus *pourquoi* une stack, un pattern ou une contrainte a été choisi. Cela produit :
- des reverts incohérents
- des réinvestigations identiques tous les 6 mois
- des décisions cassées en chaîne

## Décision

Chaque décision structurante est documentée dans un ADR au format MADR, numéroté, versionné dans `02-architecture/adr/`. Un ADR n'est **jamais** supprimé : seulement marqué `Deprecated` ou `Superseded by ADR-NNNN`.

## Quand créer un ADR ?

- Choix d'un framework, langage, runtime, base de données
- Choix d'un pattern majeur (event sourcing, CQRS, hexagonal, …)
- Choix d'un fournisseur externe critique
- Toute décision **difficile à inverser** (one-way door)
- Toute décision contestée ou contre-intuitive
- Tout choix avec impact sécurité direct

## Conséquences

- ✅ Onboarding facilité
- ✅ Décisions traçables, audit prêt
- ⚠️ Discipline d'écriture requise (≈ 15 min par ADR)

## Références

- [MADR — Markdown Architectural Decision Records](https://adr.github.io/madr/)
- [Michael Nygard — Documenting Architecture Decisions](https://cognitect.com/blog/2011/11/15/documenting-architecture-decisions)
