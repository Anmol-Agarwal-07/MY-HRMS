# Project Instructions

## Project Overview

This is an HRMS frontend application built with React, TypeScript, and Vite.

The project is a client-side web application. Follow the existing architecture and patterns before introducing new abstractions or dependencies.

## Tech Stack

### Core
- React 19
- TypeScript 5.9
- Vite 7
- React Router DOM 7

### UI & Styling
- Material UI (MUI) 7
- Emotion
- Tailwind CSS 4
- Tailwind CSS Vite plugin
- MUI Icons

### State & Data Management
- TanStack React Query
- Axios
- Formik
- Yup
- js-cookie

### Maps & Location
- React Google Maps API
- React Leaflet
- Leaflet

### Other Libraries
- Day.js
- React Dropzone
- React Error Boundary
- React Toastify
- use-debounce

### Development & Tooling
- ESLint 9
- TypeScript ESLint
- React Hooks ESLint
- React Compiler
- Vite React plugin
- vite-tsconfig-paths

---

## Architecture Rules

- Follow the existing project structure and architectural patterns.
- Before introducing a new abstraction, check whether an existing component, hook, utility, or service already solves the problem.
- Prefer small, reusable React components.
- Keep business logic separate from presentation where the existing architecture supports it.
- Avoid duplicating business logic.
- Do not introduce new dependencies unless they are genuinely necessary.
- Do not replace an existing library with another library without a clear technical reason.
- Preserve existing API and data-flow patterns.

---

## React Rules

- Use functional components and React hooks.
- Prefer composition over deeply coupled components.
- Keep components focused on a single responsibility.
- Avoid unnecessary state.
- Prefer derived values over duplicated state.
- Avoid unnecessary `useEffect` usage.
- Use `useMemo` and `useCallback` only when they provide a meaningful performance or referential-stability benefit.
- Follow React 19 patterns already established in the project.
- Do not introduce class components.

---

## TypeScript Rules

- Keep TypeScript strict.
- Avoid `any` unless absolutely necessary.
- Prefer explicit interfaces/types for API responses and important application data.
- Reuse existing types instead of creating duplicate definitions.
- Avoid unnecessary type assertions.
- Do not suppress TypeScript errors without explaining why.
- Preserve type safety when modifying existing code.

---

## Data Fetching & API Rules

- Use the existing Axios/API layer and TanStack React Query patterns.
- Prefer React Query for server-state management where it is already used.
- Do not introduce a second data-fetching strategy without a strong reason.
- Reuse existing query keys and API abstractions where applicable.
- Handle loading, error, empty, and success states appropriately.
- Do not duplicate API calls unnecessarily.
- Preserve existing request/response structures unless the API contract requires a change.

---

## Forms & Validation

- Use Formik for forms where it is already established.
- Use Yup for validation where applicable.
- Reuse existing form components and validation patterns.
- Keep validation logic separate from UI when practical.
- Do not duplicate validation rules.

---

## UI & Styling

- Follow the existing UI system before creating new components.
- Prefer existing MUI components when the project already uses MUI for the relevant functionality.
- Follow existing Tailwind CSS patterns where Tailwind is already used.
- Do not unnecessarily mix styling approaches within the same component.
- Maintain responsive behavior.
- Preserve existing spacing, typography, and visual patterns.
- Reuse existing shared UI components.

---

## Routing

- Use React Router DOM for application routing.
- Follow the existing route structure.
- Do not introduce another routing solution.
- Preserve existing navigation and route-guard behavior.

---

## Authentication & Cookies

- Follow the existing authentication implementation.
- Use `js-cookie` according to the existing project pattern.
- Do not expose sensitive credentials or secrets in client-side code.
- Never hardcode tokens, API keys, passwords, or other secrets.
- Do not modify authentication behavior without first explaining the security and functional implications.

---

## Error Handling

- Follow existing error-handling patterns.
- Use `react-error-boundary` where appropriate and consistent with the existing architecture.
- Use `react-toastify` for user-facing notifications where that is already the established pattern.
- Do not silently swallow errors.
- Preserve useful error information for debugging.

---

## Performance

- Avoid unnecessary React re-renders.
- Avoid unnecessary API requests.
- Use React Query caching appropriately.
- Use memoization only when justified.
- Avoid loading large dependencies or components unnecessarily.
- Consider lazy loading for large routes/features where appropriate.
- Do not perform premature optimization.

---

## Environment

- Operating system: Windows
- Default terminal: PowerShell
- Use PowerShell-compatible commands.
- Do not use Unix/bash-specific commands such as `ls -a`, `grep`, `sed`, or `cat`.
- Prefer direct file inspection/search tools when available instead of terminal commands.

---

## Code Changes

### Before modifying code

1. Understand the relevant architecture.
2. Search for existing implementations.
3. Trace the relevant data flow.
4. Identify the root cause.
5. Identify the minimum set of files that need modification.
6. Explain the proposed approach before making significant changes.

### When modifying code

- Make the smallest safe change.
- Do not rewrite unrelated working code.
- Do not refactor unrelated areas.
- Preserve existing behavior unless the task explicitly requires changing it.
- Reuse existing abstractions.
- Maintain backward compatibility where possible.

### After modifying code

Run the relevant checks:

```bash
npm run lint
npm run build