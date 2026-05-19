# Claude Agents — Catalogue

> Agents Claude **versionnés** dans le repo (prompts + skills + configs).
> Aucun agent dans la tête de quelqu'un, aucun agent dans un Notion qui dérive.

## Principes

1. **Single responsibility** : 1 agent = 1 mission claire (ex: analyse front, pas "fait tout").
2. **Least privilege** : un agent n'a accès qu'aux skills/outils strictement nécessaires.
3. **Human-in-the-loop** pour actions destructives ou irréversibles.
4. **Output validé** : un agent ne déclenche pas d'action sur un output non-validé (cf. OWASP LLM05).
5. **Versionné** : changer un agent = PR + review, comme du code.
6. **Testable** : chaque agent a une suite d'eval (`promptfoo` ou équivalent) en CI.

## Structure d'un agent

```
08-agents/
├── README.md                   ← ce fichier
├── agent-<nom>.md              ← prompt + spec
├── evals/
│   └── agent-<nom>.yaml        ← cas de test (promptfoo)
└── skills/
    └── <skill-name>/
        ├── SKILL.md            ← description + when to use
        └── ...                 ← scripts, ressources
```

## Format d'un agent (`agent-<nom>.md`)

Chaque fichier agent doit contenir :

1. **Mission** (1 phrase)
2. **Inputs attendus** (schéma)
3. **Outputs produits** (schéma)
4. **Skills utilisés** (liste)
5. **Outils/MCP utilisés** (liste, avec scope)
6. **System prompt** (versionné)
7. **Garde-fous** (refus, escalade humaine)
8. **Eval criteria** (comment on sait qu'il marche)

## Agents disponibles

| Agent | Mission | Statut |
|---|---|---|
| `agent-front-analyzer` | Analyse une page web et produit un rapport UI/UX + a11y | Spec |
| `agent-screenshot-chromium` | Prend des captures structurées d'une URL (mobile + desktop, états) | Spec |

## Règles sécu pour agents

- Pas de secret dans le system prompt
- Pas d'exécution directe de code généré sans sandbox
- Logs Langfuse / Helicone activés
- Rate-limit + budget tokens/jour par agent
- Red team régulier sur prompt injection
