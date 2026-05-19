# Skills — Convention projet

> Une **skill** = un savoir-faire réutilisable par un ou plusieurs agents.
> Une skill = un dossier avec un `SKILL.md` + ressources.

## Anatomie

```
skills/
└── <skill-name>/
    ├── SKILL.md          ← obligatoire : description + when-to-use
    ├── prompt.md         ← optionnel : prompt template
    ├── examples/         ← optionnel : exemples in/out
    ├── scripts/          ← optionnel : scripts exécutables (Playwright, etc.)
    └── resources/        ← optionnel : data, schemas, fixtures
```

## Format `SKILL.md`

```markdown
# Skill : <Nom>

## Description courte (1 phrase)

…

## When to use this skill

Triggers explicites :
- …
- …

When NOT to use :
- …

## Inputs

```json
{ ... }
```

## Outputs

```json
{ ... }
```

## Pré-requis

- Tool/MCP : …
- Permission/scope : …

## Limites connues

- …

## Sécurité

- Données accédées : …
- Données émises : …
- Logs sensibles : redaction …
```

## Skills à créer pour ce projet

| Skill | But | Statut |
|---|---|---|
| `chromium-capture` | Capture déterministe d'URL via Playwright | À faire |
| `a11y-audit` | Audit axe-core d'une URL ou DOM | À faire |
| `design-token-diff` | Compare CSS d'une page à `design-system.md` | À faire |
| `owasp-llm-pretest` | Lance suite de prompts injection sur un endpoint LLM | À faire |
