# apps/web: Email Agent review app

Next.js (App Router, Cache Components), Tailwind v4 and shadcn/ui (Base UI). This is the
review queue and admin UI from the MVP architecture. It implements the **Email Agent — UX v1** design.

```bash
pnpm install        # from the repo root
pnpm dev            # http://localhost:3000
```

## Where things are

- `src/app/globals.css` holds the design tokens: Teal 700 accent, ink and canvas neutrals, and the
  red, amber and green meaning colours, in light and dark. Use the token classes (`bg-subtle`,
  `text-faint`, `bg-red-bg`, `border-amber-border`…), not hex values.
- `src/components/ui` holds the shadcn primitives. Button and Badge have extra design variants.
- `src/components/app` holds the shell (sidebar, top bar) and shared pieces (grid tables, pills,
  filter chips, segmented control, toasts).
- `src/components/draft-review` holds the three-pane Draft review (thread / draft / why), plus the
  send-check and discard dialogs.
- `src/lib/sample-data` holds the Northline Freight sample data. Replace it with queries from
  `packages/db` once the worker and database exist. `src/lib/types.ts` mirrors the data model.
- `src/lib/session.ts` returns the signed-in user. Auth.js with Entra ID replaces it.

## Designed states

| State | URL |
| --- | --- |
| Queue: empty / loading / first day | `/queue?state=empty`, `?state=loading`, `?state=preparing` |
| Draft: generating | `/queue/r1?mode=generating` (or `/queue/r6`) |
| Draft: out of date | `/queue/r1?mode=outofdate` (add `&edited=1` for "Keep my edits") |
| Draft: colleague handling | `/queue/r1?mode=handling` |
| Draft: shadow mode | `/queue/r8?mode=shadow` |
| Draft: red-flag check / discard | `/queue/r8?dialog=confirm`, `/queue/r1?dialog=discard` |
| Draft: send failed | `/queue/r1?toast=failed&edited=1` |
| Sign-in error | `/sign-in?error=no-access` |
| Rule editor prefilled | `/rules?new=allow&value=halden-outdoor.example` |

Dark mode is in the user menu (avatar, top right).

## Keyboard

J / K move and Enter opens in the queue. In a draft: ⌘↵ sends, R regenerates, E edits, and Esc goes
back to the queue. Anywhere: / searches and ? lists the shortcuts.
