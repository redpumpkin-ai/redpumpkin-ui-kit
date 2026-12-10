## RedPumpkin UI Kit

For React UI in projects consuming `redpumpkin-ui-kit`, read the installed package's `rules/component-usage.md` and `rules/component-selection.md` before selecting controls. Follow `rules/design-tokens.md`, `rules/accessibility.md`, and `rules/ux-patterns.md` for rendering and review. These paths are relative to `node_modules/redpumpkin-ui-kit/` in consumer apps and the kit root in the source repository.

Use public exports, then compose existing components. Keep visual changes in the kit. Use Remix Icon, semantic colors, and typography roles. Allow layout utilities on kit components. Verify states, keyboard use and both themes. Run `npm run lint:ui` in configured consumers and report remaining exceptions. In the kit repository, validate changes with its build and Storybook checks.
