# Make My Marriage

Make My Marriage is a shared workspace for couples and families planning an Indian wedding. V1 centers each workspace on one wedding. Admins and Managers plan together, Admins manage wedding membership, and guests use secure links without creating accounts.

The current scaffold provides the temporary homepage, brand tokens, local fonts, and development tooling. The planned product includes events, tasks, guest lists, email and WhatsApp invitation sharing, RSVPs, expenses, vendors, a public wedding website, private photo sharing and guest uploads, and YouTube livestream embeds.

## Local development

Use Node.js 24 LTS and npm 11. From the repository root, run the following and open `http://localhost:3000`.

```sh
npm ci
npm run dev
```

The scaffold runs without an environment file or external credentials. When an integration is introduced, copy `.env.example` to `.env.local` and configure its values there. `NEXT_PUBLIC_APP_URL` is the public origin used for absolute links. Server credentials belong in server-only variables and local environment files are ignored by Git.

| Command                | Purpose                                          |
| ---------------------- | ------------------------------------------------ |
| `npm run dev`          | Start the development server                     |
| `npm run build`        | Compile the production application               |
| `npm start`            | Serve the latest production build                |
| `npm run lint`         | Run ESLint with Next.js and TypeScript rules     |
| `npm run typecheck`    | Generate Next.js types and run strict TypeScript |
| `npm run format`       | Format maintained files with Prettier            |
| `npm run format:check` | Check formatting without writing files           |

Run type checking, lint, formatting checks, and a production build before review. For a smoke test, open `/` and verify that the Make My Marriage heading and scaffold status render. Unit, integration, and end-to-end tooling will be introduced with the first meaningful test cases.

## Architecture and repository layout

The project is a single modular monolith. The installed stack is Next.js App Router, React, TypeScript, and Tailwind CSS. The approved stack adds Node.js REST Route Handlers, Zod, MongoDB Atlas with Mongoose, custom server-side sessions, Cloudflare R2, Resend, Google Places, YouTube embeds, and MongoDB-backed email jobs processed by Vercel Cron. Vercel is the planned hosting platform.

- `src/app/` contains the root layout, global styles, local font assets, and `(marketing)/page.tsx` for `/`.
- As features arrive, `src/app/` will own page layouts and thin REST handlers. The planned `/onboarding` route will require an authenticated account and allow users without a wedding membership. The `/app` workspace will require membership. Guest pages will keep `/invite/[token]` and `/gallery/[token]`.
- `src/modules/` will own domain services, schemas, and models. `modules/auth/` will own authentication business logic, `modules/photos/` will own photo and gallery business rules, and `modules/email-jobs/` will own email job processing. `src/server/` will own shared server infrastructure, with sessions and authentication guards in `server/auth/`.
- Add `src/components/`, `src/lib/`, and `src/hooks/` for shared UI, utilities, and reusable React hooks as needed. Colocate unit tests with their modules and use `tests/integration/` and `tests/e2e/` for cross-boundary tests.

Tailwind tokens are defined in `src/app/globals.css`. The app serves the Latin variable builds of Manrope and Inter locally, with SIL Open Font License notices in `src/app/fonts/`. The assets come from the Fontsource 5.3.0 packages. Fraunces is reserved for editorial use. [Manrope](https://fontsource.org/fonts/manrope) · [Inter](https://fontsource.org/fonts/inter)

## Project documentation

- [Product requirements](PRD.md)
- [System design](SYSTEM_DESIGN.md)
- [Database design](DATABASE_DESIGN.md)
- [API design](API_DESIGN.md)
- [Contributor and agent instructions](AGENTS.md)

## Git workflow

Use short-lived feature branches off `main` once the initial commit is in place. Keep changes focused, review the npm lockfile when dependencies change, and use Conventional Commits such as `feat(weddings): add onboarding` or `docs: clarify session rules`. Commits and pushes by coding agents require explicit approval.

## Milestones

After scaffold review, the next milestone is core infrastructure and the testing foundation. Authentication and sessions follow, then wedding onboarding, membership, and tenant authorization. The remaining roadmap covers the workspace UI, planning tools, guests and invitations, expenses and vendors, wedding websites, photos, livestream, and production readiness.
