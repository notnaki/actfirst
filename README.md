# ActFIRST

Standalone site for **ActFIRST** — *Small Actions, United Impact!* — an SPARC 5665 initiative.

Next.js 16 + Tailwind 4. Content (page text and projects) is read from Supabase
(`site_settings` rows `actfirst_*` and the `actfirst_projects` table); defaults render if empty.

```bash
cp .env.example .env.local   # fill in Supabase URL + anon key
npm install && npm run dev   # http://localhost:3000 → /en
```
