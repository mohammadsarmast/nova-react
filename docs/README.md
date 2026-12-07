# Documentation

| Component | Import | Docs |
|-----------|--------|------|
| AutoComplete | `nova-react/autocomplete` | [AutoComplete](./autocomplete.md) |
| Button | `nova-react/button` | [Button](./button.md) |
| Calendar | `nova-react/calendar` | [Calendar](../README.md#calendar) |
| CascadeSelect | `nova-react/cascadeselect` | [CascadeSelect](../README.md#cascadeselect) |
| Chart | `nova-react/chart` | [Chart](./chart.md) |
| DataTable | `nova-react/datatable` | [DataTable](./datatable.md) |
| Toast | `nova-react/toast` | [Toast](../README.md#toast) |
| Workspace | `nova-react/workspace` | [Workspace](../README.md#workspace) |

## Development

Use Node.js 24 and install dependencies with `npm ci`.

| Command | Purpose |
|---------|---------|
| `npm run demo` | Start the component demos |
| `npm test` | Run component and utility tests |
| `npm run build` | Build ESM, CommonJS, CSS and TypeScript declarations |
| `npm run test:types` | Check consumer examples against the packed npm artifact; run build first |
| `npm run types:sync` | Regenerate theme declarations after changing color keys or aliases |
| `npm run check` | Run all checks, including demo builds and package entry validation |

## Contributing

Keep component-specific code in its module under `src`. Share behavior through
`src/shared` when multiple components use it. Each component has its own public
entry point and stylesheet; importing one component should not pull in the others.

When changing public props or exports, update the corresponding `index.d.ts`,
usage documentation and consumer fixtures in `tests/types`. Add regression tests
for behavior changes. Keep controlled and uncontrolled modes, RTL and both themes
in mind when changing interactions or styling.

Async searches accept an `AbortSignal`. Results belong to the request that
started them, including when a later request uses the same query. Keep storage
optional: denied access or corrupt persisted data should not break a component.

Run `npm run check` before submitting changes. CI runs the same command for pull
requests and before demo deployment. Publishing also requires these checks to pass.

## Planned work

- Browser tests for keyboard navigation, focus, overlays and screen readers.
- A compatibility matrix for React and TypeScript versions.
- Smaller state and rendering modules for AutoComplete and DataTable.
- ESLint checks for Hooks and accessibility.
- Shared design tokens and bundle-size budgets for each entry point.

[Back to the main README](../README.md)
