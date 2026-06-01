# Codexworkshop

A React Magma sandbox for the "From Frame to PR" workshop. Attendees clone this repo, select a Figma frame, use Codex to implement it, and open a small pull request.

## Quick start

```bash
corepack enable
pnpm install
pnpm dev
```

The local app runs at `http://localhost:5173`.

## Validation

```bash
pnpm validate
```

This runs linting, type checking, tests, and a production build.

## How attendees add work

Copy the template file:

```bash
mkdir -p src/submissions/first-last
cp src/submissions/_template/ExampleFrame.tsx src/submissions/first-last/course-card.tsx
```

Then update the copied file:

- Remove `isTemplate: true`.
- Set your name in `owner`.
- Add the Figma frame URL.
- Replace the example UI with your React Magma implementation.

The app auto-discovers submissions under `src/submissions/**/*.tsx`.

## Facilitator setup

Before the workshop:

1. Update `src/workshop/targets.ts` with real Figma frames from the practice file.
2. Confirm each attendee can access the GitHub repo and Figma file.
3. Confirm attendees can run `pnpm install` and `pnpm dev`.
4. Confirm Codex can access the repo and Figma MCP.
5. Create or confirm lightweight branch protection if you want CI required before merge.

Useful docs live in `docs/`.

## React Magma notes

This repo uses React Magma `4.14.0`, which targets React `17.0.2`. The app wraps itself in `WorkshopMagmaProvider`, which uses React Magma's `ThemeContext.Provider`, `GlobalStyles`, and `magma` theme.

Use React Magma docs for component props: https://react-magma.cengage.com/version/4.14.0/
