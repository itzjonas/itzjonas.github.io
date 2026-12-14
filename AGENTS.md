# Commands

- `yarn lint` - run ESLint checks.
- `yarn test` - run Jest tests.
- `yarn build` - run production build.

# Code Style

- Keep imports at top of file; no inline imports.
- Always alphabetize where lint rules apply:
  - import declarations
  - named import/export specifiers
  - object keys (including destructured params/patterns)
  - TypeScript interface and object type members
  - union and intersection type constituents
- If order is behaviorally significant, keep the original order and add a local ESLint disable comment with a short reason.

# Canonical Examples

- Good:

```ts
const { email, firstName, lastName } = user;
type Address = { city: string; state: string; zip: string };
import { Button, Card, Modal } from '@/components/ui';
```

- Bad:

```ts
const { lastName, email, firstName } = user;
type Address = { zip: string; city: string; state: string };
import { Modal, Button, Card } from '@/components/ui';
```

# Boundaries

- Always: run `yarn lint` after style-impacting edits.
- Ask first: broad autofix across the full repo.
- Never: disable sorting rules globally to avoid fixing local ordering issues.

<!-- BEGIN:nextjs-agent-rules -->

# This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->
