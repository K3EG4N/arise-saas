# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

- `npm run dev`: Vite dev server
- `npm run build`: type-check (`tsc -b`) and then production build. Use this to verify type errors; there is no separate typecheck script.
- `npm run lint`: ESLint (flat config, `eslint.config.js`)
- `npx prettier --write <file>`: format. Prettier uses `prettier-plugin-tailwindcss` to sort class names.

There is no test framework configured.

## Stack

React 19 + TypeScript (strict, `noUnusedLocals`/`noUnusedParameters`, `verbatimModuleSyntax`, so type-only imports must use `import type`), Vite with SWC, Ant Design v6 for components, Tailwind v4 for layout and styling, react-hook-form + zod v4 for forms, axios, react-router-dom v7 (data router), reactflow + dagre (organigram). `@/` aliases `src/`. SVGs import as React components through `vite-plugin-svgr`, where `black` becomes `currentColor`.

UI text, validation messages and error fallbacks are in **Spanish**.

## Architecture

This is the frontend of an HR / organization management app (employees, areas, teams, organigram). It talks to a separate .NET-style backend at the hard-coded `http://localhost:5153/api` (`src/services/api/axiosInstance.ts`).

### Request flow: Service → Hook → Page

1. **Services** (`src/services/*Service.ts`) are thin objects of async functions that call `httpClient` and return `response.data` typed as `IResult<T>` (`src/interfaces/IRequest.ts`). List endpoints return `IResult<IPagedResult<T>>` and take an `IPagination` (`skip`, `take`, `search`; `skip` is the row offset, not a page number) as query params, plus an optional `AbortSignal`.
2. **Hooks** (`src/hooks/<domain>/use*.tsx`), one per operation (`useAreas`, `useCreateArea`, `useUpdateArea`, `useDeleteArea`, `use*Options` for select dropdowns), wrap service calls in `useApiRequest().execute(...)` and check `response?.isSuccess`. Mutation hooks take an `onSuccess` callback.
3. **`useApiRequest`** (`src/hooks/useApiRequest.tsx`) is the central place for request handling: it tracks loading, shows antd `message.success` with the backend's `result.message` (or `successMessage`), and on error parses ASP.NET ProblemDetails (`IValidation`) to show the first validation error. It returns `null` on failure and ignores aborts. Options: `silent`, `silentSuccess`, `errorFallback`.
4. List hooks use `useAbortController().getSignal()` to cancel stale requests and refetch whenever the `pagination` object from `usePagination()` changes.

The axios interceptors attach `Bearer` from `localStorage.token`. A 401 clears the token and redirects with `navigateTo("/login")` (which calls `Approuter.navigate`, outside React).

### Pages / feature modules

`src/pages/<feature>/` contains the page component plus `modals/` (Create/Update/Delete modals take `IDisclosure`: `open`, `onClose`, `reload?`), `components/`, and for multi-step forms `steps/`. The CRUD page pattern (see `pages/areas/Area.tsx`) is: `usePagination` → list hook → `CustomTable` with `ITableButtons` toolbar and a row `MenuDropdown` → modals toggled by local state and holding the selected record. Domain types live in `src/interfaces/<domain>/`, zod schemas in `src/schemas/<domain>.schema.ts` (export `type XFormValues = z.infer<...>`).

`pages/users/` is older and keeps its hooks and interfaces inside the page folder. Newer modules put them in `src/hooks` and `src/interfaces`.

### Forms

Modals build `useForm` with `zodResolver(schema)` (or `useFormValidation(schema)`), wrap fields in `<FormProvider>`, and use the generic controlled wrappers in `src/components/ui/form/` (`FormInput<T>`, `FormSelect<T>`, `FormTextarea<T>`, `FormDate<T>`). These read `control`/`errors` from `useFormContext` and render antd inputs inside `Field` and `FieldFooterError`. Their prop types are in `src/interfaces/ui/IFormItems.ts`. Form values are mapped to the API DTO in `onSubmit` (e.g. `department` → `departmentId`).

### App shell, routing, context

- `App.tsx` nests: antd `ConfigProvider` (primary `#00A86B`) → `LoaderProvider` → `ThemeProvider` → `AuthProvider` → `RouterProvider`.
- `src/routes/Approuter.tsx`: `Layout` → `login`, and `Main` (sidebar + `<Outlet/>` card) → feature routes.
- The **sidebar menu comes from the backend** (`MenuService` / `useMenuManagement`). Menu items reference icons by string alias, resolved by `resolveIcon(alias, variant)` (`src/utils/resolveIcon.ts`, or the `useIcon` hook) against `ICON_REGISTRY` in `src/icons/registry.ts` (antd icons + custom SVGs in `CustomIcons.tsx`). Icon types live in `src/interfaces/ui/IIcon.ts`; `IconAlias` is derived from the registry keys, so a new icon only needs an entry in `ICON_REGISTRY`. Unknown aliases fall back to a question-mark icon and log a warning.
- `AuthProvider` decodes the JWT `sub` and loads the current user through `EmployeeService.GetEmployeeByUserId`. Access it with `useAuthContext` (`src/hooks/context/`).
- Theme (light/dark) toggles the `dark` class on `<html>` and is saved in localStorage.
- Tailwind theme tokens (the `jade-*` brand palette, dot-pattern backgrounds) are defined in `src/index.css` under `@theme`.

dont add comments
