# Agent instructions

- Project overview and commands: [README.md](../README.md).
- Stack: Next.js 16 App Router, React 19, TypeScript 5 and Tailwind CSS 4.
- UI entry points: `app/page.tsx`, `app/layout.tsx`, and `app/globals.css`.
- The page is currently a Spanish, responsive landing page. Preserve `lang="es"`, semantic landmarks, anchor navigation, and readable mobile layouts.
- Keep page components in `app/`; use `@/*` imports for workspace-root modules. Metadata belongs in `app/layout.tsx` unless route-specific metadata is introduced.
- Next.js APIs and conventions may differ in this installed version. Before implementation, consult `node_modules/next/dist/docs/` for the relevant API. Also preserve [AGENTS.md](../AGENTS.md) framework-generated blocks.
- `cacheComponents` and `partialPrefetching` are enabled in `next.config.ts`; verify behavior after adding dynamic rendering or data fetching.
- Run `npm run lint` and `npm run build` after code changes. Use `npm run dev -- --hostname 127.0.0.1` for the local site.
