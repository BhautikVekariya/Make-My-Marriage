# Make My Marriage contributor instructions

Make My Marriage is a collaborative Indian wedding planner. V1 supports one wedding per registered user, Admin and Manager memberships, and account-free guest access through secure links.

## Source of truth

- Read [PRD.md](PRD.md) for product behavior, [SYSTEM_DESIGN.md](SYSTEM_DESIGN.md) for architecture, [DATABASE_DESIGN.md](DATABASE_DESIGN.md) for persistence, and [API_DESIGN.md](API_DESIGN.md) for HTTP contracts. These files live at the repository root.
- Inspect the relevant code before editing. Reuse existing components and utilities. Keep edits focused. Surface conflicts between baselines and obtain clarification before changing an approved contract.
- Update affected documentation with approved changes. Keep the README accurate about implemented features and development commands.

## Architecture and code

- Maintain one Next.js App Router application on Node.js. Use React, strict TypeScript, Tailwind CSS and Lucide when icons are needed, REST Route Handlers, Zod validation, and MongoDB Atlas with Mongoose. Approved providers are Vercel, Cloudflare R2, Resend, Google Places, and YouTube embeds. MongoDB-backed email jobs are processed by Vercel Cron.
- Keep page and request handling in `src/app/`, domain rules and data access in `src/modules/`, and shared server infrastructure in `src/server/`. Keep Route Handlers thin and follow the documented HTTP paths, response shapes, pagination, and error codes.
- Keep authentication use cases in `src/modules/auth/` and session persistence, cookie handling, and authentication guards in `src/server/auth/`. The planned `/onboarding` route requires an authenticated user and must be accessible without a wedding membership. Workspace routes under `/app` require membership.
- Use `src/modules/photos/` for photo and gallery business rules. Preserve `/invite/[token]` and `/gallery/[token]` for guests. Keep `src/modules/email-jobs/` separate from email delivery infrastructure in `src/server/email/`.
- Prefer Server Components and mark sensitive modules as server-only when introduced. Use Client Components for interactivity and pass only serializable view data to them. Create `src/lib/` for shared utilities and `src/hooks/` for reusable React hooks when needed.
- Use the `@/*` alias, descriptive names, lowercase kebab-case files, and PascalCase components. Prefer named exports for shared code and follow Next.js page and layout conventions. Type important boundaries and avoid `any` and unnecessary abstractions.

## Data, security, and errors

- Validate inputs at boundaries, including IDs, filters, and payloads. Follow the database design for indexes, transaction boundaries, and integrity constraints. Derive wedding scope from verified membership or the authorized guest link. Scope queries and related records to that wedding and use the documented `NOT_FOUND` response for inaccessible tenant resources.
- Enforce authorization on the server. Admins alone administer memberships. Protect the final Admin during removal or demotion, including concurrent requests. Honor the unique one-wedding membership constraint.
- Use established password hashing and revocable server-side sessions with hashed opaque tokens, expiry checks, and `HttpOnly`, production `Secure`, `SameSite` cookies. Apply CSRF protection where needed and rate-limit sensitive actions. Return generic authentication errors.
- Use unpredictable, purpose-scoped guest tokens and signed access to private media. Validate uploads and verify tenant ownership of stored objects. Keep credentials in server-only environment variables and document required settings with each integration.
- Map expected failures to the API contract. Log enough context to diagnose failures while omitting personal data, secrets, session and guest tokens, signed URLs, and raw provider responses.

## UI, verification, and Git

- Reuse the Make My Marriage tokens in `src/app/globals.css`, Manrope for headings, Inter for body text, and Fraunces for editorial accents. Preserve keyboard access, visible focus, and responsive layouts.
- Run the relevant typecheck, lint, format check, build, and smoke test. Add meaningful tests around behavior such as tenant isolation, permissions, sessions, guest tokens, and uploads. Colocate unit tests and use `tests/integration/` and `tests/e2e/` when needed. Report failures and verification limits plainly.
- Use npm and the repository lockfile. Add stable, compatible dependencies when a feature needs them. Follow the Conventional Commits format and retain existing user changes. Commit or push only with explicit approval.
