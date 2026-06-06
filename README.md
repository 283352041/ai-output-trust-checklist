# AI Output Trust Checklist

CLI and tiny browser app for reviewing AI-generated code before publishing.

```bash
node ./bin/trust-check.js generated.js
cat generated.js | node ./bin/trust-check.js --json
```

Open `public/index.html` for a local paste-and-check UI.

## Review Categories

The first version focuses on executable-code risk, hardcoded secrets, unfinished notes, and missing-test reminders.

## Browser Mode

Open `public/index.html` locally when you want a quick paste-and-check workflow without sending code anywhere.
