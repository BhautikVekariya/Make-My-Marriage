# Make My Marriage

Make My Marriage is a shared workspace for couples and families planning an Indian wedding. V1 centers each workspace on one wedding. Admins and Managers plan together, Admins manage wedding membership, and guests use secure links without creating accounts.

The public homepage introduces the product and previews a sample wedding workspace, family collaboration, guest access, and wedding website themes. Its demo uses static sample data. The planned product includes events, tasks, guest lists, email and WhatsApp invitation sharing, RSVPs, expenses, vendors, a public wedding website, private photo sharing and guest uploads, and YouTube livestream embeds.

## Local development

Use Node.js 24 LTS and npm 11. From the repository root, run the following and open `http://localhost:3000`.

```sh
npm ci
npm run dev
```

The homepage runs without an environment file. To try accounts and onboarding, copy `.env.example` to `.env.local`, set `MONGODB_URI` to an Atlas cluster or a local MongoDB replica set with transaction support, and set `NEXT_PUBLIC_APP_URL` to the origin you use in your browser. Server credentials belong in server-only variables and local environment files are ignored by Git.

| Command                | Purpose                                          |
| ---------------------- | ------------------------------------------------ |
| `npm run dev`          | Start the development server                     |
| `npm run build`        | Compile the production application               |
| `npm start`            | Serve the latest production build                |
| `npm test`             | Run Vitest unit and integration tests            |
| `npm run lint`         | Run ESLint with Next.js and TypeScript rules     |
| `npm run typecheck`    | Generate Next.js types and run strict TypeScript |
| `npm run format`       | Format maintained files with Prettier            |
| `npm run format:check` | Check formatting without writing files           |

Run tests, type checking, lint, formatting checks, and a production build before review. Vitest runs a homepage render test and can discover colocated unit tests and integration tests under `tests/integration/`. For a browser smoke test, open `/` and verify that the homepage heading, demo workspace, and favicon render. Follow the navigation and demo links at desktop and mobile widths.

Set `MONGODB_TEST_URI` in the shell to run the account and onboarding integration test against a test replica set. The test creates a temporary database and removes it afterward. Use a test deployment where those operations are permitted.

## Architecture and repository layout

The project is a single modular monolith. The installed stack is Next.js App Router, React, TypeScript, Tailwind CSS, and Lucide icons. The account flow uses Node.js REST Route Handlers, Zod, MongoDB with Mongoose, and server-side sessions. Planned integrations include Cloudflare R2, Resend, Google Places, YouTube embeds, and MongoDB-backed email jobs processed by Vercel Cron. Vercel is the planned hosting platform.

- `src/app/` contains `page.tsx` for `/`, the root layout, global styles, the favicon, and local font assets.
- `src/components/home/` contains the homepage sections, navigation, link data, and brand mark.
- `src/components/account/` contains account, onboarding, and logout forms.
- `src/app/` also contains the account pages and REST handlers. Signed-in users without a membership go to `/onboarding`. Members go to `/app`. Guest pages are planned at `/invite/[token]` and `/gallery/[token]`.
- `src/modules/auth/` and `src/modules/weddings/` contain account and wedding logic and models. `src/server/` provides database access, HTTP helpers, sessions, and authentication guards.
- Add `src/lib/` and `src/hooks/` for shared utilities and reusable React hooks as needed. Colocate unit tests with their modules and use `tests/integration/` and `tests/e2e/` for cross-boundary tests.

Tailwind tokens are defined in `src/app/globals.css`. The app serves the Latin variable builds of Manrope and Inter locally, with SIL Open Font License notices in `src/app/fonts/`. The assets come from the Fontsource 5.3.0 packages. Fraunces is served locally from Fontsource for editorial accents. [Manrope](https://fontsource.org/fonts/manrope) · [Inter](https://fontsource.org/fonts/inter)

## Project documentation

The entries in `docs/` link to the source documents at the repository root.

- [Product requirements](PRD.md)
- [System design](SYSTEM_DESIGN.md)
- [Database design](DATABASE_DESIGN.md)
- [API design](API_DESIGN.md)
- [Contributor and agent instructions](AGENTS.md)

## Git workflow

Use short-lived feature branches off `main` once the initial commit is in place. Keep changes focused, review the npm lockfile when dependencies change, and use Conventional Commits such as `feat(weddings): add onboarding` or `docs: clarify session rules`. Commits and pushes by coding agents require explicit approval.

## Milestones

### Current status

The public homepage and sample workspace are complete. Testing and review are complete for the account foundation. The account API supports signup, login, logout, and current-user lookup. Signed-in users can create a wedding and retrieve its details through `POST` and `GET` on `/api/wedding`. The creator becomes the first Admin. The private workspace displays the wedding details and membership role. Upcoming events are still a placeholder.

### Account foundation follow-up

- [ ] Set login and signup forms to submit with POST before JavaScript loads. Verify that credentials never appear in the URL with JavaScript disabled.
- [ ] Use the documented server-keyed HMAC-SHA-256 for session issuance, lookup, and revocation. Plan the transition for existing sessions before rollout.
- [ ] Resolve how Admins will retrieve stable gallery links. Proposed design: retain the token hash for guest lookup and store an encrypted copy for authorized retrieval. Approve the persistence change and plan how existing weddings will receive their first shareable link.
- [ ] After the form and session fixes, manually test signup validation, successful and duplicate signup, wrong-password and successful sign-in, and logout in the browser. Verify that opening `/app` after logout redirects to sign-in.

### Smoke test

To smoke-test the flow, start at `/`, select **Start planning**, create an account and wedding, log out, and log back in to confirm the same workspace opens.

To check logout across tabs, open onboarding or the workspace in two tabs in the same browser profile. Log out in one tab and confirm the other switches to sign-in without a refresh. Also check that editing a failed login clears the error and that a spaces-only signup name prompts you to enter your name.

### Next steps

Password recovery and member invitations are upcoming. The remaining roadmap covers planning tools, guests and invitations, expenses and vendors, wedding websites, photos, livestream, and production readiness.
