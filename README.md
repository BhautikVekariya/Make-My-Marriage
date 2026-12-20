# Make My Marriage

Make My Marriage is a shared workspace for couples and families planning an Indian wedding. V1 centers each workspace on one wedding. Admins and Managers plan together, Admins manage wedding membership, and guests use secure links without creating accounts.

The public homepage introduces the product and previews a sample wedding workspace, family collaboration, guest access, and wedding website themes. Its demo uses static sample data. Signed-out visitors see Sign in and Start planning. Signed-in visitors see Complete setup until they join a wedding, then Dashboard. The initials menu shows account details, the relevant links, Wedding Settings for members, and Sign out. Signing out in another tab leaves the homepage public. The planned product includes events, tasks, guest lists, email and WhatsApp invitation sharing, RSVPs, expenses, vendors, a public wedding website, private photo sharing and guest uploads, and YouTube livestream embeds.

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

The project is a single modular monolith. The installed stack is Next.js App Router, React, TypeScript, Tailwind CSS, and Lucide icons. The account flow uses Node.js REST Route Handlers, Zod, MongoDB with Mongoose, and server-side sessions. Password recovery uses Resend. Planned integrations include Cloudflare R2, Google Places, YouTube embeds, and MongoDB-backed email jobs processed by Vercel Cron. Vercel is the planned hosting platform.

- `src/app/` contains `page.tsx` for `/`, the root layout, global styles, the favicon, and local font assets.
- `src/components/home/` contains the homepage sections, navigation, link data, and brand mark.
- `src/components/account/` contains account, onboarding, and logout forms.
- `src/app/` also contains the account pages and REST handlers. Sign-in opens `/onboarding`. Users without a membership create a wedding there. Both names, wedding date, city and time zone (default `Asia/Kolkata`) are required. Wedding title and description are optional. Admins and Managers can edit both names, the wedding date, city, time zone, title and description, then save and continue to `/app`. Guest pages are planned at `/invite/[token]` and `/gallery/[token]`.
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

- **Homepage navigation.** The server checks the session and wedding membership before rendering the header. Signed-in users can open Dashboard or Complete setup and sign out from the profile menu. Members can also open Wedding Settings. Signing out updates other open tabs. The homepage checks for expired sessions on focus and every minute while visible for signed-in users.
- **Accounts and recovery.** Signup, login, logout, current-user lookup and email-based password reset are implemented. Password reset revokes existing sessions.
- **Wedding setup.** Sign-in opens `/onboarding`. The creator becomes the first Admin. Admins and Managers can update saved details. The wedding API supports `POST`, `GET` and `PATCH` on `/api/wedding`.
- **Dashboard.** The private `/app` page shows the couple’s names, wedding date, countdown in the wedding time zone, location and membership role. **Edit wedding details** returns to the prefilled setup form. Upcoming events are a placeholder. The public homepage uses sample data.

Automated checks use mocked email delivery. Confirm database transactions on a test replica set and verify real delivery separately before release. A full signed-in browser walkthrough with persisted data is still pending.

### Account foundation follow-up

- [ ] Set login and signup forms to submit with POST before JavaScript loads. Verify that credentials never appear in the URL with JavaScript disabled.
- [ ] Use the documented server-keyed HMAC-SHA-256 for session issuance, lookup, and revocation. Plan the transition for existing sessions before rollout.
- [ ] Resolve how Admins will retrieve stable gallery links. Proposed design: retain the token hash for guest lookup and store an encrypted copy for authorized retrieval. Approve the persistence change and plan how existing weddings will receive their first shareable link.
- [ ] After the form and session fixes, manually test signup validation, successful and duplicate signup, wrong-password and successful sign-in, and logout in the browser. Verify that opening `/app` after logout redirects to sign-in.

### Smoke test

Check that a new wedding shows **Create wedding** and a saved wedding shows **Save and continue**. Submit spaces in each name and city field and verify that the prompt identifies the field and clears after correction.

1. With a new test account, open `/onboarding`, fill in the wedding details and select **Create wedding**.
2. Confirm `/app` shows **Your wedding is ready**, both names, the saved date, countdown, location, time zone and any title and description.
3. Select **Edit wedding details**. Verify `/onboarding` opens with all seven values prefilled. Change a detail, select **Save and continue** and check that the same dashboard shows the change after a refresh.
4. Log out and sign back in. Verify the saved setup opens and **Save and continue** returns to the same dashboard.

Open the homepage, onboarding and the workspace in separate tabs in the same browser profile. Sign out from the homepage profile menu. Confirm that the homepage shows **Sign in** and **Start planning** and both private tabs switch to sign-in without a manual refresh. Also check that editing a failed login clears the error and that a spaces-only signup name prompts you to enter your name.

### Next steps

Member invitations are next. The remaining roadmap covers planning tools, guests and invitations, expenses and vendors, wedding websites, photos, livestream, and production readiness.

## Password recovery

From /login, choose **Forgot password?** to open /forgot-password. Set NEXT_PUBLIC_APP_URL to the trusted application origin (HTTPS in production), RESEND_API_KEY to a server-only sending key and EMAIL_FROM to a verified Resend sender. Disable link tracking for recovery emails so the /reset-password URL fragment stays private and intact.

POST /api/auth/forgot-password returns generic confirmation before background delivery. Check server logs for delivery failures. Resend becomes available after 45 seconds. Each ten-minute window allows three requests per normalized email and ten submissions per token at POST /api/auth/reset-password, with separate aggregate limits. Links expire after 30 minutes. A successful reset consumes all outstanding links and revokes all sessions in one MongoDB transaction. Sign in again using the new password.
