# Definition of Ready (DoR)

> Critères qu'une **user story doit remplir** pour entrer en sprint planning.
> Sans DoR : on planifie de l'inconnu, on dépasse, on râle.

Une story est **Ready** si **toutes** les cases sont cochées :

## Compréhension

- [ ] La story suit le format INVEST
- [ ] Au moins 1 persona cible identifié
- [ ] Bénéfice utilisateur explicite (`afin de …`)
- [ ] Lien avec un Epic et une métrique business

## Acceptation

- [ ] 3 à 7 critères d'acceptation au format Given/When/Then
- [ ] Edge cases couverts : empty, error, unauthorized, concurrent
- [ ] Maquette / mockup lié (ou marqué N/A si backend pur)

## Sécurité (DoS-aware)

- [ ] Menaces OWASP applicables identifiées (Web ou LLM)
- [ ] Donnée manipulée classifiée (publique / interne / PII / secret)
- [ ] Si entrée utilisateur : règle de validation décrite

## Technique

- [ ] Dépendances externes connues et accessibles (API, secrets, accès)
- [ ] Aucune ADR manquante pour les choix structurants impliqués
- [ ] Story découpée si > L (Large) — sinon retour au backlog

## Estimation

- [ ] Estimée par l'équipe (Planning Poker ou T-shirt)
- [ ] Priorité MoSCoW posée par le PO

## Définitions complémentaires

- Si la story déclenche une nouvelle décision archi → **créer l'ADR avant la story**.
- Si la story touche à de l'IA → critères LLM Top 10 obligatoires (au minimum LLM01 Prompt Injection, LLM02 Sensitive Info Disclosure).
- Si la story modifie un flux PII → revue privacy obligatoire.
