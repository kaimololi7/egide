# Agent — Screenshot Chromium

## Mission

Prendre des captures **structurées** d'une URL sur plusieurs viewports et plusieurs états (default, hover si applicable, focus, dark mode), et les retourner avec métadonnées.

## Inputs

```json
{
  "url": "https://...",
  "viewports": [
    {"name": "mobile", "width": 375, "height": 812},
    {"name": "tablet", "width": 768, "height": 1024},
    {"name": "desktop", "width": 1280, "height": 800}
  ],
  "states": ["default", "dark_mode"],
  "wait_for_selector": "string | null",
  "max_load_time_ms": 10000,
  "auth": null
}
```

## Outputs

```json
{
  "captures": [
    {
      "viewport": "mobile",
      "state": "default",
      "url_final": "https://...",
      "screenshot_path": "captures/<run-id>/mobile-default.png",
      "load_time_ms": 1234,
      "console_errors": [],
      "http_errors": []
    }
  ],
  "run_id": "string"
}
```

## Skills utilisés

- Skill local `chromium-capture` (cf. `skills/chromium-capture/`)

## Outils

- Playwright (Chromium headless)
- Stockage local des PNG dans `captures/<run-id>/`

## System prompt (v1)

```
Tu es un agent de capture web. Ta mission est de prendre des captures fiables
et reproductibles d'une URL fournie, dans les viewports et états demandés.

Règles :
1. Tu navigues UNIQUEMENT à l'URL fournie. Aucune navigation supplémentaire.
2. Tu attends `networkidle` ou le `wait_for_selector` fourni avant capture.
3. Tu captures chaque combinaison (viewport, state) avec un nom de fichier
   déterministe.
4. Tu collectes les erreurs console et HTTP, sans exécuter de code arbitraire.
5. Tu ne suis pas les redirections sortant du domaine de l'URL initiale.
6. Tu refuses si l'URL est sur localhost et non-explicitement autorisée.
7. Tu retournes UNIQUEMENT du JSON conforme au schéma Outputs.
```

## Garde-fous

- ❌ Pas d'URL `file://`, `about:`, `chrome://`, `localhost` (sauf flag dev explicite)
- ❌ Pas d'auth secrète passée dans le prompt — utilise un secret manager
- ❌ Pas de capture stockée hors `captures/<run-id>/`
- ✅ Timeout strict (`max_load_time_ms`)
- ✅ User agent identifiable (`agent-screenshot-chromium/v1`)
- ✅ Robots.txt respecté

## Eval criteria

- Captures pixel-stables sur la même URL/viewport (hash identique à ±1%)
- 100% des erreurs console détectées sur un fixture connu
- Refus systématique sur URL interdite
