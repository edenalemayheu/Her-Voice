<<<<<<< HEAD
# Safe Space Ethiopia (frontend demo)

Frontend only. All directory entries are placeholders, no backend or Supabase client is present, and demo report/case data is held only in memory. No analytics or external scripts are used. Amharic starter strings and article placeholders need native review.

## Run locally

```sh
npm install
npm run dev
```

## Checks

```sh
npm run build
npm run lint
npm test
```

## Safe demo use

- Start at `/`, switch to Amharic, then try the help, service directory, learning, report and case check pages.
- The report flow creates an in-memory case code; it disappears on refresh. Do not enter real personal information.
- Trusted contacts and safety plan progress are the only user content persisted locally (`ss_contacts`, `ss_plan`). Preferences use `ss_prefs`. Evidence notes and drafts remain in memory.
- Quick Exit asks for confirmation, clears `sessionStorage`, and replaces the current location with Google. It does not clear browser history.

## Supabase swap guide

Replace only function bodies in `src/api/index.ts`; keep the typed signatures and UI callers stable. Current local arrays live in `src/data/index.ts`.

| API function | Future source |
| --- | --- |
| `getServices`, `getService` | `services` plus `service_categories`, `regions`, `zones`, `woredas` |
| `getArticles`, `getArticle` | published `articles` joined to `article_categories` |
| `getEmergencyNumbers` | `emergency_numbers` |
| `getCounselors` | `counselors` and active `organizations` |
| `getEvents` | approved `events` |
| `getGlossary` | `glossary_terms` |
| `getMaterials` | `materials` and public materials storage |
| `submitReport` | `submit-report` Edge Function; `reports` and private attachment storage |
| `checkCase` | `check-case` Edge Function; hashed report/request case code and `case_messages` |
| `sendCaseMessage` | `send-case-message` Edge Function and `case_messages` |
| `sendFeedback` | reviewed anonymous feedback table |

The current report mock is not a secure-case implementation. Production work must use Edge Functions, rate limiting, honeypots, no IP/device identifiers, RLS, private storage, encrypted contact values, retention controls and security review described in the implementation specification. Do not add a service-role key to this frontend.
=======
# Her-Voice
A website that works on empowering survivors to speak up and report incidents safely.
>>>>>>> a6d978aea42704b42ee8bc265f3bb6233dd44fb6
