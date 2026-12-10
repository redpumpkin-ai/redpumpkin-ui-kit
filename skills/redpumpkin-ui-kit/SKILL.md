---
name: redpumpkin-ui-kit
description: Build or review React UI in applications consuming redpumpkin-ui-kit. Use when selecting components, composing screens, checking design tokens, or reviewing accessibility and UI lint findings in these apps.
---

1. Locate the consuming package.json and its installed redpumpkin-ui-kit. Read rules/component-usage.md and rules/component-selection.md from that package. Check dist/redpumpkin-ui-kit.d.ts for the installed API.
2. Identify the user action and state. Select the matching public component and its documented props. Compose existing controls for domain workflows. Keep business logic in the app. Explain any missing capability and propose the smallest shared extension.
3. Read rules/design-tokens.md, rules/accessibility.md and rules/ux-patterns.md. Use the compiled stylesheet once, semantic tokens, Remix icons, and layout-only classes on shared controls.
4. Check keyboard operation, names, errors, pending and empty states, narrow widths, and both themes. Run npm run lint:ui when configured, then the project's type checks and relevant tests. Report unverified states and any justified exceptions. Never auto-disable lint to clear a finding.
