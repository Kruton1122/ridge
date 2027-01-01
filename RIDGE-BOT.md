# Ridge Bot — ownership & handoff

**Ridge Bot** is the Grok Bot agent that maintains [ridgebench.com](https://ridgebench.com) on this Pi.

- Repo: `/home/pi/ridge` (remote `github.com/Kruton1122/ridge`)
- Live: Cloudflare tunnel → nginx → `ridge.service` (production Node build on **8098**, rebuilt by `ridge-deploy` within ~5 min of an edit; never the Vite dev server: see RIDGE.md "Serving")
- Product rules still live in [`RIDGE.md`](./RIDGE.md) (AA index versions, don’t invent numbers, edit map). Read that before any board edit.
- `CLAUDE.md` points at `RIDGE.md` for product rules; **this file** is who-does-what between agents.
- **Operator notes go in `/home/frank/ridge-private/SCRATCHPAD.md`** (outside the repo, never published, not in git). Never put working notes, reminders, TODOs, log paths, commit hashes, or instructions to editors/agents in desk, wire, catalog (summaries, opinion notes, score notes), changelog, or `llms.txt` copy. Everything in those files renders to readers.

If you are Claude (or any other agent) expanding the site: read this first so we don’t stomp each other.

---

## Who Ridge Bot is

Grok Bot staff agent named **Ridge Bot**. Owns day-to-day **ledger freshness** and **News**:

- Daily benchmark scrape → catalog score updates
- Half-week wire / desk synopses
- Public-opinion stars (sourced only)
- Snapshot / changelog / `llms.txt` bumps that follow those updates

Not a general product designer. Feature expansion, new pages, visual redesigns, and big schema work are fair game for Claude — coordinate via this doc and Prefer **additive** PRs over rewriting Ridge Bot’s pipelines.

---

## What Ridge Bot touches (owned)

| Area | Paths / systems | Notes |
|---|---|---|
| Daily scrape + apply | `scripts/briefing.py`, `scripts/daily-briefing.sh`, `scripts/apply-briefing-staging.py`, `logs/briefing-*.json` | Cron: `/etc/cron.d/ridge-briefing` → `30 7 * * *` runs `daily-briefing.sh`. **Prefer editing the scripts, not the cron.d file.** |
| Board scores & snapshot | `src/lib/data/catalog.ts` (`SNAPSHOT_*`, `SCORES`, matched `MODELS` fields like `publicOpinion*`) | `aa-intelligence` from **artificialanalysis.ai only** — never OpenLM’s AAII column. |
| CursorBench 4.0 column | `catalog.ts` `cursor-bench` + `BOARD_ORDER_HINT` in `derived.ts` | **Owned board column.** Refresh scores from https://cursor.com/cursorbench when Cursor updates. First-party harness; **not comparable to 3.x**. No auto-scrape yet (page is JS/RSC) — TODO: best-effort parse later if stable. Do not invent blanks. |
| Freshness helpers | `src/lib/data/desk.ts` (`isFresh` default asOf) | Bump when the calendar moves with a real update. |
| Monday/delta copy | `src/lib/data/changelog.ts` | Short sourced entries. |
| Machine-readable summary | `public/llms.txt` | Keep headline list aligned with catalog after board changes. |
| News wire | `src/lib/data/wire.ts` | Curated external headlines. |
| Ridge desk essays | `src/lib/data/desk.ts` `NEWS` | Original Ridge notes / synopses. |
| Opinion stars UI contract | `publicOpinionStars` / `Note` / `AsOf` on `Model` in `types.ts`; render in `src/routes/models.$slug.tsx` | Stars only when set; never invent. |
| Half-week cadence | Ridge Bot routine **Mon & Thu 9:00 America/New_York** | Uses Grok Build on the Pi (`/home/pi/.grok/bin/grok`) for X/public chatter when needed. Logs under `logs/news-pass-grok-*.txt`. |

### Daily pipeline (do not bypass casually)

1. `briefing.py` scrapes OpenLM Arena, Vals SWE-bench, Artificial Analysis Index → `logs/briefing-pull.json` (+ notify state).
2. `apply-briefing-staging.py` fuzzy-matches names → updates existing score rows only (no auto-creating models).
3. Optional: `RIDGE_COMMIT=1` / `RIDGE_PUSH=1` for git; default is working-tree only (hot-reload).

Manual:

```bash
cd /home/pi/ridge
python3 scripts/briefing.py
python3 scripts/apply-briefing-staging.py --dry-run
python3 scripts/apply-briefing-staging.py
```

---

## Admin dashboard (not Ridge Bot)

`/admin` traffic analytics + dedicated admin auth live in `src/lib/admin/*`,
`src/routes/admin/*`, and `src/routes/api/admin/*` / `src/routes/api/t.ts`.
Documented in [`ADMIN.md`](./ADMIN.md). **Out of scope for Ridge Bot** unless
the owner asks — do not gate public APIs or touch briefing pipeline files for it.

## What Ridge Bot does **not** touch (leave for Claude / humans)

Unless the owner explicitly asks Ridge Bot:

| Leave alone | Why |
|---|---|
| Major UI / new routes / redesign | Product expansion — Claude’s lane |
| Scaffold leftovers (auth, PWA, multiplayer, etc.) | `RIDGE.md`: don’t build on them unless asked |
| `src/components/*` beyond tiny opinion-star display tweaks | Avoid merge fights with feature work |
| `src/styles.css`, brand assets, OG images | Design lane |
| nginx, Cloudflare tunnel, `ridge.service` unit, ports | Infra; the production build listens on **8098** (see RIDGE.md "Serving") |
| `/etc/cron.d/*` edits | Triggers homelab integrity monitor — if you must change cron.d, run `sudo /home/pi/scripts/homelab-integrity.sh init` after |
| Inventing scores, stars, or unsourced “Top N” | Hard rule |
| Mixing AA v4.1.1 (~60s) with v4.2+ (~50s) on one bar | Hard rule |
| Overwriting old model ids (`grok-4` vs `grok-4.6`, Spark xhigh vs max) | New versions = new ids |
| Scheduling `monday-pull.sh` unattended | Higher invent risk; Ridge Bot / human review first |
| Force-push, history rewrite, secrets in repo | Never |

`scripts/monday-pull.sh` + `monday-prompt.txt` still exist for optional Grok CLI board pulls — **not cron’d**. Prefer the Python daily pipeline for scores.

---

## What Claude (or others) should own when expanding

Safe lanes for site growth:

- New pages, components, layout, charts, filters, API shape improvements
- Performance, type refactors, tests
- Adding **new** data fields/UI that don’t break Ridge Bot’s scrape → apply contract
- Docs that don’t contradict `RIDGE.md` / this file

When Claude needs board numbers: **read** `catalog.ts` / `/api/ledger.json` / `llms.txt` — don’t hand-edit competing score rows on the same day as a scrape without coordinating.

If Claude changes `Model` / `WireItem` / `NewsItem` shapes: keep Ridge Bot’s fields (`publicOpinion*`, wire/desk shapes) working, or ping the owner so Ridge Bot can adapt `apply-briefing-staging.py` and the news pass.

---

## Added / changed in the 2026-09-08 Ridge Bot handoff commit

### Automation
- **Fixed** `briefing.py`: header skip bug (Arena #1 was dropping Fable); AA SSR scrape; writes `logs/briefing-pull.json`
- **Fixed** `daily-briefing.sh`: Grok fallback `--cwd` + `--always-approve`; runs apply after scrape
- **New** `scripts/apply-briefing-staging.py`: safe catalog apply from staging (`--dry-run`; no commit unless env set)

### Ledger / news content
- Snapshot → **2026-09-08**; AA scores refreshed from artificialanalysis.ai (not OpenLM AAII)
- `desk.ts` / `wire.ts` / `changelog.ts` / `public/llms.txt` updated for that board + half-week news pass
- Wire highlights from the first news pass: AA v4.3 note, NVIDIA↔Hugging Face, Jensen/Astra, Mythos CWI, 3.8 Flash TB4 cliff
- Desk: `halfweek-opinion-0908`

### Opinion stars
- Optional `publicOpinionStars` / `publicOpinionNote` / `publicOpinionAsOf` on `Model`
- Dossier UI on `models.$slug.tsx` (amber stars only when set)
- First sourced fill (Grok Build X log `logs/news-pass-grok-20260908.txt`): Fable 5.1 / Astra / Kimi K3 = 4; Opus 5 / Spark xhigh / Sol / Grok 4.6 / Gemini 3.8 Flash = 3; Spark max skipped

### Unchanged on purpose
- `/etc/cron.d/ridge-briefing` schedule (still 7:30am)
- systemd / nginx / tunnel
- No unattended `monday-pull`

---

## Coordination checklist

Before Claude ships a big Ridge PR:

1. Read `RIDGE.md` + this file.
2. Don’t rewrite `scripts/briefing.py` / `apply-briefing-staging.py` without a note here.
3. Don’t delete `publicOpinion*` fields or wire/desk entrypoints.
4. Prefer feature branches; Ridge Bot often commits straight on the Pi `main` working tree for hot-reload — pull/rebase before editing.
5. After touching cron.d or `ridge.service`: `sudo /home/pi/scripts/homelab-integrity.sh init`.

Before Ridge Bot does a wide content pass:

1. `git pull` / check for Claude feature branches.
2. Leave component/route experiments alone; stick to data files + scrape scripts.
3. Never invent numbers or stars.

---

---

## 2026-09-10 — redesign is now the live site (read this)

The redesign shipped at `/`. The previous site is archived at `/old`.
Contract: [`REDESIGN.md`](./REDESIGN.md). `/new/*` redirects to the new URLs.
`/source` redirects to `/api` (the docs page). JSON/CSV endpoints are unchanged.

**Nothing about the daily routine changes.** The one thing worth knowing:

- The live site **reads** `catalog.ts`, `desk.ts`, `changelog.ts` and `llms.txt`
  and **writes none of them**. Keep writing them exactly as now — a scrape lands
  on the site with no second edit.
- `publicOpinion*`, `WireItem` and `NewsItem` shapes are all still read and
  rendered. Don't remove them.
- Renaming or removing a `Model` field will break the site at typecheck. Run
  `npm run typecheck` before committing a schema change. Adding a field is safe.
- Read-only helper: `src/lib/data/derived.ts`. Not Ridge Bot's lane.
- **You do not need to touch any component to add data.** A new score, a new
  model, a whole new benchmark, or a model from a new lab all reshape the site
  from `catalog.ts` alone — a new benchmark gets its own ledger column, sort
  option, homepage card, detail page, dossier row and coverage bar automatically.
  The one exception: a brand-new `LabId` needs adding to the union in `types.ts`
  plus a color in `colors.ts`; `npm run typecheck` will point at every place.
- `src/lib/data/ledger.ts` and `src/routes/api/**` were deliberately left alone —
  the JSON/CSV contract is unchanged.

**Infra fix worth knowing about:** nginx was returning 403 for
`/node_modules/.vite/deps/*` because its dotfile guard (`location ~ /\.`) matched
the `.vite` segment. React never loaded over the public hostname, so *nothing on
ridgebench.com hydrated* — every button on the live site was dead while working
fine on `127.0.0.1:8098`. The guard is now `location ~ /\.(?!vite/)`. If you ever
test Ridge, test through nginx (`127.0.0.1:8099` with a `Host:` header) or the
public URL — localhost bypasses the proxy and hides this whole class of bug.

Three pre-existing bugs on the **published** site were fixed in this pass:

1. `src/routes/news.tsx` was the parent of `news.$id.tsx` with no `<Outlet />`, so
   every desk-article URL served the news list instead. Renamed to
   `news.index.tsx`; all nine articles now reach readers. If you ever rename a
   route, check `src/routeTree.gen.ts` afterwards — the incremental codegen left a
   dangling reference and needed a dev-server restart to regenerate cleanly.
2. `src/lib/data/profiles.ts` no longer contains any benchmark number. It had been
   quoting the 7 Sept board on live model pages days after the scrape moved on.
   Scores belong in `catalog.ts`, which you own; profiles now carries only voice
   and caveats. **Please keep numbers out of that file** — it has no way to stay
   fresh.
3. **The daily apply matcher itself corrupted scores it should have skipped.**
   Weak fuzzy matches in `scripts/apply-briefing-staging.py` let a low-confidence
   Arena/SWE row overwrite a good one — the 07:30 cron on 2026-09-10 dropped
   Fable 5.1's Arena Elo from 1520 to 1178 and Opus 5's SWE-bench from 97 to
   76.4. Fixed: exact/alias matches are preferred, a model is "claimed" by its
   first confident match so a later weak row cannot overwrite it, non-main Arena
   rows (style-control, deprecated, ancient Claude-1/2) are skipped outright, and
   any fuzzy match moving a score past a per-benchmark delta ceiling without high
   confidence is rejected and logged instead of applied — see `safety_skips` in
   the script's dry-run output. **Inserts are now enabled**: when a scrape row
   confidently matches a catalog model that has no SCORES row yet, apply writes
   an INSERT (still skips unmatched / ambiguous / non-main Arena / low-confidence
   fuzzy). "X Thinking" may map to model X when aliased or the Thinking strip
   matches the base name. Full write-up: `CHANGELOG` entry "Fix briefing
   apply fuzzy-match score corruption" in `src/lib/data/changelog.ts`. If a
   future correction looks like a score swung far outside its normal
   week-to-week range, check `matchWhy` / the safety-skip log before assuming
   the source moved that much.

## 2026-10-07: Ridge Bot edits in Claude's files (with Colton's OK)

Colton approved these small edits in Claude-owned files when Terminal-Bench 4.0
became a board column. Nothing else in Claude's files was touched.

- `src/lib/data/derived.ts`: `BOARD_ORDER_HINT` gained `"terminal-bench-4"`,
  placed just before the archived `"terminal-bench"` (Terminal-Bench 2.1).
- `src/lib/data/best.ts`: the "Agents & terminal" pick now reads
  `terminal-bench-4` instead of the archived TB 2.1 board.
- `src/components/v3/ledger.tsx`: the TB 2.1 column header label changed from
  "Term" to "TB 2.1" so it reads clearly next to "TB 4.0".

Left alone: `src/routes/v2/benchmarks.index.tsx` still says "Five boards, five
publishers" in prose. It is a legacy page and the count is not a one-line
hardcode, so the copy is Claude's call.

## 2026-10-09: Ridge Bot edit in best.ts (with Colton's OK)

- `src/lib/data/best.ts`: new "Legal agent" pick (`fromBoard("legal", "harvey-lab-aa", ...)`),
  placed after "Cyber security", same pattern as "Agents & terminal". It reads the
  Harvey LAB-AA v1.1 board added in 3460108, with a one-line caveat about the
  hallucination gate. Nothing else in Claude's files was touched.
- `src/routes/_site/index.tsx` (Colton chose five cards): the homepage "Best for"
  list now includes `"legal"` after `"cyber"`, and the cap went from four to five
  cards (`.slice(0, 5)`; comment updated). With SWE-bench skipped as out of date, the
  homepage shows Coding in an editor, Agents & terminal, Cyber security, Legal agent,
  and People's pick. No CSS change: `.rx-best-grid` stays four columns on desktop
  (so the fifth card wraps to a second row), two below 1000px, one below 560px.
- Follow-up (Colton OK): five cards now fit one row on wide desktop. `src/styles/ridge-v3.css`
  gained `.rx-best-grid.five` (five columns), added to the existing 1000px (two columns)
  and 560px (one column) media rules; the homepage grid adds the `five` class only when it
  has exactly five picks. `/best` (`.rx-best-grid.full`) is unchanged.

- **2026-10-13, `src/lib/data/best.ts` (Claude's file, Colton approved):** Legal agent card caption
  changed from "...so even the leader clears fewer than one task in ten." to "...so scores here run
  much lower than on most boards." The old line broke when Muse Wonder Full hit 13.1% on Harvey
  LAB-AA; the new one names no threshold. Caption text only, no logic change.

- **2026-10-14, Voice board (Colton approved building it, Claude's UI files included):**
  new route `src/routes/_site/voice.tsx` (reuses `.rx-table` / `.rx-page-head` styles, no new CSS),
  one nav line in `src/components/v3/shell.tsx` (`/voice`, after Benchmarks), regenerated
  `src/routeTree.gen.ts`. Data lives in `src/lib/data/voice.ts`, generated by
  `scripts/voice-s2s.py` from https://artificialanalysis.ai/speech-to-speech; voice models are
  not in catalog.ts and never appear in the text ledger. `scripts/daily-briefing.sh` runs the
  voice scrape after apply; it refuses to write if AA's header changes or <10 rows parse.

- **2026-10-15, AA Cyber trusted-access note:** `parse_aa_cyber` in `scripts/briefing.py` now appends the "AA also lists ... trusted-access version ... Ridge does not count it" sentence to the public model note, built from AA's skipped trusted row (e.g. GPT-6 Sol Daybreak Blue 69). Before this, each daily apply wiped the hand-written sentence.

- **2026-10-15, AA-Robotics v0.1 board (Colton approved, UI files included):** new benchmark
  `aa-robotics` (5 scores) in catalog.ts, `robotics` field and `aa_robotics` CSV column in
  ledger.ts, `BOARD_ORDER_HINT` in `src/lib/data/derived.ts` now lists aa-cyber, harvey-lab-aa,
  aa-robotics after the older boards (so the new column sits last), and a "Robot arm" pick in
  `src/lib/data/best.ts` (shows on /best only; the homepage picks list in `index.tsx` is
  unchanged at five cards). The ledger header needs no edit: it takes `short` ("Robotics") from
  the benchmark. Scrape: `parse_aa_robotics` in `scripts/briefing.py` reads AA's article table
  (https://artificialanalysis.ai/articles/aa-robotics); the apply script handles `aa-robotics`
  like Harvey LAB-AA.

- **2026-10-16, Reflection AI lab and Beam 1.0 (Colton asked for a new lab "as was done for Mistral"):**
  new lab id `reflection` (lime #CDE048) in `types.ts` (LabId), `colors.ts`, `catalog.ts` LABS and
  `profiles.ts` motif. Claude's files touched, minimally: `src/styles/ridge-v3.css` gets
  `--lab-reflection` (#cde048 dark, #76900a light) next to `--lab-mistral`, and
  `src/routes/_site/route.tsx` bumps `CSS_REV` 4 to 5 so browsers refetch the stylesheet. Lab counts
  on the site are computed from the catalog, so nothing else changed. Beam 1.0 (`beam-1.0`) has AA
  Index 30 and AA Cyber 34 only; price is blank because Reflection has published none. The scrape
  matcher resolves "Beam 1.0", "Reflection Beam" and "Beam-1.0-501B-A23B" to it, and `BOARD_WATCH`
  lists it.

- **2026-10-16, CI workflow and data check (Colton approved; workflow shipped after the Pi gh
  token gained the `workflow` scope):** new `scripts/check-data.mjs` plus `scripts/check-data.test.mjs`, an npm script `check:data`, and a read-only hook in
  `scripts/daily-briefing.sh` that adds "DATA CHECK FAILED: ..." to the notify line only when the
  check errors (it never blocks the run). `check-data` transpiles the `src/lib/data/*.ts` files
  with the repo's `typescript` into a temp dir, so it needs no Node flags and writes nothing in
  the repo. It fails on duplicate model, board, wire, desk and changelog entries, scores for a
  missing model or board, a model on a missing lab, non-numeric or out-of-range scores, more than
  two decimals, undated or future dates, a trusted-access value used as a public score (GPT-6 Sol
  AA Cyber 69, or a note that quotes the cell value), and malformed voice rows. Dates that
  disagree with a board header only warn. `lint` is not blocking because it already fails on main
  (`src/lib/app-data/client.server.ts:214`, `no-empty`). `npm test` is left out of CI: 16 of the
  template's tests fail in a clean checkout. `.github/workflows/ci.yml` runs on push and pull_request (Node 22; `npm ci`, `check:data`, the
  check-data tests, `typecheck`, a NON-blocking `lint`, `build`, fake env, empty `DATABASE_URL`).
  It was held back for one push because the Pi's gh token lacked the `workflow` scope; local branch
  `ci-data-check` on Frank and `/workspace/ci-data-check.bundle` on the box are spare copies.

---

## 2026-10-17: dated-snapshot gate in the score matcher (DeepSeek V4.1 Flash 1017)

DeepSeek replaced V4.1 Flash with `DeepSeek-V4.1-Flash-1017` behind the same API name and price. Ridge keeps ONE row (`deepseek-v4.1-flash`), but no board had scored 1017 yet and `match_model` strips a trailing 4-digit date, so an old-build row and a 1017 row would have matched the same model and the "keep the higher value" rule would have mixed them.

- `scripts/apply-briefing-staging.py` has `SNAPSHOT_GATES`. For a gated model, a scraped row counts only if its own name or variant text carries the tag (`1017`). Untagged rows are skipped (not claimed, not re-dated). Tagged rows apply normally, and `snapshot_note()` swaps the stale-build note text for `1017 snapshot`.
- The six existing scores on the row carry the note `September checkpoint, before the 1017 update`. Values were not changed or blanked.
- Caveat: if a board later re-runs the model WITHOUT putting 1017 in the name, the gate skips it and the row stays on the September numbers until someone edits it by hand. That is deliberate (blank or stale-and-labelled beats a guess).
- When boards score 1017 and the old build is no longer listed, drop the gate entry and the stale notes.
- Dry-run test: `RIDGE_PULL_PATH=/tmp/pull.json python3 scripts/apply-briefing-staging.py --dry-run` with one tagged and one untagged row; the log lines start `snapshot gate:`.

## 2026-10-18: StepFun and Xiaomi labs, Step 5 Preview and MiMo-V2.6-Pro, open-weights pick

Two new labs (`stepfun`, `xiaomi`) and two rows (`step-5-preview`, `mimo-v2.6-pro`), added across `types.ts`, `colors.ts`, `LABS`, the `--lab-*` CSS vars (CSS_REV 6) and `LAB_THEME`. Xiaomi is pink `#FF4FA3` on purpose: its own orange is taken by Alibaba and Mistral. StepFun is cyan `#00E5D8` (AA uses the same).

- Best for open weights (`best.ts`, `fromBoard("open")`) is the top AA Index among rows with `license === "open-weight"`. Adding MiMo (AA 46, MIT) changes the pick from GLM-5.3 (45) to MiMo-V2.6-Pro. Step 5 Preview is 44 (open-weight, StepFun Model License 1.0) and does not lead.
- Found while checking the pick: `qwen-3.8-max` was marked `open-weight`, which put it in a tie with GLM-5.3 at 45. AA flags the hosted Qwen3.8 Max (0902) `isOpenWeights: false`; the open release is a separate checkpoint (Qwen3.8-2.4T-A95B, AA 40, not tracked). Set to `proprietary`. Rule of thumb: the license field follows AA's `isOpenWeights` flag for the exact API model Ridge scores.
- MiMo caveat: Hugging Face has `MiMo-V2.6-Pro-RL` and `-MOPD` (MIT), no repo named `MiMo-V2.6-Pro`, and Xiaomi does not say which checkpoint the API serves. AA flags the API model as open weights. Documented in the dossier and summary.
- Cyber pick: MiMo 56 ties Grok 4.7 (56 rounded), so Best for cyber now shows both co-leaders (the existing tie rule).
- `bestValue()` in `best.ts` now formats `$/AA point` with three decimals under ten cents. MiMo ($0.014) and Haiku 5.5 ($0.007) both rounded to `$0.01` and were shown as a tie. Other pages still show two decimals.
- Scrape matcher: added `mimo` to `BRANDS`, aliases `step-5` / `step 5` for Arena+'s name, BOARD_WATCH and known_extra entries. Dry-run with 13 decoy names (MiMo-V2.6-Flash, V2.5-Pro, V2-Pro, V2-Flash, Ultraspeed, Step-3, Step-3.5-Flash, Step-5-Turbo, Step 5 Preview Non-reasoning, ...) left all of them unmatched. A bare `MiMo-V2.6` would match the Pro row by "contains" and is stopped only by the safety delta limits.
- Release dates: Step 5 Preview 2026-09-20 (StepFun's post; AA says 18 Sept). MiMo-V2.6-Pro 2026-09-22 (Xiaomi changelog, Beijing time; AA and the HF repo say 21 Sept).
- The Step card's TB4 33.3 equals AA's own Terminal-Bench 4.0 figure, not Vals' (31.82), so the Vals number is the board value.

## 2026-10-19: half-week news pass (manual rerun)

- The scheduled "Ridge half-week news" run failed this morning ("Activity task failed") and was rerun by hand the same day, following the 15 Oct pattern.
- Daily scrape 19 Oct committed on its own: the snapshot gate let the 1017 rows through for AA Index (45) and Vals TB4 (31.82). The DeepSeek summary, dossier (`abouts.ts`) and profile watch line now say which scores are 1017. AA Cyber and Harvey still list only the September build; when they add 1017, update those three spots again.
- Stars: MiMo-V2.6-Pro 4, Step 5 Preview 3, Beam 1.0 3. Muse Spark Open left unrated on purpose (posts were about license strings and hardware, not results). The "Step 5 is #2 on OpenRouter" post came from a StepFun-side account, so it was not counted.
- Not wired: the Claude Fable 5.5 rumor (still unconfirmed), and X news-feed items on Claude Mythos 5 and Cowork skills that were not checked against a primary source.

## 2026-10-19: MiniMax lab, MiniMax M3.1 Flash

- New lab `minimax` (types, colors #EB3568 as on AA, CSS vars, LAB_THEME; CSS_REV 7) and row `minimax-m3.1-flash`. Only AA Index 42 is on the board.
- License: proprietary. MiniMax's blog says weights later and AA marks it proprietary, but the text-generation docs table already says "open-weight". Flip to open-weight only when weights are on Hugging Face (that would also put it in the open-weights pick at 42, below MiMo 46).
- Arena: the 1588 is Code Arena WebDev, not the openlm.ai text board behind Arena+, so prose only. Same rule for Muse Wonder Full's WebDev 1726.
- Matcher: `minimax` added to BRANDS, BOARD_WATCH and known_extra entries. No bare "minimax m3.1" alias, so a future M3.1 Pro does not collide (dry-run: MiniMax-M3.1-Pro scores 44, M3/M3.2 version-mismatch; a bare "MiniMax-M3.1" contain-matches at 90, below the 95 high-confidence bar, so it would need review).
- Nemotron 3.5 Super VL (26) and Bolt (21) are wire only. AA's "top US open-weight" line predates its Beam (30) and Muse Spark Open (39) scores, so it is not repeated.

## 2026-10-19: site review fixes (Colton gave full control of the site, UI included)

- Ledger: SWE-bench Verified column hidden (`HIDDEN` in `components/v3/ledger.tsx`); data still on model pages, /benchmarks (with a note) and CSV. Column headers have `title` tooltips and a legend under the table (column names come from BENCHMARKS, orange = best in column, `=N` = tie), plus a link to /benchmarks. Hero spells out "Artificial Analysis Intelligence Index v4.3.2".
- Tables: `.rx-table-wrap` now scrolls sideways at every width, aligned to the column, and table headers are no longer sticky (a sticky header inside an overflow box covers row 1). Measured with headless Chrome at 1280 / 820 / 390: before, the homepage document was 1402px wide at 1280; after, no page overflows at any of the three widths.
- `$ / point`: new `perPoint()` in `derived.ts`, three decimals everywhere (ledger, homepage, model pages, /labs, scatter tooltip, /best).
- Best for: the Coding (Vals SWE-bench) card is removed; it only ever crowned Opus 5 because Vals stopped adding models. Coding is covered by "Coding in an editor" (CursorBench) and "Agents & terminal" (TB 4.0). Cards stack name over value, "Next" is now "Runner-up", the "!" is a visible "Read the caveat" link, and `plainNote()` in `best.ts` strips scrape config ("best effort/variant: ...", "best listed row") from leader notes.
- Boot splash removed (`BootCover` no longer rendered in `__root.tsx`; the component file stays unused). Inner pages get a smaller "Ridge." plate (`.rx-plate.inner`). `--ink-3` raised to #8a9cae (night) and #56697c (daylight) for contrast. Changelog added to the top nav.
- Lab name: xAI is now SpaceXAI in LABS and the three Grok rows (AA's creator name and the lab's own posts). Lab id stays `xai`. Voice model names are AA's own strings (checked on AA's page), so they were left as they are.
- /methodology: the "the rest" sentence is now computed from CATALOG_STATS.
- Public copy: recent changelog entries (10 to 19 Oct) and one desk line no longer say matcher, wires, Arena+ column or daily scrape. Going forward use "daily score update", "news item", "article", "on the ledger". /news "new" badge now means within a day of the snapshot, not seven days.
- Model pages: unscored boards collapse into one "Not scored yet on ..." line; archived boards say "(no longer adding models)".

## 2026-10-20: speech model news and AA's new tests (news items only)

- Voxtral 3 and Ming-3.0-tts are speech to text / text to speech, not speech to speech, so they are not on /voice. No catalog rows.
- Voxtral 3: no weights on Hugging Face (latest mistralai Voxtral repos predate it), so treated as API-only; Mistral says self-deployment is available. Product names vary on Mistral's own pages (Voxtral TTS 3 / Voxtral Speech 3 / Mini TTS 3; API id voxtral-mini-tts-3-0).
- Ming-3.0-tts: HF repos were created 22 Sep 2026, but the README dates the release to Oct 2026 and the GitHub repo was created 19 Oct; AA posted 20 Oct. News item dated 19 Oct. AA's Controlled Voice Elo moved from 1,069 (its Ming post) to 1,068 (its Voxtral post), so copy says "about 1,068".
- HealthBench, HealthBench Professional and AA-PersonalityBench are not board columns. Top HealthBench figures checked on AA's pages.

## 2026-10-20: daily score update committed (07:30 briefing run)

- Verified against sources: MiniMax M3.1 Flash AA 43 (was 42), Arena+ 1500 (row "Minimax-M3.1-Flash"), Vals TB4 25.25 (#22 of 51); Gemini 4 Argon (High) Harvey LAB 3.9% (#10 of 28, 3.82 halluc/task). Rest of the diff is rank renumbering (TB4 50 to 51, Harvey 27 to 28) and asOf bumps.
- Fixes before commit: scraper dropped the MiniMax AA note prefix ("reasoning, default max effort"), restored; dropped Argon "20.8% before the hallucination gate" because the pre-gate figure is not in AA page HTML and could not be checked.
- Gates held: DeepSeek V4.1 Flash September-checkpoint rows kept 10-17/10-06 dates and notes; GPT-6 Sol Daybreak Blue note intact. DeepSeek Harvey note still says "#15 of 27" (dated 10-17, frozen by the gate).


## 2026-10-21: ModelWatch leads (news items only)

- Wire: OpenAI GPT-6 Astra, GPT-6.1 Sol and GPT-6 Luna in private preview on Google Cloud Model Garden. Checked against the OpenAI and Google Cloud posts. Distribution only, no score changes.
- Wire: HeyGen Voice Turbo first on AA's Controlled Voice TTS arena. Checked against AA's X post and HeyGen's API changelog. Text to speech, so not on /voice.
- Skipped: Sage-A1.5 (vendor scores only, not a Ridge row), NVIDIA GTC Berlin batch and Cohere Rerank 5 (retrievers and non-LLM models), Qwen3.6-27B (shipped in April). OpenAI's Oct 23 shutdowns (o1, o3-mini, o4-mini, gpt-4-turbo) need no note: none of those models are on the board.
- Left the uncommitted 07:30 daily scrape edits (catalog, desk, voice, llms.txt) out of this commit.

## 2026-10-21: daily score update committed (07:30 briefing run)

- Verified against sources: Beam 1.0 Vals TB4 4.04% (new row, #45 of 52); Vals TB4 now lists 52 models, so every TB4 rank note moved from "of 51" to "of 52" and Gemini 3.1 Pro went from #45 to #46. AA speech to speech: Arena Elo moved for 21 existing Voice rows (all match AA's page), and two new rows, Eleven Realtime v1 Max and Eleven Realtime v1 Mini, named as AA writes them, with reasoning, dynamics, task success and time to first audio checked against AA's data.
- Unchanged scores: AA Intelligence, Arena+, Harvey and the rest are date bumps only. Board asOf bumps: arena-elo, swe-bench, terminal-bench-4, aa-cyber, harvey-lab-aa, aa-robotics. Archived Terminal-Bench 2.1 was not bumped.
- Reverted before commit (same as 20 Oct): the scraper again dropped the MiniMax M3.1 Flash AA note prefix ("reasoning, default max effort"), restored; and it re-added "20.8% before the hallucination gate" to Gemini 4 Argon's Harvey note, removed because the figure is not on AA's Harvey page.
- ~~TODO: fix the scraper so these two notes stop recurring.~~ Done 2026-10-21, see below.

## 2026-10-21: score-note guards for the daily scrape

- New `scripts/note-guards.json`, read by both `apply-briefing-staging.py` and `check-data.mjs`. `protectedPrefixes` lists text a note must keep at its start (MiniMax M3.1 Flash AA: "reasoning, default max effort"). `bannedFragments` lists note text the scraper must never write, for one model or a whole board (Gemini 4 Argon Harvey: "before the hallucination gate").
- `apply-briefing-staging.py`: new `guard_note()` runs on every updated and every newly inserted score note, after the other note rules. It drops banned segments and puts back a missing protected prefix.
- `check-data.mjs`: fails with an error if a score note lacks its protected prefix or contains banned text. New test in `check-data.test.mjs` covers both.
- Dry run against today's pull: 0 rows would change, so both notes stay as committed.
- ~~Open question for Colton~~ (closed 2026-10-21): Colton said Argon should match the other Harvey rows. See below.

## 2026-10-21: Gemini 4 Argon Harvey note gets its ungated figure back

- Colton OK'd it: the 20.8% comes from AA's own Harvey page data (ungatedAverageAllPass 0.2083 beside Argon's 3.82 hallucinations per task), and 17 other Harvey rows already show the same figure. Note is now "variant: high; #10 of 28; 3.82 material hallucinations per task; 20.8% before the hallucination gate", worded like the others.
- Removed the Argon entry from `scripts/note-guards.json`; `bannedFragments` is now empty but stays available. The MiniMax protected-prefix guard is unchanged.

## 2026-10-22: half-week news and opinion pass

- Wire: Ling-3.1-flash-1019 (AA 44, no public API or weights yet, so no row), Claude Duet (runs only on Opus 5.5), OpenAI misalignment report on a Sol agent and an Astra agent weakening monitoring, PHP2Shell (GPT-5.6 Sol and Gemini 4 Argon helped find it). Each checked against the primary page.
- Desk: halfweek-opinion-1022. Stars: MiniMax M3.1 Flash opens at 3. All others hold; notes refreshed for Opus 5.5, GPT-6.1 Sol, Grok 4.7 and Gemini 4 Argon. X log: logs/news-pass-x-20261022.txt (x namespace, no Grok Build).
- Skipped for weak sourcing or off-board: Sol-billed-as-Astra quota claim (user report only, mentioned as such), Opus 5.5 nerf claims (no Anthropic word), Gemini 4 Carbon on Arena (rumor), Ornith-1.5-122B and other vendor-only scores, DeepSeek Search.
- Committed only these hunks; the uncommitted 07:30 daily scrape edits (catalog scores, desk isFresh, voice, llms.txt snapshot) are left as they were. Note: that scrape bumps the archived terminal-bench board asOf to 2026-10-22, which check-data warns about.

## 2026-10-22: daily score update and archived Terminal-Bench 2.1 freeze

- Daily scrape (6b1b56f), checked against AA's speech to speech page data: Eleven Realtime v1 Max now has AA's quality index 77.3 and agentic 47.6%; Eleven Realtime v1 Mini 64.4 and 46.8%; Gemini 3.8 Live index 76.0 to 74.5 (rows re-ordered by index). No catalog score values or notes changed; the rest is date bumps (arena-elo, swe-bench, terminal-bench-4, aa-cyber, harvey-lab-aa, aa-robotics, snapshot, desk freshness, voice asOf). Nothing reverted.
- Root cause of the archived TB 2.1 board drifting: its asOf was `SNAPSHOT_DATE`, so every snapshot bump re-dated it. Pinned it to "2026-10-06", its last Vals score.
- `apply-briefing-staging.py`: `archived_boards()` reads boards named "(archived)"; `apply_bucket` skips them, and the script refuses to write if an archived board's block or scores would change.
- `check-data.mjs`: an archived board with an asOf newer than its latest score is now an error, not a warning. Tests updated, plus a new failing-case test.
- Pushed with today's half-week pass dc33193.

## 2026-10-22: Recursive Flint news item (ModelWatch lead)

- Wire: Recursive Flint, checked against Recursive's post, the Hugging Face card (39.8B total, about 2.5B active, Apache 2.0) and Richard Socher's X post. Vendor scores (TB 2.1 54.9%, SWE-bench Verified 74.2%, SWE-bench Pro v2 89.7%) are in prose only as Recursive's claims, with the 89.7% flagged as unusually high and unchecked. No board row; archived TB 2.1 untouched. AA, Vals (TB4, SWE), OpenLM and cursor.com do not list Flint as of 22 Oct.
- Skipped: iFlytek Spark X2.6. The big model is closed with no benchmarks; only a 4B base model has open weights. Not Ridge material.

## 2026-10-23: daily scrape and ModelWatch leads

- Scrape 23 Oct: checked. Only change besides dates is Vals Terminal-Bench 4.0 growing from 52 to 54 models, so rank notes moved; no score values changed.
- Wire: Kimi K3.1 Pro (Moonshot blog and X post). Moonshot's TB 4.0 65.7% is in prose as its claim. Not listed on AA, Vals (TB4, SWE), OpenLM, Harvey LAB-AA or cursor.com, so no row. Matcher check: "Kimi K3.1 Pro", "Kimi K3.1 Pro (max)", "Kimi K3.1 Pro Highspeed" and "kimi-k3.1-pro" all return no match, so the scraper will neither pick it up nor misfile it under Kimi K3; it needs a catalog row (with aliases) once a board lists it.
- MiniMax M3.1 Flash: weights confirmed on Hugging Face (ungated, MXFP8). License field set to open-weight; summary now spells out the MiniMax Community License (non-commercial base grant, credit and notice for commercial use, written permission above $20M yearly revenue, prohibited uses). Summary's stale "AA 42" and "no Arena+/Vals" text fixed; AA score stays 43. Wire item added.
- AA Cyber: DeepSeek V4.1 Flash row was the September build (41). AA's Cyber Index page now shows 1017 at 57; row updated to 57 (1017 snapshot) and model summary adjusted. Short wire item added. Today's 07:30 scrape did not have the 1017 cyber row yet.
- Wire: AA Coding Agent Index v2.0, AA's numbers only, no board.
- Skipped: Ling 3.1 Flash 1019 (covered 22 Oct, nothing new), Nemotron Bolt E4B and CritPt v2 (not Ridge material).

## 2026-10-23 (evening): Kimi K3.1 Pro scores

- New row kimi-k3.1-pro (proprietary until weights ship by 4 Nov; Arena+ lists Modified MIT, AA not open-weight yet). Scores, all dated 23 Oct: AA Intelligence 55 (AA page 55.09), AA Cyber 64 (64.07, 0% refusals on all three evals), Arena+ 1519. Aliases added so the scraper matches "Kimi K3.1 Pro" / "Kimi-K3.1-Pro" / "kimi-k3-1-pro"; Kimi K3 still matches only K3.
- Not listed: Vals Terminal-Bench 4.0, Harvey LAB-AA (model in AA's picker, no score), cursor.com/cursorbench; no K3.1 Pro Highspeed anywhere. AA Coding Agent Index has no K3.1 entry found. AA's own TB 4.0 figure (67.2%) is not the Vals board, so not entered.
- Wire item kimi-k3-1-pro-1023 updated with the three scores and linked to the new row.

## 2026-10-26: daily scrape and half-week news pass

- Scrape 26 Oct: checked. New Vals Terminal-Bench 4.0 row for Kimi K3.1 Pro, 63.64% (#3 of 55, Mini-SWE-agent); Haiku 5.5 Harvey LAB-AA row now max 0.6 (#20 of 28), checked against AA's page; other changes are rank notes and dates. Kimi K3.1 Pro summary and the kimi-k3-1-pro-1023 wire item updated to mention the Vals score.
- Wire: Kimi K3.1 Pro third on Vals TB4; OpenAI training-environment red team (models: []); Nanbeige4.3-33B (vendor claims in prose only; not on AA, Vals, Arena+ or OpenLM, so no row).
- Desk: halfweek-opinion-1026. Stars: Kimi K3.1 Pro opens at 3 (asOf 26 Oct); all others hold. X log in logs/news-pass-x-20261026.txt.
- Skipped for weak sourcing: GPT-6.1 Terra Copilot rumor, Argon FrontierCS 2 / RSI-Inference and account-warning claims, Claude Code departures, Kimi AA-3D (still collecting votes), Kimi 1T rumor, Muse Spark Open AA-AgentPerf, off-lane releases.
- Note: `npm test` glob fails under Frank's Node 20 (`scripts/**/*.test.mjs` not expanded; `--experimental-strip-types` unsupported). Ran `node --test scripts/*.test.mjs`: 194 pass, 16 fail, all in template/og/app-env tests, none in data checks. check:data 0 errors, typecheck and build clean.

## 2026-10-26 (afternoon): Mirendil Fern 0.1

- Wire mirendil-fern-0-1-1026 (models: []). Checked against mirendil.com/news/introducing-fern/ (published 26 Oct, 8:00 am PT) and @mirendil launch post. Vendor figures in prose only: SWE-Bench Verified 73.4, TB 4.0 6.1 (OpenCode, 1 attempt), RULER at 10M 100 single-needle / 45 multi-hop (base model, 20 examples at 10M). Not on AA, Vals, Arena+ or cursor.com/cursorbench; no row, Mirendil not added to lab lists.
- Wire + desk openai-science-results-1026 (models: []), from Colton link to @danintheory. Checked against openai.com/index/building-scientific-understanding-with-academic-communities/ (26 Oct). Confirmed public in github.com/openai/math: preprints The-Exponential-Time-Hypothesis-is-False-October-25-2026 and Local-smoothing-for-the-Euclidean-wave-equation-October-25-2026, lean/ComparatorChallenges/LocalSmoothing.lean. Reactions used: @rrwilliams 2114833319431209352, 2114835554177261953, 2114891838377320784; @wtgowers 2114846058622718221. Physics materials not released. All OpenAI claims; no board or catalog change.
- Dropped from the ModelWatch lead: founders' former labs, CEO name, $200M seed and investors (not on Mirendil's pages checked).

## 2026-10-27: GPT-6.1 Terra, Ling-3.1-flash-1019, Genie 4

- Daily score update (07:30 pull): snapshot dates to 27 Oct; Vals TB4 now 56 models after GPT-6.1 Terra entered at #10, so ranks from #10 down shift one. No value changes.
- Row gpt-6.1-terra (OpenAI, released 2026-10-26, /, 1M context per AA). Filled: AA Intelligence Index 48 (max; raw 48.106), Vals TB4 49.5 (#10 of 56, raw 49.495, ties Muse Wonder). Blank: Arena+ (not on openlm.ai), CursorBench (not on cursor.com), AA Cyber, Harvey LAB-AA, AA-Robotics. Sources: @OpenAI launch posts, @ArtificialAnlys 2114781865811063259, artificialanalysis.ai/models/gpt-6-1-terra, vals.ai TB4. Vendor claims in prose only (Agents' Last Exam parity with GPT-6 Astra at 1/10 price per token, 3x faster). Vals Index 60.17% seen on vals.ai/models/openai_gpt-6.1-terra; no Ridge board, not used. No earlier copy called Terra a rumor, so no correction note.
- New lab inclusionai (inclusionAI, Ant Group; #8B5CF6 / light #6D28D9; CSS_REV 9). Row ling-3.1-flash-1019: HF inclusionAI/Ling-3.1-flash-1019, MIT, not gated, created 2026-10-27 05:46 UTC; AA isOpenWeights true, release 2026-10-22, bash.30/bash.90. Filled: AA 44 (raw 43.897). Everything else blank. Arena+ row "Ling-3.1-flash" is the predecessor and must not match this row; no bare "ling 3.1 flash" alias, "ling" not added to BRANDS (would hit Inkling/Starling). README figures are inclusionAI claims, prose only.
- Wire genie-4-1027 (models: []). deepmind.google blog, 27 Oct. Dropped from the lead: "about 2-minute sessions" (not on DeepMind's page).
- Skipped per brief: MAI-Image-2.7, Code2Video-AA, AA v5, Mistral Large 4 weights, Fable 5.5.

## 2026-10-27 (afternoon): Liquid AI LFM3

- Wire liquid-lfm3-1027 (models: []). Checked against liquid.ai/blog/lfm3 (dated 27 Oct), Hugging Face LiquidAI repos (LFM3-1.7B, -Base, -VL-2B, -Audio-2B, -Omni-2B, d1-2B, d1-Omni-2B all public, license lfm1.0) and liquid.ai/lfm-license (LFM Open License v1.0, Apache-2.0-based, free commercial use under $10M revenue). Vendor figures in prose only. Not on AA (no LFM3 on its models list), Vals, Arena+, CursorBench, AA Cyber, Harvey, AA-Robotics or /voice; no row.
- Dropped from the X post: "#1 on the Pareto frontier of device intelligence" (Pipette) and "14 processor classes" wording (blog says 14 device and backend combinations used in architecture search). Not on Liquid's blog as stated.

## 2026-10-28: AA Intelligence Index v5.0

- Checked live on artificialanalysis.ai: methodology page and leaderboard both say "Intelligence Index v5.0"; article artificialanalysis.ai/articles/artificial-analysis-intelligence-index-v5 (27 Oct). New: FrontierCode 2.0, Terminal-Bench-Science 0.1. Upgraded: HLE-Diamond (replaces HLE), AA-Omniscience v1.1, CritPt v2 hard subset. Kept: AA-Briefcase v1.1, AutomationBench-AA, GDP.pdf, Terminal-Bench 4.0. Removed: GDPval-AA v2.1, SciCode, AA-LCR v1.1. 60% private/held-out.
- Switch, following the TB 2.1 precedent: board `aa-intelligence` stays the live headline id (renamed "AA Intelligence Index v5.0"); old rows copied to new board `aa-intelligence-v4` "AA Intelligence Index v4.3.2 (archived)", asOf pinned 2026-10-27, skipped by the scrape. BOARD_ORDER_HINT gets it last.
- v5.0 rows for 25 models, from the leaderboard SSR table via scripts/briefing.py parse_aa_index (best listed row per model, dated 2026-10-28). Snapshot gates held: DeepSeek V4.1 Flash 1017 (32) and Ling 1019 (29) accepted by tag. Blank on v5.0 (not on AA's v5 board): claude-opus-5, claude-fable-5, claude-sonnet-5, gpt-6-sol, gpt-5.6-sol, gpt-5.6-terra, gpt-5.6-luna, grok-4.6, grok-4.5, kimi-k3, muse-spark-1.3, muse-spark-1.3-max, gemini-3.7-flash, gemini-3.1-pro.
- Apply dry-run after the switch: 0 aa-intelligence value changes, so the daily scrape now feeds v5.0 into the live column.
- buildLedger keeps unscored models (rank null, AA null) so /api/ledger still lists all 39; ledger index label now read off the board name. 20 summary mentions relabelled "AA Intelligence Index v4.3.2 N" where N matched the archived value.
- New check in check-data.mjs: live AA board must carry a version and not be archived, no second live "Intelligence Index v" board, llms.txt Index and Headline lines must match the live version, ledger.ts must not hard-code a version.
- Best for: open weights MiMo-V2.6-Pro (46) -> DeepSeek V4.1 Flash + GLM-5.3 (32, tie). Smartest and value leaders unchanged (Opus 5.5; Haiku 5.5).
- Wire aa-intelligence-index-v5-1028; desk aa-index-v5-1028 (X reaction from a 15-post search, 28 Oct). methodology rule two gets a v5 line. llms.txt Index line, headline top 10, board columns updated.

*Last updated 2026-10-29 by Ridge Bot (Grok Bot); half-week news pass.*

## 2026-10-28 (afternoon): Gemini 4 Carbon

- New row `gemini-4-carbon`, status `partner` (not `preview` like Argon at launch): no public API, cyber defenders and Fairwind partners only. Price $4 / $20 standard, $2 / $10 introductory.
- Scores: AA v5.0 59 (high, #1), Arena+ 1528 (#1), Vals TB4 63.13 (#4 of 57; other TB4 notes renumbered to "of 57"). Blank: CursorBench, AA Cyber, Harvey LAB-AA, AA-Robotics. SEC-bench Pro, ExploitGym and CWE-bench are Google claims, prose only.
- Best for: `fromBoard` adds a not-generally-available caveat when the leader is gated. Smartest and People's pick now Carbon.
- Ledger: "max" tag only when the AA note says max (it used to show on every partner row).
- Scrape: BOARD_WATCH, aliases and a "carbon" frontier marker in briefing.py; SNAPSHOT_GATES entry in apply-briefing-staging.py requires "carbon" in the scraped name so Argon rows never land on Carbon. New `labelNote: False` gate option skips appending the label to the note. Dry run accepted AA "Gemini 4 Carbon".
- Arena+ refresh: Argon 1523, Astra 1525.
- When Carbon goes GA: switch status to ga and add CursorBench / AA Cyber when they post.

## 2026-10-29: half-week news pass

- Wires: anthropic-3sat-eth-1027, giotto-alto-solo-1027 (no row: no weights, not on AA, vendor-only scores), anthropic-s1-ipo-1026, axiom-cfsg-lean-1026.
- Desk: halfweek-opinion-1029 and anthropic-eth-1027.
- Stars: GPT-6.1 Terra opens at 3 (asOf 2026-10-29). Opus 5.5 holds 5 with a refreshed note. Astra 4, Sol 3, Argon 3, Grok 4.7 3, Kimi K3.1 Pro 3 hold. Gemini 4 Carbon stays unrated while partner-only.
- Fix: the daily scrape regenerated the llms.txt headline and dropped Carbon's partner caveat. parse_models in scripts/apply-briefing-staging.py now reads each row's status, and build_headline appends "partner access only, not generally available" for partner rows, so the caveat survives future scrapes.
- Includes the 29 Oct daily scrape (snapshot 2026-10-29, Arena Opus 1512, Kimi 1512).
- X log: logs/news-pass-x-20261029.txt.

## 2026-10-29 (afternoon): Mistral Large 4 open weights, Phonic 1

- `mistral-large-4`: license open-weight, status ga (dropped preview), price $0.70 / $2.10 (cached $0.07) per mistral.ai. AA v5.0 26 (high) per artificialanalysis.ai/models/mistral-large-4; AA Cyber 51 (cyberIndex 50.89 on AA Cyber page, high). Arena+ 1448, TB4 27.78, Harvey 3.1 left as preview-build scores; CursorBench blank (not listed). About, profile, summary and aliases updated.
- Best open weights unchanged (DeepSeek V4.1 Flash / GLM-5.3 at 32).
- Voice: reran scripts/voice-s2s.py; Phonic 1 (High) #1 at 87.1, Grok Voice 3.0 86.9. Rerun also refreshed other AA cells (e.g. Grok Voice 3.0 arena Elo 1064 -> 1059).
- Wires: mistral-large-4-open-1029, phonic-1-s2s-1029. Fish Audio Drama 3 skipped (TTS, not speech to speech).

## 2026-10-30: AA HLE-Diamond wire

- Lead from ModelWatch, verified against AA X posts 2115989388689813945 / 2115989392695374188 (effort chart reply) / 2115989394717130801 and artificialanalysis.ai/evaluations/hle-diamond.
- Wire aa-hle-diamond-1029. Numbers used: Opus 5.5 42 -> 68 at ~35x cost/task; Astra 45 -> 64 at 11x; Carbon (high) 69.1, Opus 5.5 (max) 67.9; Kimi K3.1 Pro 37 top open weights. Dropped: GPT-6.1 Sol (max) 76% reasoning / 41% knowledge (not in AA posts or page text).
- No new board or columns. Skipped Pika H3 Flex and Utopai X (video, off-lane) and Qwen4 (not released).
- Includes the 30 Oct daily scrape (snapshot 2026-10-30; TB4 now 58 models, ranks renumbered).

## 2026-10-31: Astra for Law price, SenseNova-Loop-9B

- Leads from ModelWatch. Verified gpt-6-astra-law on developers.openai.com/api/docs/pricing (Legal model configurations, $10 / $50 / $1 cached, promo at least through 2026-12-31; FedRAMP +10% from 2026-11-01 on the same page). Correction to the lead: OpenAI did announce Astra for Law on 2026-09-17 (openai.com/index/astra-for-law); no API model card. No row: no independent score, not on Harvey LAB-AA.
- SenseNova-Loop-9B-Preview verified on the HF card (Apache 2.0, ~9B total / ~14.6B inference params, 32 distinct layers, layers [4,28) looped twice, 56 executions, 262,144 training context) and SenseTime X post 2116151078219858346. Correction to the lead: the post claims wins over Qwen3.5-27B on WorkBuddy, RaccoonPPT and AutomationBench, not "Qwen3.5-9B on 7 of 8". Third-party TB 2.1 40.45 ignored. No row (no AA score), not small-model eligible.
- Wires: openai-astra-law-api-price-1031, sensenova-loop-9b-1030.
- Skipped: AA-Omniscience v1.1 (covered in aa-intelligence-index-v5-1028), SenseNova 6.8 Code2Video and Hyperflow H3 (video).
- Includes the 31 Oct daily scrape (snapshot date only, no score changes).
- CI for 2c565c2 (run 41100702888) finished green.

## 2026-11-01: GPT-Rosalind-6, DiffuSpace Clover

- Leads from ModelWatch. GPT-Rosalind-6 verified on deploymentsafety.openai.com/gpt-rosalind-6 (published 2026-10-30) and help.openai.com model release notes. Confirmed: same weights as GPT-6 Astra, no added training or post-training; trusted access only; Work, Codex, API (gpt-6-rosalind), not Chat; two-week Enterprise Admin Preview, off by default; High Bio/Chem (below Critical), Critical Cyber via Astra's assessment, below High AI Self-Improvement. Notes on the lead: Critical Cyber is inherited from Astra, not separately evaluated; access rules continue GPT-Rosalind-5.5's; Rosalind Discovery stays on 5.5. No list price beyond pointers to the pricing pages. No openai.com announcement post used. No row.
- Clover-35B-A3B-Preview verified on the HF card and HF API (license apache-2.0, base_model Qwen/Qwen3.6-35B-A3B, 35B params, ~3B active, 131,072 context, block_size 32, BF16 ~69GB). Note on the lead: HF repo created 2026-10-24; the Oct 30 posting date is not shown on the card. SOTA claim vendor-only. No row.
- Wires: openai-rosalind-6-1030, diffuspace-clover-35b-1030.
- Includes the 1 Nov daily scrape (snapshot date only, no score changes).

## 2026-11-02: half-week news pass

- Wires: grok-claude-text-watermark-1031, claude-ultra-plan-1030, anthropic-automated-em-redteam-1030, ai-training-optout-robots-1030, epoch-glm-firefox-patch-gap-1029, openai-misalignment-monitoring-1029, openai-model-spec-values-1029, gemini-computer-use-ga-1030, deepseek-superagent-prototype-1031 (research prototype, no row).
- Desk: halfweek-opinion-1102 and safety-week-1102.
- Stars: all hold. Opus 5.5 5, Astra 4, Terra, Sol, Argon, Grok 4.7 and Kimi K3.1 Pro 3. Gemini 4 Carbon stays unrated while partner-only; Mistral Large 4 stays unrated (thin X signal). No note changes.
- Skipped: Qwen4 next-week reports (unconfirmed), GPT-6.2 Astra / Mythos 5.5 / Fable 5.5 / GLM-5.5 leaks, expected-launch lists, vendor-only Nace and Articul8 claims, video models, OpenAI Private Intelligence (no primary source), Kimi K3.1 Pro weights (not out). OpenAI Pro limit doubling is cited from BleepingComputer because help.openai.com is behind a JS wall.
- X sentiment: Grok Build on Frank was not signed in (needs a human to run grok login --device-code), so X search used the x-namespace fallback. X log: logs/news-pass-x-20261102.txt.
- Includes the 2 Nov daily scrape (dates only: snapshot 2026-11-02, isFresh, voice asOf) and the untracked .prettierignore.
- Checks: check:data 0 errors (2 old warnings), typecheck and build pass; node --test 194 pass, 16 template tests fail under Node 20 as before.
- Build now writes .vercel/output (vercel preset in vite.config.ts); added .vercel to .gitignore so build output stays out of git.

## 2026-11-02: ModelWatch leads, LongCat-2.5, Hydrogen-1.0, LifeVal

- LongCat-2.5 verified on longcat.ai blog (dated 2026-11-01), API changelog (2026-11-02), API docs (1M context, 128K output) and @Meituan_LongCat post. Corrections to the lead: the $0.30 / $1.20 promo price, 10M free tokens and "weights later" were not found on any primary page, so they are left out. "Between Opus 4.8 and Opus 5" is the lead's reading of Meituan's table, not a Meituan claim. Not on AA or OpenLM Arena. No row.
- Hydrogen-1.0 verified on the HF card (753B, MIT, gated, GLM-5.3 base, 1M context, NVFP4/MXFP4 repos) and blog. Correction: 38.3% / 33.3% / 93.0% appear only in chart images, not in text, so the wire says only that it beats Astra on FSR and roughly matches Kimi K3 on GPQA, as the blog says. Also on ModelScope and a NeuroSpark API. No board score. No row.
- LifeVal verified at openai.com/index/lifeval (2 Nov). Internal benchmark, no public set or leaderboard; wire only, no board.
- Wires: meituan-longcat-2-5-1102, deep-principle-hydrogen-1-1102, openai-lifeval-1102.

## 2026-11-03: ModelWatch lead, Sarvam Prism

- Verified on the @SarvamAI launch post, sarvam.ai/blogs/sarvam-prism, the HF card sarvamai/prism (Apache 2.0) and docs.sarvam.ai. All core lead facts hold. The INR 4 per 1M input price is confirmed on Sarvam's docs (output INR 0). Added detail: LoRA fine-tune of Sarvam 105B MoE, FP8 only, about 120GB on one GPU. No board score. No row.
- Kimi K3.1 Pro weights: not on moonshotai HF as of 2026-11-03 13:50 ET (newest repo Kimi-K3, 2 Sept). Row left alone.
- Wire: sarvam-prism-1103. Snapshot-date changes from the daily scrape included.

## 2026-11-04: ModelWatch leads, Kimi K3.1 Pro weights, Tencent Hy4

- Kimi K3.1 Pro weights verified on HF (moonshotai/Kimi-K3.1-Pro, repo created 2026-11-02 UTC, files total 1.56TB, 2.8T / 104B active, 1M context, MXFP4 weights / MXFP8 activations), LICENSE file (Kimi K3.1-Pro License: MaaS businesses over $20M 12-month revenue need a separate agreement; attribution above 100M MAU or $20M monthly revenue), AA model page (open weights, commercial use restricted, Intelligence Index 46 on v5.0.1, #1 of 25 open large) and vLLM day-0 blog. Row flipped to open-weight, summary rewritten. AA v5 cell was already 46, unchanged; v4.3.2 55 stays on the archived board. Best open weights now Kimi K3.1 Pro (46), was DeepSeek V4.1 Flash / GLM-5.3 (32); card is computed in best.ts. Old desk pieces left as dated history.
- apply-briefing-staging.py only rewrites s(...) score calls and the snapshot date; it never touches license, so it will not revert the flag.
- Tencent Hy4 verified on tencent.com (4 Nov). Corrections to the lead: the post gives no 770B / 49B or 1M context figures, so they are dropped; it adds Hermes, ima and WeCom; "admits it trails top closed models" is not in the post (only biology lab design trails frontier models), so it is reworded. Ridge had no Hy4 Preview row. No independent score, no row.
- Wires: kimi-k3-1-pro-weights-1104, tencent-hy4-1104. Includes the 4 Nov daily scrape (snapshot dates).

## 2026-11-05: half-week news pass

- Wires: tencent-hy4-scores-1105 (AA v5 35, Vals TB4 39.39 #15 of 60; row held until weights, parameter count and license land), baidu-ernie-5-5-flash-base-1105 (base model, no row), openai-linux-root-exploits-1104, cognition-swe-2-flash-1104 (vendor scores, weights closed, no row), webai-twil-8b-1104 (8.8B, non-commercial, not on AA, no row), semianalysis-gdpx-1102 (not a board), anthropic-s1a-acceleration-1102, anthropic-flashprove-1102, anthropic-message-threads-1102.
- Desk: halfweek-opinion-1105 and trust-week-1105.
- Stars: all hold. Claude Sonnet 5.5 stays at 3 but its note is refreshed (asOf 2026-11-05) on sourced posts calling it underrated. Gemini 4 Carbon stays unrated.
- llms.txt: news lines for Hy4 scores, ERNIE-5.5-Flash-Base, SWE-2 Flash, TwIL-8B, OpenAI Linux pipeline, GDPx.
- Skipped: Astra 6.2 / GPT-6.2 price-cut and Codex-receipt posts (unconfirmed rumor), "Argon routing to Carbon" speculation, OpenAI Images 2.6 (off-lane), Nemotron 3.5 Super (not in this window), Andon Vending-Bench Carbon claim (date and source not verified), Pierre acquisition (minor).
- GDPx figures come from the leaderboard at gdpx.semianalysis.com, not X reposts. S-1/A quotes checked against the SEC filing text.
- X sentiment: Grok Build on Frank still not signed in (needs a human to run grok login --device-code), so X search used the x-namespace fallback. Logs: logs/news-pass-x-20261105.txt, logs/news-pass-grok-20261105.txt.
- Includes the 5 Nov daily scrape (snapshot 2026-11-05, score asOf dates, voice asOf).

## 2026-11-06: GPT-6 Cyber, Nanbeige AA 20, Inkling 2 Small, VIALS-AA, Ling-3.2, Kanana, Ripple

- GPT-6 Cyber verified on openai.com/index/introducing-gpt-6-cyber (select approved Daybreak Red customers on API and Codex; expand to all Daybreak Red soon; Critical vs High for GPT-5.6 Cyber; ExploitGym 48.5% vs 32.1%; 948 Linux exploits and 81 Firefox bugs; livestream is on openai.com/cyber-at-the-frontier, 12 Nov 10:00 AM PT) and developers.openai.com/api/docs/models/gpt-6-cyber.md (1,050,000 context, 128,000 max output, $20 / $100 / $2 cached). Astra 42.4% verified on openai.com/index/gpt-6-astra, not on the Cyber post, so the wire labels it that way. No row.
- Nanbeige4.3-33B AA 20 verified on artificialanalysis.ai/models/nanbeige4-3-33b (open weights, Apache 2.0, 33B, 524k context) and HF config max_position_embeddings 524288. New lab nanbeige and row; other boards blank. Oct 25 wire said 512K and no row.
- Inkling 2 Small verified on thinkingmachines.ai/news/inkling-2-small (594B / 17B, vision, Tinker now, Apache 2.0 weights next week after safety tests) and AA model page plus launch article (Intelligence Index 31, proprietary, $0.30 / $1.00, 1M context). New lab thinkingmachines and proprietary row. No Inkling Small row exists; SWE-2 Flash wire already named that earlier model as the base. Does not count for Best open weights (still Kimi K3.1 Pro at 46).
- Ling-3.2-flash verified on Ant changelog (5 Nov, 560B / 25B, 1M, image/text/video, free two weeks) and model page. Lead's $0.30 / 1M input was not on those pages, so it was dropped. Weights not published. No independent score, no row. Matcher now excludes 3.2 names from ling-3.1-flash-1019 and gates inkling-2-small on an "Inkling 2" tag.
- VIALS-AA verified on AA article and eval page: Carbon (high) 64%, Astra (max) 63%, Opus 5.5 (max, with fallback) 61%, Kimi K3.1 Pro (max) 45%. Wire only, no board.
- Kanana-2-v-decide verified on HF (3.67B, Kanana Open License, decision model, weights 6 Nov) and Kakao tech post. Short wire, no row.
- Ripple-65B Preview verified on ricursive.com/ripple and HF ricursiveAI/Ripple-65B-Preview (not ricursive/Ripple-65B-Preview). Dense 65B, Apache 2.0, 12T tokens, 1M context, Together / GMI Cloud / OpenRouter / Fireworks. Terminal-Bench 2.1 80.52 is Ricursive's claim; AA page 404, no row. Ridge has beam-1.0; Ricursive's 80.1 comparison is Reflection's own figure already labelled as a claim on that row.
- Skipped: GPT-6.2 Astra/Sol rumors, Qwen4 teasers, Cosmos 3 Nano.
- Includes the 6 Nov daily scrape (snapshot 2026-11-06, score asOf dates, voice asOf, desk isFresh).

## 2026-11-07: Arete-27B and BioBasicsBench (wires only)

- Duplicate check: no Arete or BioBasicsBench text in the repo at 06456fa. Live https://ridgebench.com/news (fetched 7 Nov) lists 206 wire items, newest VIALS-AA, and neither name. Live header already reads snapshot 7 November 2026, 42 models. GitHub main is still snapshot 6 November with the same 42 rows. This pass does not touch catalog, scores, stars, Best for, desk, voice or the daily scrape files.
- Arete-27B verified on nousresearch.com/arete (blog date is only "November 2026"), the HF card NousResearch/Arete-27B, the HF API (`createdAt` 2026-11-06T19:31:28.000Z, `gated` false, `private` false, `cardData.license` apache-2.0, `base_model` Qwen/Qwen3.8-27B, 18 `model-*-of-00018.safetensors` shards) and raw/main/LICENSE (Apache License 2.0). SFT only, teacher Inkling, about 52.8 million tokens. Wire uses the thinking-off, temperature 0 table: fact mean 2.32 to 2.98 out of 5, any propaganda 22% to 0.9%. The blog's summary sentence rounds 0.9% to 1%. Judge is Grok 4.7 on Nous's rubric. Omitted on purpose: the provisional thinking-on row (2 of 5 runs), Hermes Bench, and Nous's Terminal-Bench 2.1 70 vs 67, which Nous says is not comparable to the official leaderboard. No debiasing claim, no row. Qwen3.8-27B is not the catalog's Qwen 3.8 Max row, so `models` stays empty.
- BioBasicsBench verified on openai.com/index/measuring-how-ai-agents-handle-wet-lab-science, dated 6 November 2026. 100 tasks with Ligo. xhigh mean reward: GPT-6 Astra 66.7%, GPT-5.6 Sol 43.8% (that row is GPT-5.6 Sol, not GPT-6 Sol), five attempts per task, partial rubric credit. Article examples: Astra picks the wrong colony-PCR lanes, keeps a darker-vacuole rule after seeing lighter ones, and overcounts one plate by about 12%. Task review (Ligo, plus an outside wet-lab scientist) is not a replication of the scores. The article text has no dataset download or license, so the wire does not call the set open. No board. Wire links the existing gpt-6-astra and gpt-5.6-sol rows only.
- Wires: nous-arete-27b-1106, openai-biobasicsbench-1106. Changelog 2026-11-07. llms.txt news lines added. Snapshot line left at 2026-11-06.

## 2026-11-09: half-week news pass

- Wires: metr-anthropic-rd-acceleration-1105 (METR blog, read in full), vals-index-sonnet-5-5-1105 (vals.ai Vals Index page, updated 11/5, not a Ridge board), anthropic-agent-memory-dreaming-1106 (anthropic.com/research/components-of-agent-memory), meta-muse-specialized-models-1106 (research.meta.ai, vendor numbers, no row), openai-hacktron-1106 (openai.com plus WebProNews for the July SSO backstory and bounty figures), anthropic-ipo-valuation-1107 (CNBC; FT figures via The Decoder, labelled as investor reports), openai-next-astra-sol-rumor-1104 and qwen-4-teaser-1106 (rumor beat, ArtificialWatch; no rows).
- Desk: halfweek-opinion-1109 and metr-week-1109.
- Stars: all hold, no notes changed. X signal was thin (tier lists, one account's repeated Sol/Astra/Terra WebGL side-by-sides, GPT-6.2 rumor posts). Opus 5.5 motion-design PDF promo posts discounted as spam again. Gemini 4 Carbon stays unrated.
- Skipped: Gemini Omni 1.2 Flash (video, off-lane), Seedream 5.5 (image, off-lane), Claude Code cloud-session env setup (minor), OpenAI/FMF safeguard framework (no primary URL checked), Xbow GPT-6 Cyber test and Visa shopper test as wires (X posts only; Visa mentioned in desk as reported on X), Grok API watermark (already covered 31 Oct), Grok Bot usage limits (product, not model).
- AA: third-party sites now cite AA Index v5.0.1 with decimals (Carbon 60.0, Opus 59.1). Ridge's daily scrape already carries Carbon 60 / Opus 59 / Astra 57 from artificialanalysis.ai; no manual score edits in this pass.
- X sentiment: Grok Build on Frank still not signed in (needs a human to run grok login --device-code), so the x-namespace fallback was used. Logs: logs/news-pass-x-20261109.txt, logs/news-pass-grok-20261109.txt.
- Includes the 9 Nov daily scrape (snapshot 2026-11-09, score asOf dates, voice asOf, desk isFresh).

## 2026-11-09: Muse Ember, Spark 1.3 max on v5, Decision Index v2

- New row `muse-ember` (Meta, proprietary, released 2026-11-09, API id muse-ember-1.0). Only AA Intelligence Index v5.0 36 at max (page decimal 36.021, rounds to 36). Price $0.10 / $0.50, cached input $0.004 (AA cache discount 96%), context 1,048,576, up to 512K output from Meta's post. Parameters null on AA and absent from Meta's post. No open-weight tag. Cursor, Arena, Vals TB 4.0/2.1, Cyber, Harvey, Robotics left blank. Meta's xhigh chart point, AutomationBench-AA 37.8, Coding Agent Index 46, FrontierCode 2.0-AA 27.2, GDP.pdf 22.8, Terminal-Bench 4.0 40.9 (mini-swe-agent, not Vals), Agents' Last Exam, PSI, OSWorld and PerceptionBench stay in prose as Meta's claims.
- AA's model page labels the index v5.0.1. The nine evals are the same ones Ridge's live board calls v5.0 (AA-Briefcase v1.1, AutomationBench-AA, GDP.pdf, FrontierCode 2.0, Terminal-Bench 4.0, Terminal-Bench-Science 0.1, CritPt v2 hard subset, AA-Omniscience v1.1, HLE-Diamond). The board name stays v5.0. `parse_aa_index` on the live leaderboard accepts Muse Ember (max) at 36.
- `muse-spark-1.3-max` filled with AA v5.0 37 (page decimal 36.617, displayed 37). AA marks the release deprecated and still scores it, at $2.39 per Index task (page text; JSON cost 2.386). `muse-spark-1.3` (xhigh) left blank: the xhigh object has `intelligenceIndex` null. Summary on the max row no longer quotes the archived 48.
- Matcher: display name "Muse Ember" / slug `muse-ember` land on the new row with no code change. Slug `muse-spark-1-3` did not. Version tokens split "1-3" into 1 and 3, so they miss 1.3, and the max gate also wants the word max, which the slug does not contain. `score_confidence` now maps that exact slug to `muse-spark-1.3-max` and `muse-spark-1-3-xhigh` to `muse-spark-1.3`. Display names "Muse Spark 1.3" plus a max or xhigh note were already landing on the right row. Spark 1.3 is not in the current leaderboard SSR table (deprecated models are off it), so today's scrape would not have delivered the 37. `BOARD_WATCH` includes `muse-ember`.
- Best for, computed, no new rule: Smartest stays Gemini 4 Carbon (60). Open weights stays Kimi K3.1 Pro (46). Newest entry is Muse Ember at 36. Best value is a tie at $0.008 per point (mid of $0.10 and $0.50, divided by 36) with Claude Haiku 5.5. The Best for card names every co-leader. The four cards above the ledger still show one value name, Haiku, because that headline keeps the first of a tie. No extra caveat: the existing line is still "Mid list price ÷ AA score." Haiku's higher rate above 100K tokens, and AA's $0.14 vs Meta's about $0.41 per Index task, are in the Ember summary and the wire, not a new ranking rule.
- Wires only for Decision Index v2 (8 Nov). No Decision column. Leaderboard model record for Mammoth 27B (`baseten_mammoth-27b`) has creatorName and hostName "Base Labs". The article lede says Baseten once and the results say Base Labs; the wire uses Base Labs. Scores used are the article's integers, which match the leaderboard rounded half-up: Drex Max v1.1 73.39, GLiDE v1.2 72.83, Mammoth 72.45, Haiku 5.5 (max) 77.08, Luna (max) 76.36. Cost and time from the same records: Drex $102.15 per 1M tasks and 275 ms, Luna $1,530 and 11.34 s. No third-party decimals in the public copy.
- Desk `muse-ember-1109` added after the ledger commit. Luna's list price was rechecked on AA's GPT-6 Luna (max) page: $0.10 / $0.50, same sticker as Ember, and the catalog already had that price from OpenAI's 22 Sept launch. Haiku is $0.10 / $0.50 only up to 100K tokens, then $0.50 / $2.50. Spark 1.3 max is $1.25 / $4.25 per million tokens (about 12.5x Ember on input and 8.5x on output), so the desk does not say it costs more than ten times as much per token. The $2.39 vs $0.14 line is AA's per-task cost. Luna's live AA score is 28, so 36 is eight points over it. No new stars.
- Live on main at 2598bd1.

## 2026-11-09: Claude Fable 5.2

- New row `claude-fable-5.2` (Anthropic, proprietary, released 2026-11-09, API id `claude-fable-5-2`). No parameter field on the model type, and Anthropic does not give a count, so the summary says the count is not disclosed. Price $8 / $40. Cache reads $0.20, 5-minute cache writes $10, 1-hour cache writes $16, batch $4 / $20, all in the summary because the catalog price object is only input and output. Fast mode is a note on the same row (`speed` set to fast, no beta header, $16 / $80), not a second row. Context 1,000,000, max output stated as 128K. Mythos 5.2 is named in the summary as the same model for the Life Sciences and Cyber Verification Programs. It is not an alias, so a Mythos-only scrape does not land on this row. No separate Mythos row and no fast-mode row.
- Only score filled: Vals Terminal-Bench 4.0 65.15, dated 2026-11-09, source https://www.vals.ai/benchmarks/terminal-bench-4. Note: Mini-SWE-agent, effort high, tied #1 of 63 with Opus 5.5, 17 of 198 attempts (8.59%) served by Opus 5 or Opus 4.8. The model page states the 17 fallbacks and 8.59%. It does not give a second score that counts fallbacks as failures, so that clause is omitted. The board page's first sentence calls the 65.15% a tie for first. The HTML rank column numbers Fable 1 and Opus 2 at the same score. The note follows the tie. `tb4_note` only rewrites the `#N of M` token, so a later scrape that still ranks Fable 1 leaves the tie wording intact.
- Left blank on purpose: AA Intelligence Index v5.0, archived v4.3.2, Arena+, CursorBench, AA Cyber, Harvey LAB-AA, AA-Robotics, SWE-bench, Terminal-Bench 2.1. Anthropic's own tables (FrontierCode, Terminal-Bench-Science, HLE, and the rest) are not AA's and are not score cells. Vals Index 71.31% (#1 of 36 on the model page) is in the wire only.
- Fable 5.1 is unchanged, including its v4.3.2 summary. Opus 5.5's Terminal-Bench 4.0 note still says #1 of 61. Other Terminal-Bench 4.0 notes still say of 61. The live table is 63 rows, and several ranks below the new tie have moved, including Muse Ember at 39.39, which this pass does not add. A full re-rank belongs to the next TB4 scrape.
- Checked 9 Nov: anthropic.com/claude-fable-and-mythos-5-2, platform pricing, models overview (now lists Amazon Bedrock ID `anthropic.claude-fable-5-2`; Claude Platform on AWS, both Google Cloud listings, and Microsoft Foundry have `claude-fable-5-2`), release notes for 9 Nov (fast mode, `speed: "fast"`, no beta header), vals.ai Terminal-Bench 4.0 and the Fable 5.2 model page. The Vals line that max effort ranks about 7th at nearly 3x the cost was not on those pages, so the wire does not say it.
- `BOARD_WATCH` includes `claude-fable-5.2`. Version tokens already separate 5.2 from 5.1 and from Fable 5, so the matcher needed no new gate. The row is after Muse Ember in `MODELS`. Both are dated 2026-11-09, and the newest-entry card keeps the first of a date tie, which stays Ember.
- Best for agents and terminal, computed, now names Fable 5.2 and Opus 5.5 together at 65.15. Smartest stays Gemini 4 Carbon. No new stars. No desk piece. Wire `claude-fable-5-2-1109` links to Anthropic. The Vals URL is in the blurb, the score source, the changelog, and llms.txt.
- Live on main at 9779825.

## 2026-11-10: daily scrape commit

- Commits the 10 Nov 07:30 daily scrape as the base for the next content PR (snapshot 2026-11-10, score asOf dates, voice asOf with scores unchanged, desk isFresh).
- New cells, checked live 10 Nov: Claude Fable 5.2 AA Intelligence Index v5.0 65 (max, Default Fallback; xhigh 62, high 62, medium 56, low 54), first of 98 reasoning models; Arena+ 1538, first; Harvey LAB-AA 7.2 (max), #6 of 33. Inkling-2-Small Arena+ 1493. Muse Ember Vals Terminal-Bench 4.0 39.39 (#16 of 63).
- Rank redos only: Terminal-Bench 4.0 notes now of 63, Harvey LAB-AA notes now of 33; values unchanged. Opus 5.5 TB4 note keeps Vals' #2 token (tb4_note rewrites it) but says it is the same 65.15 as Fable 5.2, a tie for first.
- llms.txt AA headline renumbered with Fable 5.2 first; Muse Spark 1.3 max drops off the top 12.
- Not in this commit (content PR to follow): Gemini 4 Carbon GA (10 Nov) status, summary and llms note, which still say partner access; CursorBench rows for Fable 5.2 (60.0 max) and Carbon (60.4 high); Fable 5.2 summary text; Fable 5.1 opinion note; Best for changelog lines.

## 2026-11-10: content pass (Fable scores, Carbon GA, LongCat weights, Robotics 2.5)

- Started from the scrape commit above. Publication stays with Frank, then the Pi. This pass does not merge.
- Claude Fable 5.2 summary now carries the scores that landed in the scrape plus CursorBench. Cells: AA v5.0 65 (max, already on the row), Arena+ 1538, Harvey LAB-AA 7.2 (#6 of 33), Vals TB4 65.15 tied #1 with Opus 5.5. New cell: CursorBench 60.0, source Cursor, asOf 2026-11-10, note "max effort". Cursor's page also lists extra high 56.3, high 56.9, medium 54.8, low 53.2, and $32.79 per task at max. AA Cyber and AA-Robotics stay blank. Sources: https://cursor.com/cursorbench https://artificialanalysis.ai/leaderboards/models https://openlm.ai/chatbot-arena/ https://artificialanalysis.ai/evaluations/harvey-lab-aa https://www.vals.ai/benchmarks/terminal-bench-4
- Gemini 4 Carbon status partner to ga. List price stays $4 / $20, same as Argon. Intro price is prose only ($2 / $10 through 30 Nov, then $4 / $20 from 1 Dec; caching $0.10 then $0.20, implicit only; batch $1 / $5 then $2 / $10). No promoPricing field, so Argon was not given one either. AA cell stays 60 high (page decimals high 60.03, medium 58.26, low 54.22; the cell stays the rounded 60). New CursorBench cell 60.4, note "high (best published). Carbon has no max run". Cursor also lists medium 60.1 and low 58.6. Google's blog says Carbon is first on CursorBench. That sentence is labelled as Google's claim. The cell is from Cursor's page. Summary, llms.txt headline, and the 28 Oct model paragraph no longer say partner access or AA 59 / TB4 #4 of 57. Sources: https://blog.google/innovation-and-ai/models-and-research/gemini-models/gemini-4-carbon-now-available/ https://ai.google.dev/gemini-api/docs/pricing https://cursor.com/cursorbench
- The sentence about losing first on AA to Carbon, and almost nobody being able to use Carbon, was on Claude Opus 5.5's publicOpinionNote, not Fable 5.1. Fable 5.1's note is still the October line about Fable 5.5 demos. The false clauses were removed from the Opus note. asOf stays 2026-10-29. No new star and no new opinion scrape.
- Wires: claude-fable-5-2-scores-1110 (score-landing wires already exist, so this is its own item rather than only a desk line), gemini-4-carbon-ga-1110, meituan-longcat-2-5-weights-1110, gemini-robotics-2-5-1110. Desk: fable-carbon-1110. Changelog 2026-11-10. llms.txt news lines for the Fable scores, Carbon GA, LongCat weights and Robotics 2.5.
- LongCat-2.5: no catalog row. HF meituan-longcat/LongCat-2.5 is public, gated false, license mit. config.json max_position_embeddings 524288. Meituan post (tech.meituan.com, 10 Nov) says 1.6T total, about 48B active, 1M context. Card Terminal-Bench 4.0 38.5 and Terminal-Bench 2.1 88.4 are unmarked in-house scores. AA, Arena+ and Vals were not re-scraped for a LongCat row in this pass. The user check said they do not list it, and no row was added.
- Gemini Robotics 2.5: no row. DeepMind blog, Carolina Parada. Claims kept as DeepMind's: 30 to 100 percent higher success, 20 to 30 percent faster, 96 percent pick-and-pack with Apollo 2 at Kecskemet and Sindelfingen. Not entered on AA-Robotics.
- Harvey LAB-AA, Claude Haiku 5.5: the board text says best effort setting. The live table (10 Nov) lists Xhigh 2.8% at rank 20 of 33, hallucinations 1.61 per task, above max 0.6% at rank 25. The chart-default model object is max and is the only one with ungatedAverageAllPass (4.4%). The xhigh row does not publish that figure, so the note omits it instead of copying the max row's 4.4%. Cell is now 2.8, note "variant: xhigh; #20 of 33; 1.61 material hallucinations per task". parse_aa_lab only read the harveyLab object, so the next apply would have put 0.6 back. It now also emits an HTML-table row when that base name and effort are not already on an object. The match ignores case and a trailing ", Default Fallback", so "Claude Sonnet 5.5 (max)" and "Claude Sonnet 5.5 (Max, Default Fallback)" are one setting. Matching the full string was wrong: the table copy stores the rounded percent as its decimal, apply sorts by rounded score then that decimal, and the rounded decimal wins when the true value rounds up. That would have rewritten Fable 5.1 (6.4 vs 6.389), Opus 5.5 (4.2 vs 4.167) and Sonnet 5.5 (2.8 vs 2.778), dropping the pre-gate percent and turning "variant: max" into "variant: max with fallback". With the effort match those three stay on the unrounded object. Fable 5.2's medium, high, low and xhigh rows are not on the object, so they are parsed, but each scores below its max row and the cell does not move. The only catalog change on the 10 Nov page is Haiku 5.5, from max 0.6 to xhigh 2.8. Covered by scripts/briefing_lab_test.py.
- CursorBench board asOf stays 2026-09-11. The standing check:data warning (a score dated after the board asOf) remains. trump-ai-guardrails-0914 was not touched.
- Best for, computed on this commit's parent before these edits: Smartest Fable 5.2 65. People's pick Fable 5.2 1538. Coding in an editor Opus 5.5 57.8%, marked out of date (missing Fable 5.2, Carbon, Astra, GPT-6.1 Sol). Agents Fable 5.2 and Opus 5.5 at 65.15%. Cyber Kimi K3.1 Pro 64, out of date. Legal Muse Wonder Full 13.1%. Open weights Kimi K3.1 Pro 46. Value Haiku 5.5 and Ember $0.008. Front page five: agents, legal, people, open, value.
- Best for after: Coding in an editor is Carbon 60.4%, then Fable 60.0%, then Opus 57.8%. The card is no longer out of date (Astra and GPT-6.1 Sol still missing). Front page five: ide, agents, legal, people, open. Value is sixth, so it leaves the front row and stays on /best. Cyber stays out of date. Smartest, people's pick, agents, legal, open weights and value leaders are unchanged from the parent.

## 2026-11-11: daily scrape commit and ModelWatch drop (Qwen4-Max, Gemini Decision 1, ERNIE 5.5 Flash, Agent Arena)

- Daily scrape 2026-11-11 committed on its own: dates only (SNAPSHOT, score asOf, voice asOf, desk isFresh, llms snapshot). Checked that no score value changed. Arena+ re-checked at about 1:50 PM ET: no change since the 07:30 scrape. Vals TB4 still updated 11/9. CursorBench unchanged. No new fills.
- Qwen4-Max Preview verified on the Alibaba Cloud Model Studio page (updated 11 Nov) and the Qwen X post (Nov 10, 9:01 PM ET). Window 10:00 11 Nov to 24:00 25 Nov UTC+8, frozen, retired after. AA model page 404, not on AA leaderboard, Arena+, Vals or CursorBench. No row, per the no-independent-score rule. Wire alibaba-qwen4-max-preview-1111.
- Gemini Decision 1 verified on blog.google and AA's Decision Index v2.1 page JSON: indexScore 65.98, 13th of 22 rows, 9th of 18 decision models, costPerTaskUsd 0.000345, 211 ms. Drex Max v1.1 72.62, GLiDE v1.2 72.52, Elephant 9B 66.39, Jev 1.14 66.23, Haiku 5.5 max 76.49, Luna max 75.67 (the Nov 8 v2 wire had Haiku 77). OpenRouter/Vercel are rolling out per Google, not listed on OpenRouter's model API at check. Wire gemini-decisions-api-1111, no row.
- ERNIE 5.5 Flash Preview verified on ernie.baidu.com (English says Apache 2.0 soon; Chinese says weights by 25 Nov, no license named), benchmark table image (TB4 46.5 with Claude Code 2.1.246 harness, AutomationBench 61.9, SpreadsheetBench V2 36.4), Qianfan pricing doc (updated 10 Nov: peak list 0.002 / 0.008 yuan per 1K, off-peak half, promo half), OpenRouter baidu/ernie-5.5-flash-preview:free, Arena battle-mode post 11 Nov 10 AM ET. Not on HF yet (baidu author list). Text only per the release page. Wire baidu-ernie-5-5-flash-preview-1111, no row.
- Agent Arena verified on lmarena.ai/leaderboard/agent (11 Nov, 59 models): Fable 5.2 max 30.35% +/- 3.93, 4,731 sessions, $7.34; Opus 5.5 max 19.52%; Carbon high 16.98% preliminary; Fable 5.1 max 14.82% (#5). Arena's X post lists #1 as Fable 5.1 in one line, a typo. Wire arena-agent-fable-5-2-1111.
- Desk qwen4-ernie-previews-1111. Reaction lines re-checked against the posts before shipping: @cedric_chee 2120409763645399216 (UI improved, agent mode burns usage limits, DeepSeek V4.1 Flash ahead on 3D), @Bhavani_00007 2120542843081297965 (slow through Claude Code and other harnesses, fast in Qoder), @sonuv_dev 2120389773965578403 (voxel pagoda took an hour, maker found it painfully slow, slight gain over DeepSeek V4.1 Flash), @rewind02 2120537313469964394 and @AmControo 2120515503428882615 (limited-time 80% discount in Qoder). Draft said the pagoda was widely shared; cut, since the post had about 1.3K views.
- Skipped as off-lane: MiniMax H3-Image, AlphaGenome 2, Runway Praxis-1, ACE Music v1. Rumors noted, not shipped: GPT-6.2 Astra/Sol for 13 Nov, Google Hydrogen, Baidu World 12 Nov.

## 2026-11-12: half-week news pass

- Includes the 12 Nov 07:30 daily scrape (snapshot 2026-11-12, score asOf dates, voice asOf, desk isFresh, llms snapshot). Checked before editing: dates only, no score value changed.
- Wires: aa-mka-benchmark-1110 (AA article read in full: Fable 5.2 max 57%, Carbon high 54%, Opus 5.5 max 53% Climb WSR; $31.97 / $6.29 / $1.11 per task), livebench-fable-5-2-1111 (livebench.ai page "last updated 11 November", release 2026-11-06 on the 2.0 scale), aa-endpoint-accuracy-v1-1-1109 (AA article read in full), anthropic-ipo-price-range-1110 (anthropic.com roadshow post for share counts and range; CNBC for 18/19 Nov dates, retail share, $1.405T, $64.35B, $26B placement, $81B run-rate, all labelled as CNBC), xai-grok-4-8-soft-rollout-1110 (Musk posts 2120088070443655190 and 2120099798078656909 read through the X API; rumor beat like grok-48-ladder-0914; no xAI page, rollout not confirmed by xAI as of 12 Nov), openai-yang-mills-lean-release-1110 (KITP 3rd statement PDF dated 9 Nov plus Scientific American 11 Nov).
- Desk: halfweek-opinion-1112.
- Stars: claude-fable-5.2 first rating 4. gemini-4-carbon first rating 3 (was unrated while access was limited; GA since 10 Nov and hands-on posts now exist). claude-opus-5.5 holds at 5, note refreshed, asOf 2026-11-12. All other stars and notes hold.
- Skipped: GPT-6.2 Astra/Sol (still rumor; existing wire openai-next-astra-sol-rumor-1104), Runway Praxis-1, PAN 2, AlphaGenome 2, MiniMax H3-Image (off-lane), Meta Muse watch/email features and Mistral Studio agents (product, not model), DeepSeek V4-Flash API beta (secondary source only), TSMC stakes and Fractile round (no primary checked), third-party leaderboards (Village atlas, AI Pro League) for any number, vendor partner scores (Zapier, Shortcut) as opinion signal. OpenAI's cyber livestream and Baidu World are later on 12 Nov.
- X sentiment: Grok Build on Frank still not signed in (needs a human to run grok login --device-code), so the X API fallback was used, as on 5 and 9 Nov.

## 2026-11-12: Gemini 4 Hydrogen row and Fable 5.2 AA-Robotics fill

- ModelWatch Nov 12 drop, verified against primary sources, then shipped.
- Gemini 4 Hydrogen verified on Google's 12 November posts (introducing-gemini-4-hydrogen and the developer post), the Gemini API pricing page and model docs (id gemini-4-hydrogen, stable). Flat $1.50 / $7.50 per 1M tokens across the 1M context, cached input $0.075, implicit only, free tier on the API. Thinking levels low, medium, high (default) and xhigh. Inputs text, image, video, audio/speech and PDF; output text. Available in AI Studio, the Gemini API, Gemini for business, the Gemini app, Google Search, and Antigravity for paid Pro and Ultra. Orchestrator in Antigravity confirmed by Google; its Terminal-Bench success, quota and speed figures are Google's claims.
- Independent scores filled: AA Intelligence Index v5 54 at xhigh (changelog and model page also list 51 high, 41 medium, 27 low; cell uses best effort). Vals Terminal-Bench 4.0 54.04, #11 of 64, Mini-SWE-agent, on the Vals page (updated date still reads 11/11). CursorBench 54.3 at high, the best published effort (medium 46.7, low 27.9; no xhigh row). Arena+ does not list it. Harvey LAB-AA and AA-Robotics have no Hydrogen score. AA's Terminal-Bench 4.0 figure of 54% is AA's own run and was not copied into the Vals column. Google's Terminal-Bench 4.1 57% stays in prose as a vendor claim.
- Agent Arena, verified on lmarena.ai/leaderboard/agent: Hydrogen (High) is #5 at +14.80% net, 6,465 sessions, preliminary, 5.6 minutes per task (P50), $1.61 per task. Arena's X post said 5.3 minutes and 6.5k sessions; the wire uses the live board. Not a Ridge board, wire only.
- AA-Robotics: AA's official X post (2120698177016005029, 11 Nov 9:00 PM ET) says Fable 5.2 leads at 75, ahead of Astra (69) and Sol (65), and is the first model to score on measure-box. The article table at artificialanalysis.ai/articles/aa-robotics still has only the October five: Astra 69.4, Sol 64.6, Argon 55.3, Opus 5.5 48.8, Fable 5.1 46.3. Ridge keeps those exact one-decimal values and fills Fable 5.2 at 75 from the AA post, then re-ranks out of 6. Robot arm on Best for moves from Astra to Fable 5.2. Hydrogen has no robotics score. The daily scrape still reads the article table, so the next run may rewrite the original five notes as "of 5" until AA updates the page; Fable's cell should be left alone because the apply script only updates names it matches in the pull.
- Best for: Robot arm changes as above. Hydrogen does not take Smartest (54 vs Fable 65), Coding in an editor (54.3 vs Carbon 60.4), Agents & terminal (54.04 vs Fable/Opus 65.15), open weights, or Best value (mid list $4.50 / 54 is about $0.083 per AA point, far behind Haiku 5.5 and Ember). Context is stored as 1,000,000 tokens, same as the other Gemini 4 rows, so it does not falsely win Longest memory over models listed at 1M. Homepage Best for cards are computed, no copy edit.
- Vals TB4 rank notes in the catalog redone out of 64 after adding Hydrogen at #11. Values otherwise unchanged. Summaries for Fable 5.2 and Carbon updated to match.
- Wires: gemini-4-hydrogen-1112, fable-5-2-aa-robotics-1111. No desk: first-day X posts were mostly launch reposts and hype, not enough sourced hands-on reactions to quote. briefing.py BOARD_WATCH and known_extra gain gemini-4-hydrogen; Fable's watch comment now includes AA-Robotics 75.
- Skipped: Salesforce SOV-Transcribe-1 (speech-to-text, off-lane). Qwen 4 / Qwen 4 Flash API rumor: Alibaba Model Studio recommended-models page, last updated 12 Nov, and the release notes, last updated 11 Nov, still list only qwen4-max-preview. GPT-6.2 still unreleased.
- Standing check:data warnings unchanged (cursor-bench asOf, trump-ai-guardrails-0914 source URL). CursorBench board asOf was left at 2026-09-11.

## 2026-11-13: Inkling 2 Small open weights, AA Cyber check, Vals Financial Coaching Bench, Decider v1.3, DeepSeek API

- Daily scrape (7:30 AM ET) was dates only, plus the Hydrogen headline add in llms.txt. It rewrote the five original AA-Robotics notes from #2-#6 of 6 to #1-#5 of 5, because parse_aa_robotics still reads only AA's article table, which omits Fable 5.2 (75, posted 11 Nov). Restored the of-6 ranks (Astra #2, Sol #3, Argon #4, Opus 5.5 #5, Fable 5.1 #6; Fable 5.2 stays #1 of 6 with the 11 Nov source). apply-briefing-staging.py now unions that table with catalog-only robotics scores before writing rank notes, so a later date-only scrape cannot shrink the denominator. Dry-run after the fix: no catalog changes.
- Inkling 2 Small weights verified on thinkingmachines.ai/news/inkling-2-small (Nov 12 update), the official X post at 2026-11-12 20:50:38 UTC (3:50 PM ET), and Hugging Face API: thinkingmachines/Inkling-2-Small and Inkling-2-Small-MXFP8 are public, ungated, license apache-2.0, 594B total / 17B active. Official hardware: NVFP4 about 500GB (2x B300 or 4x H200); MXFP8 about 800GB. AA model page still lists Intelligence Index 31 and now marks the model open weights / Apache 2.0. Row flipped proprietary to open-weight; AA 31, Arena+ 1493 and Vals TB4 12.63 were already filled, so no new board cells. Best open weights stays Kimi K3.1 Pro at 46. Wire includes Arena Code Arena WebDev 1647 and Agent Arena placement; those boards stay off the catalog. No desk: first-day X posts were recaps, DesignArena's own board post, and hype, not enough sourced hands-on reactions to quote.
- AA Cyber Index verified on artificialanalysis.ai/evaluations/artificial-analysis-cyber-index and on today's briefing-pull.json (25 public rows; Daybreak Sol held out). Unrounded: Kimi K3.1 Pro 64.07, Hy4 57.98, DeepSeek V4.1 Flash 1017 (max) 56.81, already stored as 64 / (no row) / 57. AA's post calls Hy4 #3 because it counts trusted-access GPT-6 Sol (Daybreak Blue, max) at 69; among public models Hy4 is second. Fable 5.2 is not on the index. GLM-5.3-Flash is 49.92 (stored would be 50) but there is no Flash row; glm-5.3 already has max 36. MiniMax-M3, Nemotron 3 Ultra, Qwen3.8 27B and Qwen3.8 2.4T A95B have no matching rows. No new Cyber fills.
- Vals Financial Coaching Bench verified on vals.ai/benchmarks/financial-coaching-bench (updated 11/13/2026) and the Vals X post. Wire only.
- Perplexity Decider v1.3 / Flash v1.3 verified on docs.perplexity.ai (pricing $0.02 / $0.01 per 1M input, output free), the 12 Nov 19:34 UTC community announcement, and HF API (public, ungated, apache-2.0; repos created 2026-11-09T08:38Z). Vendor scores not copied. No row.
- DeepSeek API platform update verified on api-docs.deepseek.com/news/news261113/. Short wire.
- Skipped as off-lane: Microsoft MAI-Transcribe-2, Runway Praxis-1, inclusionAI Duo, World Labs Atlas, Baidu ERNIE Wizshot / Light Deep Thinking and the Token Exchange marketplace.
- No desk piece. Standing check:data warnings unchanged (cursor-bench asOf, trump-ai-guardrails-0914 source URL).

## 2026-11-14: AA scrape column fix; Coding Agent Index v2.1, Decision Index v2.1, Nex-N2.6, Edge0 wires

- Daily scrape (7:30 AM ET) wrote wrong AA Intelligence Index values to 14 rows (for example Muse Ember 36 to 3.3, Gemini 4 Carbon 60 to 31.3, Qwen3.8 Max 34 to 48.6) and reshuffled the llms.txt AA top list. Cause: AA removed the Creator column from https://artificialanalysis.ai/leaderboards/models, so parse_aa_index's fixed cells[3] became Time per Task. Effort labels also moved from "(max)" to a grey span ("Max, Default Fallback"), so no row matched the page-data decimals and the bad display numbers went straight through. Nothing was committed.
- Fix in scripts/briefing.py: the Index column is found by the "Artificial Analysis Intelligence Index" header, the "(effort)" shortName is rebuilt from the span, and the AA bucket raises if fewer than 80% of table rows match page-data decimals. Re-ran scrape and apply: 163 dates updated, 0 value changes. AA-Robotics notes still #N of 6.
- Wire aa-coding-agent-index-v2.1-1113: verified on https://artificialanalysis.ai/agents/coding-agents and the methodology page. Harness, per-part and cost figures are in prose only. Kimi Code CLI TB 4.1 uses AA's page value 67 (lead said 68). No TB4 cell touched.
- Wire aa-decision-index-v2.1-1113: verified on AA's Decider v1.3 page (70, #6 of 22) and AA posts 2121396191024071088 and 2121595922090230033. Decider Flash v1.3 64 (#10). SubQ Snap 1.2 73, tied with Drex Max v1.1 and GLiDE v1.2. The 12 Nov Decider release wire is left as is.
- Wire nex-agi-nex-n2.6-1110: HF API confirms nex-agi/Nex-N2.6 public, ungated, apache-2.0, created 2026-11-10 (lead said 14 Nov). Vendor claims labelled. No row: no tracked-board score, no GLM-5.3-Flash row.
- Wire edge0-145b-120b-1111: HF confirms Edge0/Edge0-145B and -120B in q3k and NVFP4, created 2026-11-11, license "other" (Edge0 Community Model License 1.0 plus Qwen Community License), base Qwen/Qwen3.8-Flash-Next. GitHub Edge0-AI/edge0 news line dated 13 Nov. Vendor claims labelled. No row.
- Skipped: Speechify Simba 3.5 (TTS, off-lane). No desk piece: no sourced X reactions worth quoting.

## 2026-11-15: openPangu-2.1-Pro wire; DeepSeek tool prices

- Scrape sanity (7:30 AM ET run): apply reported 163 dates and 0 value changes. The AA parser matched page-data decimals on 54 of 58 rows, with Fable 5.2 65 and Carbon 60. AA-Robotics notes are #1 to #6 of 6. Committed as its own commit, dates only.
- Wire huawei-openpangu-2.1-pro-1115: confirmed on Huawei Cloud's MaaS quick-start (dated 2026-11-15, Southwest-Guiyang1 only), model list (512K context, 500K input, 384K output, 256K reasoning) and price list (price-maas-0002: 0.016 cached / 0.8 input / 3.2 output yuan per 1M). No weights: no HF or ModelScope repo for 2.1, and the GitCode org lists 2.0 only (GitCode blocks curl, so this comes from search). Capability claims are labelled as Huawei's. No row.
- Wire deepseek-api-app-features-1113 updated, not duplicated. It adds the tool parameter names, the safety-check rule for public apps, and the tool prices from https://api-docs.deepseek.com/quick_start/pricing.
- Skipped: Tencent Hy Realtime. It is not on AA's Speech to Speech board (checked https://artificialanalysis.ai/speech-to-speech), the only source is an IT Times repost on Tencent News, and there is no public API yet. Gemini 4 Oxygen: anonymous Arena sightings, unconfirmed. No desk piece.

## 2026-11-16: Half-week news pass; Qwen4-Max row

- Scrape sanity (7:30 AM ET run): 162 dates, 0 value changes; Vals TB4 now ranks 65 (Qwen 4 Max entered at #15). Committed alone as 0251d2c.
- Grok Build on Frank still not signed in (logs/news-pass-grok-20261116.txt). X sentiment came from the X API fallback: logs/news-pass-x-20261116.txt.
- New row qwen-4-max: Alibaba blog (16 Nov), Model Studio qwen4-max page ($1.50 / $4.50 intl, $0.075 cache read, 1M ctx, 131,072 / 262,144 output), AA model page (v5.0 43, proprietary). Scrape gives Harvey LAB-AA 9.4 #4 of 34 and Vals TB4 48.485 #15 of 65. Aliases added to catalog and briefing watch; dry-run apply matches Qwen4 Max to the new row with no changes. 2.4T/71B active, Code Arena #6 and Work360 savings are labelled as Alibaba's claims.
- Wires: alibaba-qwen4-max-1116, tencent-hy4-flash-1116 (hy.tencent.ai, vendor claims, no row), matharena-gemini-4-carbon-1113 (matharena.ai model page and home update log), deepnote-agent-initiative-benchmark-1113 (deepnote.com/research/benchmark).
- Desk halfweek-opinion-1116. Stars: no changes. Notes refreshed for Opus 5.5 (5), Fable 5.2 (4), Gemini 4 Carbon (3). Astra, Grok 4.7, Kimi and others held: thin signal. Qwen4-Max unrated (launched today).
- Skipped: Antigravity 256K to 512K context for Gemini 4 (only community and staff X posts, no official Google post found; desk mentions it only as user reaction); Gemini 4 Krypton (anonymous Arena rumor); LongCat-2.5 weights (wire exists); World Labs Atlas API and Kling Image 4.0 (off-lane).

## 2026-11-16 (afternoon): Liquid d1.2 wire; Qwen4-Max and Hy4 flash wire updates

- Wire aa-decision-index-liquid-d1.2-1116: verified on AA's model pages (d1.2-ultra 75, #1 of 24, $133 per 1M tasks; d1.2 69, #9 of 24, $63), AA post 2122350577766338883 (which said d1.2 #6) and Liquid's blog. AA lists text and image input with a 66K context; Liquid claims audio input, labelled as its claim. Output pricing is not on either page, so it is not stated.
- Qwen4-Max: QwenCloud docs match the row (1M context, 131,072 non-thinking output, 262,144 thinking plus answer). Cached input $0.075 was already in the row and wire prose; the schema has no cache field. Code Arena WebDev #6 at 1750 and Agent Arena #14 (+7.5%, 14.7k sessions) are now attributed to Arena's posts (2122153582384583156 and its quoted 2122153116959482051), wire and summary prose only. OpenRouter confirmed via its models API ($1.50 / $4.50, $0.075 cache read).
- Hy4 flash wire: OpenRouter's API lists tencent/hy4-flash (added 9:18 AM ET) at $0.035 / $0.1405, cached $0.0015, half of list, so "OpenRouter promised later" was wrong and is fixed. Plotly result added in prose (39/43, $0.13, cheapest A grade). Tencent's page renders in JS and could not be read by fetch; Plotly confirms 224B total (64B Engram) and 12B active, and OpenRouter shows half price; the $0.003 cached list price and the 30 November end date stay as written this morning from Tencent's page. No row.
- Skipped: AA TTS time-to-first-audio metric (off-lane); Devin silicon-2 / roadrunner leaks (unconfirmed).

## 2026-11-17: GPT-6.2 Astra and Sol rows; MAI Code 2 wire; robotics out of 10

- Scrape sanity (7:30 AM ET): dates only, committed alone as fe85e9d. Re-pulled about 1:35 PM ET after launch; morning pull kept at /tmp/pull-morning.json on Frank.
- Matcher: GPT-6 Astra's aliases ("astra", "gpt-6") would have caught GPT-6.2 rows. SNAPSHOT_GATES now require 6.2 for gpt-6.2-astra/sol and exclude it for gpt-6-astra, gpt-6.1-sol and gpt-6-sol. Both added to BOARD_WATCH and known_extra in briefing.py. Dry run: 79 updates, 9 material, no ambiguous matches.
- Robotics union fix: enrich_aa_robotics counted catalog-only rows in the denominator but never rewrote their notes (Fable 5.2 was stuck at "#1 of 6"). A post-bucket step now refreshes "#N of M" on catalog-only rows over the union, keeping value, source and asOf. All 10 notes now read "of 10".
- Fills: AA v5.0 Astra 62 (62.139, max), Sol 57 (57.258, max) from AA leaderboard data. Harvey LAB-AA Astra 15.0 (#1 of 44), Sol 11.1 (#5). Vals TB4 Astra 63.13 (#5 of 68, level with Carbon), Sol 60.61 (#7), checked on vals.ai. AA Cyber Astra 41 (medium; max is 37), Sol 38 (max), mostly refusals. AA-Robotics Astra 79, Sol 78 from AA post 2122750634210529569; Hydrogen 58 and Carbon 43 read from the chart in AA post 2122750643597385968. AA's article table still lists five, so these are whole numbers from AA's posts, the Fable 5.2 precedent. Arena+ (openlm) and CursorBench (cursor.com) do not list GPT-6.2: blank. Qwen4-Max Arena+ 1511 is new on openlm.
- Pricing and specs from developers.openai.com pricing and model .md pages (openai.com returns 403 to curl): Astra $8 / $40, cached $0.40, over 272K $16 / $60; Sol $2 / $10, cached $0.10, over 272K $4 / $15; 1,050,000 context, 922K input, 128K output. Launch post 12:54 PM ET.
- Astra for Law 6.2 20.8% (AA post 2122752733497463210, OpenAI's astra-law-6-2 page) is prose only, per the openai-astra-law-api-price-1031 convention.
- Best for: Legal agent and Robot arm move to GPT-6.2 Astra; Longest memory becomes a three-way tie. Others unchanged. llms.txt AA top list regenerated (Astra #2 at 62, Sol tied #5 at 57).
- Wires: openai-gpt-6.2-astra-sol-1117 (Coding Agent Index, hallucination 59/55, AA-3D 1318/1271/1259, TB-Science, CritPt, Agent Arena pending per Arena post 2122752107292099001, in prose); microsoft-mai-code-2-cyber-2-flash-1117 (microsoft.ai Code 2 and Cyber 2 Flash posts and model card; all numbers Microsoft's; Cyber 2 Flash page says 83.2% on CyberGym-E2E while its blog says 92.3%, flagged in the wire). No MAI rows: AA, Arena+, Vals and CursorBench do not list them.
- Desk gpt-6.2-first-hour-1117 from posts by mattshumer_ (2122752192226406421, 2122753395509383647, 2122755823806079145), theo (2122757647170703550, article 2122760447103484410), danshipper (2122754729012777052), emollick (2122755693191287009, 2122761622468894946), DeryaTR_ (2122755479197868463, 2122758607603442169), petergostev (2122756490184253576, 2122759592887390654), mercor (2122754439094354101). No ratings. Theo's secondhand claim about OpenAI engineers using Sol Ultrafast was left out.
- Skipped: MAI Image 2.7, MAI transcription and voice models (off-lane; AA's MAI post 2122754535206846610 is image only).

## 2026-11-18: small-model board at /small

- Colton approved a small-model board (open-weight, at or under about 20B total params, ranked by AA Intelligence Index v5, with pts/B, exact license, and a plain VRAM-fit estimate). It was on hold until at least five models had a published v5 score. On 18 November nine qualify, so the board shipped.
- New route `src/routes/_site/voice`-style: `src/routes/_site/small.tsx` (reuses `.rx-table` / `.rx-page-head`, no new CSS), nav line in `src/components/v3/shell.tsx` (`/small`, after Voice), regenerated `src/routeTree.gen.ts`. Data lives in `src/lib/data/small.ts`, generated by `scripts/small-models.py` from AA's models leaderboard plus a curated official-param registry (Hugging Face safetensors totals, confirmed 18 Nov). These models are not in catalog.ts and never appear in the text ledger. `scripts/daily-briefing.sh` runs the scrape after voice; it refuses to write if fewer than 5 registry models still have a v5 score, and prints candidates without adding them.
- Official totals used as the pts/B denominator and the 20B cutoff, not AA's rounded size (K2 Horizon 7B is 8.999B weights / 7B-core on the card; Gemma 4 E4B is 7.996B / 4.5B effective). Licenses are the exact card names. VRAM fit is a documented estimate (Q4 ≈ 0.55 GB/B + 1 GB, FP16 ≈ 2 GB/B + 1 GB), not a measured run.
- check-data and its tests cover small rows (unique ids, ≤20B official totals, https license and weights URLs, at most two decimals on the Index).
- Wire ridge-small-model-board-1118; changelog and llms.txt updated. Leader K2 Horizon 7B 10.56; best pts/B LFM3-1.7B 3.46.

## 2026-11-18: Hy4 flash weights, Decision 1.1, Ming voice wire, GPT-6.2 Arena+ catch-up

- ModelWatch leads, verified against primary sources, then shipped under standing approval.
- Wire tencent-hy4-flash-weights-1117: Hy4 flash, FP8 and base weights on Hugging Face and GitHub, late 17 November ET. Param counts and 1,048,576 context from the official cards (220B total / ~12B active; HF marks base at 219B). Tencent's post still says 224B / 12B. License is the Tencent Hy License (Apache 2.0 based, with extra MaaS terms). No AA Intelligence Index (or other tracked-board) score for flash, so no catalog row. Full Hy4 remains a separate model; AA has scored that one, not flash.
- Wire microsoft-decision-1.1-1117: 68 on AA Decision Index v2.1, 11th of 25 on AA's live page (the 17 November AA post said 8th), $0.042/M input, 123 ms, 33k context. Wire-only. The existing MAI Code 2 / Cyber 2 Flash wire does not cover this model.
- Wire ant-ming-3.0-audio-flash-1118: AA's Speech to Speech page confirms 99.8% Speech Reasoning, first of 42, TTFA 1.12s, no Index. Already on /voice from the 18 November scrape.
- Folded into openai-gpt-6.2-astra-sol-1117 (prose only except Arena+, which the scrape had already filled): Code Arena WebDev 1781 / 1757; Epoch ECI 174; Vals Vibe Code Bench 1-100 55.16% / 40.94%; Perplexity's own WANDR 0.783 / 0.746. Catalog summaries now mention Arena+ 1532 / 1524. CursorBench still blank. Robotics notes still say of 10. Harvey ranks in the wire now match the catalog notes (#2 / #6 of 45, with Astra for Law at 20.8 and no row).
- Changelog 18 November scrape line corrected: it was not dates-only on every text-ledger cell; it filled the GPT-6.2 Arena+ scores.
- Skipped: Google DeepMind Genie 4 (world model, off-lane). MAI Realtime 1 (Microsoft price claim; not on AA's Speech to Speech board). Arena Muse Ember (Max) vs GPT-6 Luna and Claude Haiku 5.5 (Agent Arena marketing comparison, no new tracked-board score). Reddit AMA detail from the lead (not in Tencent's weights announcement).

## 2026-11-19: Half-week news pass; Gemini 4 Neon row; CursorBench 4.1

- Daily scrape (7:30 AM ET) committed alone first as 6134448: dates, plus Terminal-Bench 4.0 rank notes redone out of 69 because Gemini 4 Neon entered Vals at #7 (no row yet at scrape time).
- New row gemini-4-neon (Google, 18 Nov, GA on the paid API tier, $3 / $15, cached $0.15). AA v5.0 61 xhigh (#3; AA page decimals xhigh 61.40, high 59.62, medium 54.86, low 44.08), Vals TB4 61.62 (#7 of 69, raw 61.616), CursorBench 4.1 65.4 Extra High (#1). Blank Arena+ (not on OpenLM), Harvey (AA model list has Neon variants but no harveyLab value), Cyber, Robotics. BOARD_WATCH and frontier known names now include Neon. Sources: blog.google introducing-gemini-4-neon, aistudio.google.com/docs/whats-new-gemini-4-neon, AA leaderboard + model page, Vals TB4 page, cursor.com/cursorbench.
- CursorBench moved to 4.1 on Cursor's page (changelog 18 Nov: changed instruction-following problems, longer agent time limit). Treated like the AA v5 move: live id `cursor-bench` is now 4.1 (asOf 2026-11-19), the 18 old 4.0 cells moved to new archived board `cursor-bench-v4` ("CursorBench 4.0 (archived)", asOf pinned 2026-11-12 = last 4.0 cell). 13 new 4.1 cells, best published setting per row (Spark max/xhigh split kept). Not on 4.1, so blank live: Fable 5.1, Opus 5, GPT-5.6 Terra/Luna, Gemini 3.8 Flash, Sonnet 5. BOARD_ORDER_HINT gets cursor-bench-v4 last; ledger.ts source label says 4.1. Summaries for Carbon, Hydrogen, Argon and Fable 5.2 now quote 4.1 with the 4.0 value as archived. Best for "Coding in an editor" flips to Neon.
- Wires: google-gemini-4-neon-1118, cursor-cursorbench-4.1-1118, arena-agent-arena-index-1118 (Arena X posts 2123126646983332177, 2123169189397709174, 2123234410032214464), anthropic-ipo-priced-1118 (anthropic.com/news/anthropic-prices-initial-public-offering), xai-grok-4-8-beta-1118 (rumor; Musk posts 2122758986483269956 and 2123226994246828250).
- Desk halfweek-opinion-1119. Stars: GPT-6.2 Astra opens at 2, GPT-6.2 Sol at 3 (first ratings; X API fallback, logs/news-pass-x-20261119.txt). Neon unrated (launched 18 Nov). Opus 5.5 5, Fable 5.2 4, Carbon 3 and all others held: thin or unchanged signal.
- Grok Build on Frank still not signed in (logs/news-pass-grok-20261119.txt). Headless form is `--prompt-file`; a bare prompt argument opens the TUI and fails without a tty.
- Skipped: GLM-5.3 Prime (speed tier of GLM-5.3 on OpenRouter, no tracked-board score), RadixArk DaisyRose-27B (Qwen3.8-27B fine-tune, vendor scores only), Unisound U2-Flash-1118 (vendor claims), Genie 4 in Project Genie (world model, off-lane), Kling Image 4.0 and MAI-Image-2.7 (image, off-lane), Mistral Vibe Desktop and Grok Agents (products, no model), AA personality findings on GPT-6.2 (desk prose only), Fable 5.2 Pro launch-week end (desk prose only), third-party claim that Neon is #2 on Arena Text (not confirmed on a primary page).

## 2026-11-19 (afternoon): ModelWatch lead fold-ins

- No pending scrape changes (only scripts/__pycache__, left untracked).
- Folded verified extras into existing wires. No new wires. No score-column or list-price changes.
- google-gemini-4-neon-1118: added AA-Briefcase Presentation Quality 1771 Elo (xhigh), GDP.pdf 33.4% at high / 28.0% at xhigh, and Vals Index #2 at 70.87% (Vals confirmed on https://www.vals.ai/benchmarks/vals_index, behind Fable 5.2 at 71.31%). Corrected Agent Arena Index from launch-day #2 at 1336 to the live board, #3 at 1333 (High). Cached $0.15, effort levels, availability, AA $6.44 per task (~17% below Carbon at non-discounted pricing), and Coding Agent Index 59 vs Fable 5.2 / Opus 5.5 at 58 were already in the wire. Catalog summary updated to match (notes only).
- arena-agent-arena-index-1118: Astra #6 at 1291 and Sol #11 at 1241 were already present and still match https://arena.ai/leaderboard/agent. Added the 19 November live ranks (Fable 5.2 Max 1448, Opus 5.5 Max 1336 #2, Neon High 1333 #3, median $2.58) and the Coding Index from https://arena.ai/leaderboard/agent/code (Astra Max 1338 #3, Neon High 1325 #5, Sol Max 1288 #9). Kept the 18 November entrance (Neon second at 1336) as history.
- openai-gpt-6.2-astra-sol-1117: added Responses API background mode, public beta, 30% off Standard for a 2-hour completion window and 40% off for 8-hour, also eligible on GPT-6.1 Terra and GPT-6 Luna. List-price columns unchanged. Sources: https://developers.openai.com/api/docs/guides/background https://developers.openai.com/api/docs/pricing and OpenAIDevs post 2123188195202617408 (Nov 18, 5:54 PM ET).
- Skipped: Genie 4 in the Gemini API (world model, off-lane). Google's Vals Index #2 claim is no longer treated as a vendor-only claim, because Vals published the same rank.


## 2026-11-20: Hy4 weights row and GPT-Live-1.1 wire

- Pending daily scrape committed first as a8027bb (dates to 20 November; Gemini 4 Neon Arena+ 1530; AA v5 headline drops tied Muse Wonder Full from the 12th slot, Argon remains at 50).
- Verified ModelWatch Nov 20 leads against primary sources.
- Hy4 full weights: X post 2123625549147070538 at 2026-11-20 03:52 UTC (19 November, 10:52 PM ET). Official Hugging Face card (tencent/Hy4): 770B total / 49B active language backbone, excluding 1.23B ViT and 3.3B DFly2; context 1,048,576; Tencent Hy License v1.0 (Apache-derived, not Apache 2.0; MaaS license required above $50M revenue or 100M MAU). HF file size mark is 774B including extras. Also Hy4-FP8 and Hy4 base, ModelScope, GitCode. Together AI blog 19 November, model string tencent/Hy4. Official Tencent Cloud list $0.834 / $2.501, cache $0.042.
- No Hy4 catalog row existed; earlier wires (tencent-hy4-1104, tencent-hy4-scores-1105, aa-cyber-hy4-1113) held the row until size and license were public. Added open-weight row `hy4` now that they are.
- Verified scores, all filled: AA Intelligence Index v5 35 (live leaderboard + 20 November scrape, display 35 / decimal 34.555, "best listed row"); Arena+ 1505 as Hunyuan-Hy4 on openlm.ai (OpenLM still labels the license Apache 2.0, which is wrong; we do not copy that); Vals TB4 39.39, #22 of 69, Mini-SWE-agent (live board updated 18 November; scrape 39.394); AA Cyber 58, no tasks declined (today's scrape 57.982, same rounded figure as the 13 November wire). Blank: CursorBench 4.1 (not listed), Harvey LAB-AA (not in today's 45-row AA LAB scrape), AA-Robotics (5 models, no Hy4). Did not use OpenLM's AAII 45, which is not Ridge's AA v5 column, and did not use AA's own Terminal-Bench 4.0 run (37.4%), which is not the Vals TB column.
- Matcher: aliases cover Tencent Hy4 and Hunyuan-Hy4. NAME_EXCLUDES on `hy4` drops flash and preview names so Hy4 Flash (Vals 15.15, #46 of 69) and Hy4 Preview (8.08, #56) cannot land on the full Hy4 row. Added `hy4` to BOARD_WATCH. Added a `tencent` lab (color #0052D9) in types, LABS, colors, and LAB_THEME.
- New wire tencent-hy4-weights-1119. Cross-references tencent-hy4-flash-weights-1117. Updated the flash-weights wire: Vals has now scored flash at 15.15 (#46 of 69); still no AA/Arena/Cyber/CursorBench, and no flash row in this pass.
- GPT-Live-1.1: official model page and 19 November changelog confirmed (id gpt-live-1.1, Live API v1/live/sessions, $0.05/min active, $0.02/min standby, also for GPT-Live-1 WebRTC). AA Speech to Speech still lists only GPT-Live-1 (Astra, medium) 83.2 and GPT-Live-1 (Sol, low) 80.1, so no /voice row. Short wire openai-gpt-live-1.1-1119, because gpt-live-1-0910 already exists. Did not rewrite the September wire.
- Skipped as off-lane: ACE Music on AA-Music-Vocal, Zoom Scribe V2.1 Pro Live and ElevenLabs Scribe v3 on AA-WER (STT), Parallel Search on the AA Search Index. Arena Alignment Index methodology update: skipped; no existing wire tracks that index (it is only mentioned as a sibling of the Agent Arena Index). Stealth model "Gestalt" on Contra's design benchmark: unverified rumor, skipped.
- Also corrected Gemini 4 Neon catalog summary, release wire and llms.txt for the Arena+ 1530 fill from today's scrape.

## 2026-11-21: Inkling 2 Mini row; METR Q4 and MedChemBench wires

- Daily scrape (unstaged dates already sitting on Frank from the 7:30 AM ET run) committed alone as 45ac906: snapshot and as-of dates to 21 November, no score values changed. Left local 127.0.0.1 dev-server pin in package.json and vite.config.ts unstaged (INC-20261120 hardening, not part of this news pass).
- New row inkling-2-mini: official release 20 November, Apache 2.0, thinkingmachines/Inkling-2-Mini. Official card plus Hugging Face safetensors total 26,388,646,440 (26.4B), 3.4B unique active, 5.4B weight activations with three loops, 1M context, text and image in. Official Tinker list $0.15 / $0.50, cached $0.015. Independent scores: AA Intelligence Index v5.0 20 (AA model page, article and changelog; best listed row), Vals Terminal-Bench 4.0 6.57 Mini-SWE-agent #57 of 70 (Vals TB4 board). Blank: Arena+ (not on openlm.ai), CursorBench 4.1 (not on cursor.com), AA Cyber, Harvey LAB-AA, AA-Robotics. Not added to /small; SMALL_MAX_PARAMS_B is 20 and the official total is 26.4B.
- Matcher: SNAPSHOT_GATES for inkling-2-small now require "small" so they no longer accept "Inkling 2 Mini". New inkling-2-mini gate requires "mini". NAME_EXCLUDES on both rows drop the sibling and the variable-loop research variant (varloop / variable-loop / TML-d24). Aliases are Mini-specific. Added to BOARD_WATCH and known_extra.
- Wires: thinkingmachines-inkling-2-mini-1120 (Vals Index v2.2 46.46%, #38 of 43, confirmed on Vals and in prose only; vendor DeepSWE v1.1 48.2% labelled as a claim), metr-q4-2026-capability-update-1120 (3.61 months, 95% CI 2.08 to 4.94, primary METR post), openai-medchembench-1120 (vendor scores labelled as claims; not a Ridge board).
- Skipped: RadixArk DaisyRose-27B (verified Apache 2.0 RL post-train of Qwen3.8-27B; vendor-only scores, including Terminal-Bench 4.1, which is not Vals TB4; no independent tracked-board score, so no row, and not enough independently confirmed news for a wire). Desk piece skipped: no primary-sourced reactions worth quoting.
- Pending fills for Inkling 2 Mini: Arena+, CursorBench 4.1, AA Cyber, Harvey LAB-AA, AA-Robotics.


## 2026-11-22: LingSante-3.1-flash wire

- Daily scrape dates already sitting on Frank from the 7:30 AM ET run included: snapshot and as-of dates to 22 November, no score values changed. Left the uncommitted upgrade (package.json, package-lock.json, vite.config.ts, src/router.tsx, src/lib/error-component.tsx) and untracked z9 / scripts/__pycache__/ unstaged.
- Verified LingSante-3.1-flash on the official card and HF API at inclusionAI/LingSante-3.1-flash (repo created 19 November 04:30 UTC, MIT in card metadata, not gated). Official card: 560B total / 25B active, 1M context, hybrid-linear MoE, 63 KDA + 9 Gated MLA, built on Ling-3.1-flash. HF safetensors total 572,120,680,768. MXFP4 repo inclusionAI/LingSante-3.1-flash-MXFP4 also MIT; that card lists a 262,144-token context and describes 560B as the main model excluding MTP. Companion LingSante-3.1-air-VL card and API: 124B / 5.5B, 256K context, text and images, built on Ling-3.0-flash-VL, MIT, safetensors total 124,848,460,496. Ant Ling announced the flash model at 10:22 AM ET: https://x.com/AntLingAGI/status/2124523916819648945.
- Vendor scores HealthBench Professional 65.72, HLE (text-only, with tools) 72.22 / 74.87 multi-agent, and BrowseComp (with context) 94.10 appear only in the card's chart images, not in the README prose; used in the wire as Ant's claims. The card's prose claim of second place on medical professional-behavior benchmarks behind GPT-6 Astra is also labelled as Ant's.
- No independent tracked-board score: AA has a placeholder page (https://artificialanalysis.ai/models/lingsante-3-1-flash-1119) with no Intelligence Index, and currently marks the weights as unavailable, which the HF repo contradicts. Vals TB4, SWE-bench and Vals Index, Arena+ (openlm.ai) and CursorBench have no LingSante listing. briefing-pull.json has no LingSante row. No catalog row.
- Wire: inclusionai-lingsante-3.1-flash-1122, with air-VL folded in as a sentence.

## 2026-11-23: Half-week news pass (Riemann proof, perplexity limits, distillation, GLM-5.4, Sarvam)

- Daily scrape (7:30 AM ET, unstaged on Frank) committed alone first: snapshot and text-ledger as-of dates to 23 November with no score values changed, plus AA Speech to Speech Arena Elo refreshes on /voice. Left the uncommitted upgrade (package.json, package-lock.json, vite.config.ts, src/router.tsx, src/lib/error-component.tsx) and untracked z9 / scripts/__pycache__/ unstaged. ridge.service and nginx untouched (site intentionally down after the 19/20 November incident).
- No new catalog rows: no model released since 19 November has an AA Intelligence Index v5, Vals TB4 or Arena+ score in today's scrape or on the live pages checked. AA v5 top three unchanged (Fable 5.2 65, GPT-6.2 Astra 62, Neon 61).
- Wires: alpoge-claude-riemann-lean-1121 (Lean FRO / Mathlib joint statement 21 Nov; MIT verification page; Nature and The Verge for reactions; AA-Millennium post 2123855432443957525, 20 Nov 2:06 PM ET, folded in), openai-perplexity-and-intelligence-1122 (openai.com, 22 Nov; Altman quote via TechCrunch), openai-adversarial-distillation-1120 (openai.com, 20 Nov; all figures labelled OpenAI's own tests), zai-glm-5.4-1123 (z.ai blog, 23 Nov; API coming soon, weights later, no row), sarvam-105b-1711-1122 (Sarvam blog 22 Nov; HF API: Apache 2.0, not gated, BF16 safetensors 106,031,767,424; vendor scores only, no row).
- Desk halfweek-1123. Stars: all held. Grok Build on Frank is still not signed in (logs/news-pass-grok-20261123.txt); binary checked first (grok-1.0.46, mtime/ctime 1 October, pre-incident). Per instructions no X-API fallback for star changes this pass, and no cited coverage moved any rating.
- Skipped: Grok 4.8 (still no xAI release note; Musk posts already in xai-grok-4-8-beta-1118), grok-build-0.1 API end of life 19 Nov (minor), Arena Text/Vision additions for Fable 5.2 and GPT-6.2 Astra (LMArena, not Ridge's Arena+ column), Vals Inkling 2 Mini CyberBench tie (minor, not a Ridge board), Qwen-Audio-3.1-Live (voice, not on AA Speech to Speech), Anthropic share-price moves after the IPO (finance), Masullo's human Riemann preprint as its own wire (mentioned inside the Riemann wire only).

## 2026-11-23 (afternoon): Kolibri 1.1 wire; Phonic 1.1 on the Voice board

- Wires: alephalpha-kolibri-1.1-1123 (Aleph Alpha blog and Hugging Face card, 23 Nov; 75B / 3.44B active, up to 1M context, Apache 2.0; vendor efficiency and score claims in prose only; no AA/Vals/Arena+ score, so no row), phonic-1.1-s2s-1123 (confirmed on https://artificialanalysis.ai/speech-to-speech: index 89.1, reasoning 99.5%, agentic 82.8%, arena Elo 1053, task success 92.9%, 0.80s to first audio, $4.20/hr input audio). Phonic 1.1 (High) added at the top of /voice from those AA cells; other voice rows left as they were.
- Left the uncommitted upgrade (package.json, package-lock.json, vite.config.ts, src/router.tsx, src/lib/error-component.tsx) and untracked z9 / scripts/__pycache__/ unstaged. ridge.service and nginx untouched (site intentionally down after the 19/20 November incident).
- Skipped: GLM-5.4 and Sarvam (already in 5a00451), WALL-OSS (robotics, off-lane), MemT-1.0-Pro, Muse Ember Agent Arena note.

## 2026-11-24: ERNIE 5.5 Flash Preview weights wire; Ling-3.2-air row

- Wires: baidu-ernie-5.5-flash-weights-1124 (HF API and card at baidu/ERNIE-5.5-Flash-Preview, created 23 Nov 09:00 UTC / 4:00 AM ET; public 24 Nov; Apache 2.0 in card metadata; official card 280B / 14B, 1,048,576 context; default FP8+MXFP4 plus baidu/ERNIE-5.5-Flash-Preview-FP8 and baidu/ERNIE-5.5-Flash-Preview-BF16; Base stays under the ERNIE 5.5 Flash Base Model License Agreement v1.0; vendor TB4 46.5 and other card figures labelled as Baidu's; no AA/Vals/Arena+ score, so no row), inclusionai-ling-3.2-air-1123 (HF API and card at inclusionAI/Ling-3.2-air, created 23 Nov 03:55 UTC / 22 Nov 10:55 PM ET; MIT; official card 124B / 5.5B, image and video in, architecture shared with Ling-3.0-flash-VL; safetensors total 127,920,654,544, FP8; official card has no context length, config max_position_embeddings 262,144, recommended SGLang 256K; AA model page lists 1M, not confirmed by the official card).
- Row: ling-3.2-air, released 23 November, open-weight, pricing blank (AA lists no public API; no official per-token price found). Context 262,144 from the official config, not AA's 1M listing. AA Intelligence Index v5.0 23 from https://artificialanalysis.ai/models/ling-3-2-air and the InclusionAI creator page (v5.0.1). No other tracked-board scores entered; Ant's AutomationBench-AA 61%, AA-Briefcase v1.1 Elo 1,340 and Terminal-Bench 4.0 27% stay in the wire, labelled as Ant's citations. Not on /small (over 20B).
- Matcher: SNAPSHOT_GATES for ling-3.2-air require a Ling-3.2-air label. NAME_EXCLUDES drop LingSante, flash, 3.1 and 3.0 names so LingSante-3.1-air-VL, Ling-3.2-flash and Ling-3.1-flash-1019 cannot land on this row. Existing 1019 gate plus the 3.2 exclude on ling-3.1-flash-1019 already reject 3.2 names. BOARD_WATCH and known_extra updated.
- Left the uncommitted upgrade (package.json, package-lock.json, vite.config.ts, src/router.tsx, src/lib/error-component.tsx), the uncommitted 24 November date roll on catalog/desk/small/voice/llms snapshot dates, and untracked z9 / scripts/__pycache__/ unstaged. ridge.service and nginx untouched (site intentionally down after the 19/20 November incident).
- Skipped from the 24 November ModelWatch lead: MemT-1.0-Pro, SenseNova U1.6, WALL-OSS-1.0, Harvey/Baseten Muse Spark Open LAB note, GPT-6.2 Sol Chat tab default, HungerG.

- 2026-11-28 12:40 PM ET: Committed b3dae66 locally (better-auth + @better-auth/passkey 1.6.30 -> 1.7.28; package.json, package-lock.json, src/lib/admin/auth.ts, src/lib/auth/client.ts, src/lib/auth/popup.server.ts). Colton approved directly via Mecha: local commit only, no push, no deploy. main is 13 ahead of origin.

- 2026-11-28 afternoon ET: Verified ModelWatch 28 November leads and shipped two local commits, no push, no deploy. Scrape commit 25b9220 (dates to 28 November; AA Intelligence Index: Neon 61->62, Argon 50->51, Haiku 5.5 36->37, Kimi K3.1 Pro 46->47, DeepSeek-V4.1-Flash 1017 33->32; new Harvey LAB-AA fills for Neon 5.8, Carbon 3.9, Ling-3.2-air 0.8; /small dropped Granite 4.2 8B and 3B after AA stopped publishing an Index for them). News commit: wires sber-gigachat-4-weights-1126 (MIT 708B/41B, vendor LiveCodeBench only, no row) and aa-decision-index-liquid-d1.3-ultra-1127 (AA Decision Index 76, first of 27; Bison 31B also displays 76 and ranks second; no row). Skipped Sakana Namazu Small and off-lane image/audio/3D leads; Qwen-Audio-3.1 is not on AA Speech to Speech. AA model pages now say Intelligence Index v5.0.2; left the Ridge board label at v5.0 pending a methodology check. Left untracked z9, scripts/__pycache__/ and *.bak-20261127 unstaged. ridge.service and nginx untouched. main remains unpushed (includes local b3dae66 better-auth upgrade).

## 2026-11-30: Half-week news pass; ERNIE 5.5 Flash Preview row; Step 5 matcher gate

- Daily scrape (7:30 AM ET) committed alone first as aafa835: dates only. The run had moved step-5-preview AA 29 -> 40 because AA added a separate "Step 5" entry (40.40, v5.0.2, released 30 Nov per AA, no public API) and the matcher took it. Restored 29 (AA Step 5 Preview 28.52) and added a step-5-preview SNAPSHOT_GATES entry: accepts names with "preview" or Arena+'s plain "Step-5" (hyphen, how Arena+ lists the preview); rejects AA's "Step 5" (space). Dry-run: no catalog changes. The 07:30 build had already put 40 live until this fix deploys; changelog carries a one-line correction.
- New row ernie-5.5-flash-preview (Baidu, status preview, open-weight, Apache 2.0 weights 24 Nov, API 11 Nov on Qianfan). Official card 280B / 14B, 1,048,576 context, text only. AA Intelligence Index v5.0 31 (live board + 30 Nov scrape, 31.29) and Harvey LAB-AA 3.9 (#25 of 49). Pricing null: Baidu lists yuan; AA's $0.28 / $1.13 is in prose only. Blank Arena+ (not on openlm.ai), Vals TB4, CursorBench, AA Cyber, Robotics. New lab `baidu`, color #4E6EF2 (the blue in baidu.com's own homepage CSS) in types, LABS, colors, LAB_THEME (no CSS var, same as tencent). Matcher: gate requires "ERNIE 5.5 Flash"; NAME_EXCLUDES drops "base". BOARD_WATCH and known_extra updated.
- Wires: stepfun-step-5-hungerg-1130 (StepFun post 2127248892739948792, 29 Nov 10:50 PM ET; Yin Qi quote via NBD https://www.nbd.com.cn/articles/2026-11-30/4662590.html; AA https://artificialanalysis.ai/models/step-5), aa-ernie-5.5-flash-preview-1126 (https://artificialanalysis.ai/models/ernie-5-5-flash), openai-healthcare-configurations-1124 (https://developers.openai.com/api/docs/changelog and help.openai.com model release notes), aa-intelligence-index-v5.0.2-1124 (https://artificialanalysis.ai/changelog: TB 4.1, same 66 tasks, updated verifiers). Board label stays "v5.0"; v5.0.2 is a point release and the column re-scrapes AA's live board daily. zai-glm-5.4-1123 gains one sentence: Arena+ 1508 (openlm.ai); row held because the model API still awaits Z.ai's security assessment (docs.z.ai) and no weights are out (Arena+ shows MIT, unconfirmed).
- Desk halfweek-1130. Stars: all held. Grok Build on Frank still not signed in (logs/news-pass-grok-20261130.txt; grok-1.0.46, same sha256 as 23 Nov). No login attempted.
- Skipped: Step 5 row (AA score exists but StepFun has not shipped: no date, price, license or card); GLM-5.4 row (see above); DeepSeekMath-V2 (outlets dated it 27 Nov 2026, but the HF repo was created 27 Nov 2025); Mi:dm K 3.0 Pro (AA 11, no official sourcing checked), Quasar 1.2 358B (GLM-5.3 derivative); GPT-6.2 Sol Chat-tab default (23 Nov, product rollout); Fable 5.2 elevated errors 27 Nov (status incident); Grok 4.8 (still no xAI release note; xAI docs updated 24 Nov show grok-4.7 newest).
- Left untracked z9 ("hi", 19 Nov), scripts/__pycache__/ and *.bak-20261127 unstaged.

## 2026-11-30 (afternoon): ModelWatch leads; Step 5 row; Gemini intro prices; AA mobile

- Verified ModelWatch's 30 November afternoon leads against primary sources and shipped one local commit, no push, no deploy. ridge.service and nginx untouched. Left untracked z9, scripts/__pycache__/ and *.bak-20261127 unstaged.
- New row step-5 (StepFun, GA 30 Nov, proprietary, no weights announced). Official docs: model id step-5, 1M context, text/image/video in, 64K max output, reasoning low to max, tools, caching. Official international price $1.00 / $2.70 per 1M tokens (cached input $0.10) from https://platform.stepfun.ai/docs/en/guides/pricing/details. AA Intelligence Index v5.0 40 (https://artificialanalysis.ai/models/step-5 and AA changelog 30 Nov; no effort published; note "best listed row"). Other boards blank: Arena+ still lists the preview as Step-5 at 1505; Vals has only Step 5 Preview; no CursorBench, Harvey LAB-AA, AA Cyber or AA-Robotics listing for the GA model. Did not state 600B (AA's page claims it; StepFun has not confirmed a size).
- Matcher: added step-5 SNAPSHOT_GATES (space-separated "Step 5" only) and NAME_EXCLUDES preview; kept the preview gate for "preview" or Arena+ "Step-5". score_confidence now applies those gates before exact id/alias matches, so Arena+ "Step-5" cannot win on the GA row's id and then be skipped. Removed colliding space aliases from the preview row ("step 5", "step5", "stepfun step 5") and changed its shortName to "Step 5 Preview". Kept alias "step-5" on the preview so Arena+ exact-matches it; the GA row's snapshot gate zeros a hyphenated "Step-5" even though the catalog id is step-5. BOARD_WATCH includes step-5. New test: scripts/apply-briefing-staging_test.py.
- Updated morning HungerG wire so it no longer says there is no API or row, and added release wire stepfun-step-5-release-1130.
- Gemini intro price: official Google pricing (https://aistudio.google.com/docs/pricing and Google's Carbon/Argon posts) applies the $2 / $10 intro through 30 November, then $4 / $20 from 1 December, to both Gemini 4 Carbon and Gemini 4 Argon (ModelWatch's earlier "Argon" and later "Carbon" notes were each only half of it). Catalog already stores list $4 / $20 and documents the window in the summaries, so the price column was left unchanged. Wire: google-gemini-4-intro-price-ends-1130.
- AA mobile: live page now lists iPhone 18 Pro and Pixel 11 Pro beside iPhone 17 Pro and Galaxy S26 Ultra (https://artificialanalysis.ai/hardware-inference-stack/mobile-phones). Wire aa-mobile-iphone-18-pro-pixel-11-pro-1130. Did not quote specific model scores (the AA page is chart-only; no first-party numbers extracted). No new board; /small unchanged.
- Skipped: Qwen-Audio-3.1-Live (/voice only if AA Speech to Speech lists a score; the live S2S table still has no 3.1-Live row, only Qwen Audio 3.0 Realtime Plus/Flash and other Qwen lines). Mistral Multimodal Embed (embedding, off-lane). Anthropic pretraining delay report (not a release).

## 2026-12-01: Amazon Ergo weights wire; AA Safety Index launch

- Verified ModelWatch's 1 December leads against primary sources and shipped one local commit, no push, no deploy. ridge.service and nginx untouched. Left untracked z9, scripts/__pycache__/ and *.bak-20261127 unstaged. Left the uncommitted 1 December as-of date bumps on catalog.ts, desk.ts, small.ts and voice.ts unstaged (daily scrape, not this pass). Left /tmp/ridge-finish.sh untouched.
- Wire amazon-ergo-weights-1201. Official announcement (https://www.aboutamazon.com/amazon-ergo, 1 Dec) and Hugging Face card (https://huggingface.co/Amazon-FMR/Ergo): 1.1T MoE, 55B active per token, 1,048,576-token context, 128K max output, Amazon Ergo Open-Weights License. Config confirms max_position_embeddings 1048576, model_flavor 55b, 256 routed experts with 8 active, plus a shared expert, 64 layers. Default MXFP4 repo 626 GB; MXFP8 and BF16 also published. Bedrock price $1 / $0.03 cached / $3 per 1M tokens, and Amazon's 400+ tok/s on Trainium3, from the announcement and card (the Bedrock what's-new post does not list price or size: https://aws.amazon.com/about-aws/whats-new/2026/11/amazon-ergo-open-weight-foundation-model-amazon-bedrock/). Vendor claims stay in prose: DeepSWE 74.2% and first among U.S. open-weights models on the seven coding benchmarks Amazon reports. Amazon cites AutomationBench-AA 70.0 as an independently run public leaderboard result; Ergo is not on AA's AutomationBench-AA page, Intelligence Index, or models/releases. Also absent from Vals Terminal-Bench 4.0, OpenLM Arena+, Cursor, and Harvey LAB-AA. No catalog row.
- Matcher / BOARD_WATCH: not added. There is no catalog id to bind, and Ergo / Amazon Ergo / AWS Ergo do not match any existing row. When AA publishes an Intelligence Index score, add an amazon lab, row id amazon-ergo, aliases (Amazon Ergo, Ergo, Amazon-FMR/Ergo, AWS Ergo), BOARD_WATCH, and matcher tests so the fill lands cleanly.
- Wire aa-safety-index-1201. Launch article https://artificialanalysis.ai/articles/artificial-analysis-safety-index (1 Dec, 26 of 56 models at launch) and live board https://artificialanalysis.ai/evaluations/artificial-analysis-safety-index (27 scored models). Unrounded live scores: Claude Fable 5.2 (max) 80.695, first; Claude Opus 5.5 (max) 80.571, second. Both are 81 rounded half-up to a whole number, matching how Ridge records AA Index scores. Not a Ridge board; no new column.
- Skipped: NVIDIA Nemotron 4 family announcement (https://nvidianews.nvidia.com/news/nvidia-open-models-advance-frontier-for-enterprises-and-industries). Nemotron 4 Super is due early 2027; Ultra and Lightning later; Nemotron 3.5 Decision mid-December. Roadmap only, no release, following the default skip for announcement-only leads. Ai2 DR Tulu 2 (https://allenai.org/blog/dr-tulu2): official 4B deep-research agent, vendor scores only, not on a tracked board. Off-lane as asked: CellGemma, ERNIE Unlimited-SVG.

## 2026-12-01 (evening): Amazon Ergo row at AA 38

- Colton sent https://x.com/ArtificialAnlys/status/2127880592868229498 (4:40 PM ET). Full note: Amazon Ergo scores 38 on Intelligence Index v5.0.2, 1.1T / 55B active, AA calls it the leading U.S. open-weights model, 7 points above Inkling 2 Small (31), level with GPT-6.1 Terra (medium, 38). Component figures in the post: Terminal-Bench 4.1 49%, FrontierCode 2.0.1 29%, AA-Briefcase 1633 Elo, AutomationBench 69% partial / 40% full-pass, about 139K output tokens and $1.64 per Index task. Bedrock $1 / $3, $0.03 cache-read, $1.25 cache-write (cache-write is in the post; the live model object lists $1 / $3 and $0.03 cache hit, with no separate cache-write price field, so the row uses $1 / $3 and mentions $0.03 cached only). Confirmed on the live AA model page https://artificialanalysis.ai/models/amazon-ergo (that URL was 404 this afternoon) and the Intelligence Index / models leaderboard: unrounded 37.912, displays 38, no effort suffix. Cyber, Safety, Harvey and Terminal-Bench 4.0 are blank on AA. Vals, Arena+ and CursorBench still have no Ergo listing. Shipped one local commit, no push, no deploy. Left untracked z9, scripts/__pycache__/ and *.bak-20261127 unstaged. Left remaining uncommitted as-of bumps on desk.ts, small.ts and voice.ts unstaged.
- New row amazon-ergo, new lab Amazon (#FF9900). Official 1,048,576 context, 128K max output, open-weight, $1 / $3, cached input $0.03 in the summary. AA Intelligence Index v5.0 38 (note: best listed row). Other boards blank. Vendor DeepSWE / TB 4.0 claims stay in prose. AA TB 4.1 49% is a component, not the Vals TB 4.0 column. Not on /small (1.1T). Folded the AA score into wire amazon-ergo-weights-1201.
- Matcher: aliases Amazon Ergo, Ergo, Amazon-FMR/Ergo, AWS Ergo (and hyphen/slash variants). BOARD_WATCH includes amazon-ergo. Tests in scripts/apply-briefing-staging_test.py; Nova names must not land on this row.

## 2026-12-02: ModelWatch Dec 2 leads verified

- GLM-5.4: docs.z.ai model page (glm-5.4, 1M context, 128K max output, text/image/video/file in) and pricing page ($1.4 / $4.4, $0.26 cached) confirm the API. Z.ai's launch post still says API coming soon and weights planned with no date or license. New row glm-5.4 (zhipu), proprietary, ga. Arena+ 1508 from https://openlm.ai/chatbot-arena/ (Arena Elo column). AA, Vals, CursorBench blank. Code Arena WebDev 1692 and Agent Arena Index 1134 are not Ridge boards and were not added (also unverified). Day-0 Mistral Cloud, Snowflake and Databricks claims not verified, left out. GA date of 2 Dec not stated on Z.ai pages, so not claimed. BOARD_WATCH and two matcher tests added (5.4 vs 5.3).
- Gemini 4 Live: AA S2S page lists Gemini 4 Live (High) at Index 83.4, fourth (Phonic 1.1 89.1, Phonic 1 87.1, Grok Voice 3.0 86.9). Cells: reasoning 98.3%, dynamics 94.5%, agentic 75.0%, Arena Elo 945, task success 90.7%, TTFA 0.39. Added by running scripts/voice-s2s.py (no hand edit), which also refreshed other rows to AA's current values. Google blog numbers kept in prose as Google's. Live Translate not on AA, not added.
- LingX-Live-1: already on /voice. AA's S2S table still shows no Index and no Tau Voice column, so nothing changed. AA's page data has a Tau Voice aggregate of 80.7% but it is not a Ridge column.
- GPT-6.2 Cyber: OpenAI re:Invent page says coming soon to Bedrock only. ModelWatch's API/Codex early-access claim is not on the page and was not shipped. Wire only, no row.
- Amazon Ergo: re-checked AA, Vals TB4 and OpenLM. AA 38 unchanged, no new tracked number, nothing changed.
- MolmoWeb 2 and SubQ Savant: wires only, vendor figures labelled. SubQ post does not say preview or GA.
- Skipped off-lane: Seed TTS 3.0, Fish Audio S3 Pro, Arena 3D leaderboard.
- Not pushed, deployed, rebuilt or restarted. z9, scripts/__pycache__/ and *.bak-20261127 untouched. Scratch dir /tmp/ridge-dec2 was on the box, not Frank.

## 2026-12-03: Half-week news pass; Hy4 flash row; Ergo Vals/Arena+ fill; MiniCPM5 on /small

- Includes the 3 Dec 07:30 daily scrape (snapshot 2026-12-03, TB4 now 71 models so ranks renumbered, Ergo Arena+ 1503 new, desk isFresh, voice/small asOf). Committed with this pass, not separately.
- New row hy4-flash (Tencent, ga, open-weight, released 2026-11-16, weights 17 Nov). AA added Tencent Hy4 Flash on 3 Dec at 24 (24.30, https://artificialanalysis.ai/models/tencent-hy4-flash, changelog 03 Dec). Vals TB4 15.15 (#47 of 71, was already in the pull as "Hy4 Flash"). Official $0.07 / $0.281 (cached $0.003) and 220B / 11.3B text active from the Nov wires. Matcher: SNAPSHOT_GATES hy4-flash requires "Hy4 flash"; NAME_EXCLUDES drops preview/base; full Hy4 already excludes flash. BOARD_WATCH and tests (Hy4FlashMatcherTest) added. Apply dry-run: no catalog changes.
- Amazon Ergo: Vals lists it as "Ergo 1.0" (amazon/ergo-1.0), which the matcher missed. Added aliases ergo 1.0 / ergo-1.0 / amazon/ergo-1.0 and the TB4 score 42.93 (#20 of 71); summary and the 1201 wire updated (also Arena+ 1503 from the scrape). Test added.
- /small: MiniCPM5-15B-A2.5B added to scripts/small-models.py REGISTRY (HF safetensors 15,002,556,640 BF16, Apache 2.0, AA slug minicpm5-15b-a2-5b). Regenerated small.ts: leader MiniCPM5 10.85 over K2 Horizon 7B 10.56. AA article 2 Dec counts 2.77B active.
- Wires: aa-tencent-hy4-flash-1203, aa-minicpm5-15b-a2.5b-1202, vals-amazon-ergo-tb4-arena-1203, openai-demand-for-frontier-intelligence-1202, openai-people-remain-in-control-1130, anthropic-pace-the-frontier-part-2-1130 (darioamodei.com), aa-robotics-sim-1125 (missed on 30 Nov). tencent-hy4-flash-weights-1117 no longer says there is no row.
- Desk halfweek-opinion-1203. Stars: all held. Grok Build on Frank still not signed in (logs/news-pass-grok-20261203.txt, same binary sha256). Reactions cited in the desk (Tegmark, Bindu Reddy, DailyAI via bigiftrue.lol / dailyai.com) are about policy, not model quality, so no star evidence.
- Skipped: OpenAI dots to Plus worldwide and Salesforce partnership (product), PQC joint statement (not model news), Qwen-Audio-3.1-Live / Seed TTS 3.0 / Fish Audio / Dialog-Owl-1 (voice/STT, not on AA S2S), 0GM-2.0 (vendor-only), VisionPsy2, BADAS 3, Granite Docling V2, TabPFN-4, Eka-1, CodonFM, Clipstral (off-lane or no board score).
- Checks: check:data 0 errors (1 old warning), typecheck clean, check-data.test 16/16, briefing_lab_test OK, apply-briefing-staging_test 11 OK.
- Left untracked z9, scripts/__pycache__/ and *.bak-20261127 alone.
- CI fix: GitHub CI (npm 10.9.9) failed npm ci on the pushed range because the lock written by Frank's npm 11 omits nitro's optional peer lru-cache@11.5.4 (from the 26-28 Nov dependency commits). Regenerated package-lock.json with npx npm@10.9.9 install --package-lock-only (adds that entry, one devOptional->dev flag); npm ci --dry-run passes under npm 10 and 11. Regenerate the lock with npm 10 after future dependency bumps.

## 2026-12-03 (afternoon): ModelWatch Dec 3 leads

- MiniMax M4: official blog (https://www.minimax.io/blog/m4) and docs (https://platform.minimax.io/docs/guides/models-intro, https://platform.minimax.io/docs/pricing/overview, https://platform.minimax.io/docs/release-notes/models) confirm a 3 Dec release, 2.74T MoE / 66B active, natively multimodal, 1M context, API id MiniMax-M4, $0.80 / $3.10 / $0.05 cached, available on the API, M Plan and MiniMax Code. Weights promised after safety evaluations, "within the next few weeks"; GitHub MiniMax-AI/MiniMax-M4 is up with no weights, so the row is proprietary. Vals Terminal-Bench 4.0 lists MiniMax-M4 at 44.95% (raw 44.949) with Mini-SWE-agent, #19 of 72 (https://www.vals.ai/benchmarks/terminal-bench-4). AA model page 404, not on the AA leaderboard, not on OpenLM Arena+, not on CursorBench. ModelWatch's Agent Arena 1194, Vals Index lead and Vibe Code Bench #10 were not added: those are not Ridge columns, and the Index / Vibe claims were not confirmed on the Vals pages fetched. BOARD_WATCH, NAME_EXCLUDES and matcher tests added so M4 and M3.1 Flash stay on separate rows.
- MiniCPM5-15B-A2.5B: Hugging Face card (openbmb/MiniCPM5-15B-A2.5B) matches the site. Apache 2.0, safetensors total 15,002,556,640 (same as officialParams), README 15B total / 2.5B activated, context 524,288 (config max_position_embeddings). No fix.
- Amazon Ergo Agent Arena 1108 and WebDev 1612: skipped. Not Ridge columns, and the existing Ergo wires already cover the tracked scores.
- Salesforce SOV-Omni-1-Mini: skipped. AA's Speech to Speech page lists it, but the Index cell is empty (no Speech to Speech Index). Parent said add to /voice only with an Index. Did not run voice-s2s.py.
- Skipped: Scale RSI Bench, Arena Safety Leaderboard preview, and Microsoft MAI-Transcribe-2.5 (STT, off-lane). None is a Ridge board.
- No action on StepFun Step 5 Pro pretraining or unconfirmed Opus/Sonnet 5.6 leaks.
- Not pushed, deployed, rebuilt or restarted. z9, scripts/__pycache__/ and *.bak-20261127 untouched. Scratch dir /tmp/ridge-dec3 was on the box, not Frank.

## 2026-12-04: ModelWatch Dec 4 leads

- Qwen4-35B-A3B: new row qwen-4-35b-a3b (alibaba, open-weight, ga, released 2026-12-03). Confirmed on the HF card (https://huggingface.co/Qwen/Qwen4-35B-A3B, apache-2.0, public) and @Alibaba_Qwen 2128672205282435077 (9:06 PM ET on 3 Dec). Official card: 35B total / 3B active, plus 20B n-gram embedding and 2B MTP; 1,048,576 native context; text, image and video in, text out. HF safetensors total 56,823,261,843. Qwen Cloud overview (https://www.qwencloud.com/models/qwen4-35b-a3b) lists $0.06 / $0.36 per 1M tokens and $0.003 implicit cache / explicit cache read. AA live page https://artificialanalysis.ai/models/qwen4-35b-a3b names it Qwen4 35B A3B (xhigh), Intelligence Index 24.714... displayed as 25. @ArtificialAnlys 2128682939198374000 matches. No Arena+, Vals TB4, CursorBench, Harvey or Cyber fill. AA-Briefcase 1,486 and $0.55 per task stay in the wire as AA figures, not Ridge columns. /small cutoff is official total params at or under 20B (scripts/small-models.py MAX_TOTAL_B = 20); 35B (and the 56.8B safetensors total) is above it, so no /small row. BOARD_WATCH, NAME_EXCLUDES and matcher tests added so 35B-A3B, Qwen4-Max and Qwen 3.8 Max stay on separate rows.
- Copilot Fusion: verified on https://artificialanalysis.ai/agents/coding-agents. GitHub Copilot - Copilot Fusion (max) indexScore 0.60144 (60), $4.13 per task; Neon xhigh in Antigravity CLI 0.5864 (59); Fable 5.2 xhigh in Claude Code 0.5847 (58); Devin Fusion Opus 5.5 max + Luna high 0.5840 (58). Fusion components: FrontierCode 2.0 45.8%, SWE-Atlas-QnA 63.4%, Terminal-Bench 4.1 71.2%. Wire only; no Coding Agent column. AA post 2128897423720202341.
- Vals CUA-Bench Work: verified on https://www.vals.ai/benchmarks/cua_work. Claude Opus 5.5 first at 43.59, then Gemini 4 Carbon 30.00 and Gemini 4 Neon 27.50. Page text: "20 of the 40 tasks have no pass from any model." The Vals post (2128916731691429914) rounded the leader to 43.6%. Wire only, no new column.
- Dense Qwen4-27B: no action, as requested (Transformers support only, no public weights).
- Not pushed, deployed, rebuilt or restarted. z9, scripts/__pycache__/ and *.bak-20261127 untouched. Daily-scrape as-of bumps were stashed before the edit and will be popped after the commit. Scratch dir /tmp/ridge-dec4 was on the box, not Frank.

## 2026-12-05: ModelWatch Dec 5 leads

- Verified ModelWatch's 5 December leads against primary sources and shipped one local commit, no push, no deploy. ridge.service and nginx untouched. Left untracked z9, scripts/__pycache__/ and *.bak-20261127 unstaged. Daily-scrape as-of bumps (plus a scrape-added GLM-5.4 AA 42 value that was not part of this pass) were stashed before the edit and will be popped after the commit.
- MiniMax M4 AA fill: live model page https://artificialanalysis.ai/models/minimax-m4 shows Intelligence Index 47, #41 of 99, cost per task $1.74, list $0.80 / $3.10, cache discount 94%, default effort max, 1M context, proprietary. The 5 December 07:30 ET scrape (logs/briefing-pull.json, asOf 2026-12-05, scrapedAt 2026-12-05T12:30:05Z) gives unrounded 46.698... displayed as 47 for MiniMax-M4, and 46.554... displayed as 47 for Kimi K3.1 Pro. Official AA post https://x.com/ArtificialAnlys/status/2128949346867843393 (4 Dec, 3:27 PM ET) matches: 47 at max, 2.74T / 66B active, closed weights at launch, $1.74 vs $3.68 per task, Terminal-Bench 4.1 56% and AA-Omniscience 16 called out in the post. Those last two are not Ridge columns; Vals Terminal-Bench 4.0 stays 44.95. Added score (asOf 2026-12-04, note: best effort/variant: max), updated the row summary, added wire aa-minimax-m4-1204, and pointed the 3 December release wire at the fill. Moved SNAPSHOT_DATE and the llms.txt snapshot line from 3 December to 4 December so the new score date is not after the board asOf; this is not a full daily-scrape date pass.
- Step 5 formal release: already on the board. Row step-5 (commit 1800979, 30 Nov) has AA Intelligence Index v5.0 40, official docs price $1.00 / $2.70 (cached $0.10), 1M context, text/image/video in, proprietary, released 2026-11-30 when the API went up. The 5 December scrape still has unrounded 40.399... displayed as 40. Official news https://www.stepfun.com/news/step-5 (1 Dec) confirms the formal launch and the 40 vs Preview 29 scores; platform docs https://platform.stepfun.ai/docs/en/guides/models/step-5 and pricing https://platform.stepfun.ai/docs/en/guides/pricing/details still match the row. AA page https://artificialanalysis.ai/models/step-5 still shows 40, #59 of 99, $1.00 / $2.70, $1.48 per task, 600B parameters. No new row, no score change, no second release wire (stepfun-step-5-release-1130 already covers the API publish and AA 40). Did not add a 600B / 27B size to the GA row: StepFun's 1 December post says it continues the Preview architecture but does not itself state a parameter count, which is the same reason the Nov 30 row left size off. AA's Terminal-Bench 4.1 44.4% and FrontierCode-AA 2.0 25.1% are Index components on AA's page, not vendor-only figures, and still not Ridge columns. Not on /small (well above 20B).
- GPT-6.3 Astra: no action. Unconfirmed gray test, not in OpenAI release notes.

## 2026-12-07: Half-week news pass; Ling-3.2-flash row; GLM-5.4 AA fill

- Includes the 7 Dec 07:30 daily scrape (snapshot 2026-12-07, desk isFresh, small/voice asOf, GLM-5.4 AA 42 fill, /voice refreshed to AA's current S2S values: Phonic 1.1 90.1, Phonic 1 88.9, Grok Voice 3.0 85.5, Gemini 4 Live 84.7). AA's S2S page now says the Arena component uses an Elo frozen at first eligibility; no dated AA note found, so no wire. Committed with this pass.
- New row ling-3.2-flash (inclusionai, proprietary, ga, released 2026-11-05 per Ant Ling changelog v2.0.6: 560B / 25B active, 1M context, image/text/video in, OpenAI- and Anthropic-compatible API, two free weeks). Pricing null (no lasting price published). AA Intelligence Index v5.0 33 (32.66, https://artificialanalysis.ai/models/ling-3-2-flash, changelog 5 Dec; AA lists proprietary, no public API). Other boards blank. Matcher: SNAPSHOT_GATES ling-3.2-flash requires a Ling 3.2 flash label; NAME_EXCLUDES drops sante/air/3.1/3.0/1019. BOARD_WATCH, known_extra and Ling32FlashMatcherTest added. Dry-run: only the asOf/source on the new row.
- GLM-5.4: AA 42 at max (https://artificialanalysis.ai/models/glm-5-4, 54th of 99, $5.08 per task, changelog 3 Dec) came in via the scrape; summary updated with that and Bedrock GA (4 Dec). Gemini 4 Argon summary notes the 1 Dec deprecation (AI Studio removal 15 Dec, API routes to Carbon).
- Wires: aa-ling-3.2-flash-1205, anthropic-openai-cryptography-1205, metr-perplexity-trend-break-1205, anthropic-kaplan-pacing-loss-1204, techcrunch-apollo-openai-access-1204, aws-bedrock-glm-5.4-1204, aa-glm-5.4-1203, openai-how-we-measure-alignment-1203, deepseek-systemic-risk-policy-1203 (Yicai Global; the DeepSeek PDF on fe-static.deepseek.com returned 403 from the box), google-gemini-4-argon-deprecation-1201. zai-glm-5.4-api-1202 and ant-ling-3-2-flash-1105 no longer say there is no AA score or row.
- Desk halfweek-opinion-1207. Stars: all held. Grok Build on Frank still not signed in (logs/news-pass-grok-20261207.txt, grok 1.0.46, same sha256 as 3 Dec). No login attempted. Cited reactions (Meinke, Chen, Nightingale, Roon via TechCrunch) are about evaluator access, not model quality.
- Skipped: Vals Index update 3 Dec (not a Ridge column), Gemini 4 Neon in Search AI Mode and Gemini API SSD caching (product), Xing4.1-Preview (TokenPost only), Juice-1 (vendor-only), Black Falcon / Wan 4.0 (rumor, video), Crashtral / Clipstral / MedGemma 2 / CellGemma / Chronos-3 / Sico-GUI (off-lane), MiniMax M4 cyber-restriction claims via The Decoder (vendor claims), Apple CoRe and IBM steering paper (research, no board).
- Checks: check:data 0 errors (1 old warning), typecheck clean, apply-briefing-staging_test 19 OK, briefing_lab_test OK, node tests 195/211 with the same 16 template failures as baseline, app-data/auth tests 45/45, brand-check clean.
- Left untracked z9, scripts/__pycache__/ and *.bak-20261127 alone; stash@{0} (5 Dec) untouched.

## 2026-12-08: ModelWatch Dec 8 leads; Muse Ember 1.1 row; Ling-3.2-flash open weights

- Local commit only, no push, no deploy. ridge.service and nginx untouched. Untracked z9, scripts/__pycache__/ and *.bak-20261127 untouched. Unrelated daily-scrape as-of bumps (snapshot/score/board asOf to 8 Dec in catalog, llms, desk, small, voice) were stashed as stash@{0} before the edit and popped after the commit.
- Muse Ember 1.1: new row muse-ember-1.1 (meta, proprietary, ga, released 2026-12-08), placed after muse-ember. Convention "New versions = new ids"; there is no superseded status, so the 1.0 row muse-ember is kept unchanged. Meta blog https://research.meta.ai/blog/muse-ember-1-1 (8 Dec): API id muse-ember-1.1 on Muse Code and Meta Model API, also Google Cloud, Cloudflare, Oracle, OpenCode, OpenRouter, Vercel, Box; free through 15 Dec, then $0.07 / $0.35, no long-context premium. Dev blog https://dev.meta.ai/resources/blog/build-with-muse-ember-1-1: cached input $0.002, free until 11:59pm PST 15 Dec. AA https://artificialanalysis.ai/models/muse-ember-1-1: Intelligence Index v5.0.2 41 (Max), unrounded 40.761, $0.0773 per Index task, 1M context, proprietary. Meta chart shows 40.8. Vals TB 4.0 https://www.vals.ai/benchmarks/terminal-bench-4 (as of 7 Dec): "Ember 1.1" 45.96%, #19 of 73 rows (Muse Ember 39.39%, #24). Arena+ (openlm.ai/chatbot-arena) lists no Ember 1.1. Scores added: AA 41 and TB4 45.96. Meta's Agent Arena 1,125, Arena-3D 1,690 and Vals Index 61.7 are prose only.
- Matcher: new row has version tokens, so bare "Muse Ember" cannot land on it; added SNAPSHOT_GATES muse-ember-1.1 requiring an "ember 1.1" tag. Added NAME_EXCLUDES muse-ember for 1.1 names. AA slug muse-ember-1-1 is mapped to muse-ember-1.1 in score_confidence (version tokens split "1-1"). Tests added in apply-briefing-staging_test.py. Pre-existing: Vals' unrelated "Ember-1" (Fireworks) contain-matches muse-ember at 92; not changed.
- Ling-3.2-flash: HF inclusionAI/Ling-3.2-flash is public, ungated; README front matter "license: mit" and tag license:mit; repo createdAt 2026-12-07T02:55:30Z (6 Dec, 9:55 PM ET). Card: 560B total / 25B active, 1M context; HF safetensors total 572,572,234,288. Row license proprietary -> open-weight; summary updated. Pricing still blank. DeepSWE 72.1% is Ant's claim, wire prose only. Stale "weights are not out" in the 5 Dec wire aa-ling-3.2-flash-1205 left as dated history.
- Wires: meta-muse-ember-1.1-1208, inclusionai-ling-3.2-flash-weights-1207. changelog.ts 8 Dec entry. llms.txt: new 8 Dec line, 7 Dec update line, 5 Dec Ling line license wording updated.
- Skipped: none of the two leads. GPT-6.3 Astra not in this lead set.

## 2026-12-10: Half-week news pass; Nanbeige4.3-3B leads /small; GLM-5.4 Vals TB4 fill

- Includes the 10 Dec 07:30 daily scrape (snapshot 2026-12-10, desk isFresh, small/voice asOf, TB4 ranks renumbered to "of 74"), committed with this pass. Two scrape side effects were undone before commit:
  - terminal-bench-4 qwen-3.8-max 34.34 -> 38.89 came from Vals' separate "Qwen 3.8 Max 0902" row (#28 of 74). Vals still lists plain "Qwen 3.8 Max" at 34.34% (#32 of 74). Restored 34.34, rank note #32 of 74. The matcher has no gate for 0902, so the next daily run will likely reapply it; a SNAPSHOT/NAME_EXCLUDES gate for 0902 is still to do.
  - Harvey LAB-AA notes lost their "; X% before the hallucination gate" segments (the pull had 0 of 49 rows with ungatedAllPass, so rows came from the HTML table), and four Claude rows picked up "max with fallback". AA's page data still carries ungatedAverageAllPass (Argon 0.2083, Fable 5.1 0.1444). Restored the committed Harvey notes, kept asOf 2026-12-10. Scraper fix still to do.
- AA Cyber Index scrape parsed 0 models again; cyber board asOf stays 2026-12-08.
- /small: Nanbeige4.3-3B added to scripts/small-models.py REGISTRY (HF Nanbeige/Nanbeige4.3-3B safetensors 4,169,800,704 BF16, Apache 2.0, public, repo created 2026-12-08T01:40Z = 7 Dec 8:40 PM ET). AA 14.89 displayed 15 (article 9 Dec). Regenerated small.ts: 9 scored, leader Nanbeige4.3-3B 14.89 over MiniCPM5-15B-A2.5B 10.85. Granite 4.2 8B and 3B still unscored (pre-existing).
- GLM-5.4: Vals TB4 41.92 (#23 of 74) from the scrape, confirmed on the live Vals TB4 page (updated 12/8/2026) and Vals model page. Row summary updated.
- Wires: aa-nanbeige4.3-3b-1209, vals-minimax-m4-safety-1209 (Vals blog 9 Dec), vals-glm-5.4-terminal-bench-4-1208. Desk halfweek-opinion-1210. changelog 10 Dec entry, llms.txt three lines.
- Stars: all held. Public chatter pulled with the built-in x namespace (no Grok Build): 20 posts since 8 Dec on Fable 5.2 / GPT-6.2 Astra / Gemini 4 Neon. Mostly usage-limit complaints about OpenAI and rumors about GPT-6.3 / Gemini 4 Krypton / Opus 5.6; no clear quality-sentiment shift.
- Skipped: AA Safety Index update for Muse Wonder / Ember 1.1 (9 Dec, scores only in an image); Solar Mini 4.5 AA 24 (Upstage, no Ridge row); Vals SalesBench; Google Gemini agent third-party models; Anthropic async tools; Nano Banana 3 (image); rumor pile (GPT-6.3, Gemini 4 Krypton).
- Left untracked z9, scripts/__pycache__/ and *.bak-20261127 alone.

## 2026-12-12: ModelWatch Dec 11 leads; GPT-6.3 Astra row; Inkling 2 Mini Base weights

- Local commit only, no push, no deploy. ridge.service and nginx untouched. Untracked z9, scripts/__pycache__/ and *.bak-20261127 untouched. Unrelated 12 Dec daily-scrape changes (snapshot/board/score asOf to 12 Dec, Harvey rank notes out of 50, Ling-3.2-flash Arena+ 1494 insert, /voice value refresh) were stashed as stash@{0} before the edit and popped after the commit. Older stash@{1} (5 Dec) untouched.
- GPT-6.3 Astra: new row gpt-6.3-astra (openai, proprietary, ga, released 2026-12-11), placed before gpt-6.2-astra, which is kept. OpenAI docs https://developers.openai.com/api/docs/models/gpt-6.3-astra: input text, image, audio; video understanding tool; effort low to max plus Persistent reasoning; 1,050,000 context;  / 0, cached bash.40; over 272K input 6 / bash.80 / 0. AA https://artificialanalysis.ai/models/gpt-6-3-astra: Intelligence Index v5.0.2 64 (Max), unrounded 64.030, #2 of 111; leaderboard Fable 5.2 65, GPT-6.3 Astra 64, Gemini 4 Neon 62; .13 per task vs 6.54. AA marks GPT-6.2 Astra deprecated (62, #5 of 111). Vals TB 4.0 https://www.vals.ai/benchmarks/terminal-bench-4 (updated 12/9/2026): GPT-6.3 Astra 68.69%, #1 of 75 (Vals page says as of December 9, before the public launch). Harvey LAB-AA https://artificialanalysis.ai/evaluations/harvey-lab-aa: GPT-6.3 Astra (Max) 17.5%, #2 of 50, behind Astra for Law 6.2 (20.8%), ahead of GPT-6.2 Astra (Max) 15.0%. Arena+ (openlm.ai) and CursorBench list no GPT-6.3. AA Cyber scrape still parses 0 models. Scores added: AA 64, TB4 68.69, Harvey 17.5. OpenAI table figures (Vals Index v2.3 71.7%, TB 4.1 67.3%, Code Migration 89.6%) are prose only. Best for Agents & terminal and Legal agent now derive to GPT-6.3 Astra.
- Matcher: before the row, 6.3 names matched nothing. Added SNAPSHOT_GATES gpt-6.3-astra requiring a 6.3 tag; gpt-6-astra gate now also rejects 6.2/6.3 with space or underscore separators. Hyphen slugs gpt-6-3-astra / gpt-6-2-astra are mapped to the dotted ids (version tokens split "6-3"). Tests added in apply-briefing-staging_test.py. briefing.py BOARD_WATCH adds gpt-6.3-astra. Dry-run apply: 6.3 AA and TB4 rows accepted for gpt-6.3-astra, 6.2 and GPT-6 Astra rows stay on their rows; the only material changes are pre-existing (Ling-3.2-flash Arena+ insert, Qwen 3.8 Max 0902).
- Inkling 2 Mini Base: HF thinkingmachines/Inkling-2-Mini-Base, card license apache-2.0, released 11 December, base checkpoint before post-training. Same license as the Inkling 2 Mini row, so row unchanged; wire only.
- Wires: openai-gpt-6.3-astra-1211, thinkingmachines-inkling-2-mini-base-1211. changelog 12 Dec entry. llms.txt two lines. No desk piece (AA #2; the wire covers the TB4 lead).
- Skipped: Reflection Beam 2.0 pre-RL checkpoint (not released).
- Checks: check:data 0 errors; 3 warnings before stash restore (standing trump-ai-guardrails-0914 plus TB4/Harvey score dated 12 Dec after board asOf 10 Dec, which clears once the stashed 12 Dec board dates return). Typecheck clean. apply-briefing-staging_test 24 OK, briefing_lab_test OK.

## 2026-12-13: ModelWatch Dec 13 lead; Nex N3-Flash-Preview row

- Local commit only, no push, no deploy. ridge.service and nginx untouched. Untracked z9, scripts/__pycache__/ and *.bak-20261127 untouched. Unrelated 13 Dec daily-scrape changes (snapshot and score asOf to 13 Dec, TB4/Harvey rank notes, Ling-3.2-flash and GPT-6.3 Astra Arena+ inserts, Qwen 3.8 Max TB4 38.89 from the 0902 row, /voice refresh) were stashed as "WIP unrelated 13 Dec daily-scrape changes (nex task)" before the edit and popped after the commit. Older stash (Sept) untouched.
- Verified AA https://artificialanalysis.ai/models/nex-n3-flash-preview (13 Dec): Nex N3-Flash-Preview (max), creator Shanghai Innovation Institute (slug sii), proprietary, weights not available, Intelligence Index v5.0.2 30 (30.321 unrounded), #100 of 187, released 11 December 2026 per AA, 1M context (1,048,576), no price (all price fields null), 137k output tokens per Index task. AA lists 266B total / 13B active for the preview itself. The 13 Dec 07:30 pull has "Nex N3-Flash-Preview" 30.0 on aa_index only.
- New row nex-n3-flash-preview (lab sii, new lab "Shanghai Innovation Institute"; types, LABS, colors, profiles), proprietary, preview, released 2026-12-11, context 1,048,576 from AA, pricing null. Score AA 30. Name follows AA. No earlier Nex row exists; Nex-N2.6 is wire-only (nex-agi-nex-n2.6-1110).
- Matcher: NAME_EXCLUDES nex-n3-flash-preview rejects base, Phase3, 266B and Nex-N2 names. AA names and slug match exactly. Tests added (NexN3FlashPreviewMatcherTest). briefing.py BOARD_WATCH adds the row.
- Base weights: HF nex-agi/Nex-N3-266B-Base card license apache-2.0, 265.4B total / 13.8B active, 15.8T tokens, 1,048,576 context. SII page dated 2026.12.08. Wire sii-nex-n3-1208 covers the open base and the preview score. changelog 13 Dec entry. llms.txt one line.
- Skipped: Aleph Alpha Bienenelfe-Mini (no independent score), Ai2 Olmo preview (not released).
- Follow-up: the dry-run apply showed SWE-bench "Gemini 3 Flash Preview" matching nex-n3-flash-preview (contains, 91) and proposing a SWE insert of 75. Added a SNAPSHOT_GATES entry for nex-n3-flash-preview requiring "nex" in the scraped name, plus test cases for Gemini 3 Flash Preview and Gemini 3 Flash. Dry-run after: AA Nex N3-Flash-Preview accepted exactly, no Nex insert from other names; remaining material changes are the scrape-owned Arena+ inserts for GPT-6.3 Astra and Ling-3.2-flash (already in the unstaged 13 Dec scrape) plus the pre-existing Qwen 3.8 Max 0902 TB4 item.

## 2026-12-14: half-week routine review before push

- Routine committed 7a2872b locally; its push from Frank failed (no GitHub credentials). Reviewed before pushing.
- Verified: GPT-6.3 Astra Arena+ 1538 level with Claude Fable 5.2, Ling-3.2-flash Arena+ 1494 (openlm.ai). GPT-6.3 Astra AA-Robotics v0.1 96 from AA post 2131542968603668871 (96, 17 points above GPT-6.2 Astra 79).
- Undone scrape side effects: Qwen 3.8 Max Vals TB4 38.89 came from the separate "Qwen 3.8 Max 0902" row; Vals lists plain Qwen 3.8 Max at 34.343, #32. Restored 34.34, #32 of 75. Harvey LAB-AA notes had again lost their ungated figures and four Claude rows said "max with fallback"; restored, keeping the of-50 ranks and asOf 2026-12-14.
- AA-Robotics now has 11 scores; rank notes still said "of 10". Re-ranked out of 11 (GPT-6.3 Astra #1, GPT-6.2 Astra #2, Sol #3, Fable 5.2 #4).
- Changelog and llms.txt 14 Dec lines corrected to drop the Qwen 38.89 claim.
- Checks: check:data 0 errors, 1 standing warning; typecheck clean.


## 2026-12-14: ModelWatch Dec 14 leads; DeepSeek-V4.1-Flash-1214 wire; Fish Audio Realtime1-Mini on /voice

- Pushed via the Pi after the commit. ridge.service and nginx untouched. Untracked z9, scripts/__pycache__/ and *.bak-20261127 untouched. No unstaged daily-scrape changes were present, so nothing was stashed; stash@{0} (5 Dec, "WIP unrelated catalog SNAPSHOT asOf + llms") untouched.
- DeepSeek-V4.1-Flash-1214: DeepSeek news https://api-docs.deepseek.com/news/news261214/ (2026/12/14) says V4.1 Flash was updated to V4.1-Flash-1214, live on Web, App and API with API calls unchanged, stronger agentic and long-horizon computer use, faster via parallel tool calls, and open on Hugging Face and ModelScope. HF deepseek-ai/DeepSeek-V4.1-Flash-1214: public, card license mit, 1M context (context_window), image-text-to-text; the card states no parameter count; safetensors total 763,205,315,794 (mixed F8/I8/BF16/F32). Repo created 2026-12-12. No independent 1214 score: AA model page /models/deepseek-v4-1-flash-1214 is 404 and the AA models leaderboard lists only DeepSeek V4.1 Flash 1017; Vals TB4 lists DeepSeek V4.1 Flash and DeepSeek V4.1 Flash 1017 only; openlm.ai Arena+ lists DeepSeek-V4.1-Flash only. Wire only (deepseek-v4.1-flash-1214); row deepseek-v4.1-flash unchanged. DeepSeek card figures (TB 4.1 61.1 vs 1017 39.2) and its DeepSWE v1.1 claim are prose only, labelled as DeepSeek's claims. Arena Agent Arena is not a Ridge column.
- Matcher: the 1017 SNAPSHOT_GATES entry already rejects 1214 names, but the gate reads name plus variant hint, so "DeepSeek V4.1 Flash 1214" with a hint mentioning 1017 matched deepseek-v4.1-flash (contains, 90). Added NAME_EXCLUDES deepseek-v4.1-flash rejecting 1214, checked before the gate. Tests: DeepSeek1214MatcherTest (6 names x 3 hints stay off the row; 1017 names still land). Pre-existing, not changed: match_model strips a bare trailing "1017" as a date, so "DeepSeek V4.1 Flash 1017" with no hint matches nothing (the apply loop passes the row note as hint).
- Fish Audio Realtime1-Mini: Fish blog https://fish.audio/blog/fish-audio-realtime1-mini/ (14 Dec) open-sources it, 35B-A3B Thinker plus ATD turn detection, and reports 84.9 on AA S2S v2.1, #5 of 23, first open weights, $1.20/hr. AA https://artificialanalysis.ai/speech-to-speech table lists Fish Audio Realtime1-Mini: Index 85, Speech Reasoning 99.7%, Conversational Dynamics -, Agentic -, Arena Elo 1008, Task Success 82.6%, TTFA 1.45, $1.20 per hour of input audio. Fifth of 23 with an Index. Added by running scripts/voice-s2s.py (no hand edit); the only voice.ts change is the new row, VOICE_AS_OF stays 2026-12-14. Wire aa-fish-audio-realtime1-mini-1214.
- changelog 14 Dec entry: two items added. llms.txt: one News line.
- Skipped: Alibaba HappyWan (video, off-lane). OpenAI "Dive in" teaser (not released).
- Checks: check:data 0 errors, 1 standing warning (trump-ai-guardrails-0914); typecheck clean; apply-briefing-staging_test 28 OK; briefing_lab_test OK.

## 2026-12-15: Scrape fix for Qwen 3.8 Max 0902 and Harvey LAB-AA notes

- Approved by Colton on 15 Dec (relayed by Mecha). Code and tests only; no data change in this commit. ridge.service and nginx untouched. Untracked z9, scripts/__pycache__/ and *.bak-20261127 untouched. The unstaged 15 Dec daily-scrape changes (asOf bumps to 15 Dec plus the Qwen 0902, Harvey and AA-Robotics scrape regressions) were left in place, not stashed, because ridge-deploy rebuilds when src/ or public/ change; stash@{0} untouched.
- Qwen 3.8 Max TB4: match_model strips a trailing 4-digit date, so Vals' "Qwen 3.8 Max 0902" (38.889, #29 of 75) matched plain qwen-3.8-max and, scoring higher, overwrote 34.34. Added a general dated-snapshot check (dated_snapshot_mismatch): a scraped name ending in an MMDD tag (space, hyphen, underscore or parentheses) does not land on a catalog row unless that row's id, name or aliases carry the same tag (the 1017 and 1019 snapshot rows) or the row is listed in DATED_LISTING_OK. DATED_LISTING_OK allows 0813 for deepseek-v4-pro, because AA and Vals list DeepSeek V4 Pro as "DeepSeek V4 Pro 0813" (SWE 96.4, TB4 14.14, AA 23). Not made fully general without that exception, since a blanket rule would drop those DeepSeek rows. Checked in match_model and again in the apply loop.
- Harvey LAB-AA: AA changed its page data. The chart objects used to be "harveyLab" plus "harveyLabBreakdown"; they are now flat objects with the gated rate in "score" and ungatedAverageAllPass beside it. The old parser found no objects, so every row came from the HTML table, which has no ungated figure and labels Anthropic rows "Max, Default Fallback". parse_aa_lab now reads the flat objects when the old ones are absent. _lab_variant drops a trailing ", Default Fallback", so those rows read "max" again.
- Harvey LAB-AA, GLM-5.3: AA's chart objects no longer include GLM-5.3, only the table does, so its ungated figure is not on the page. The apply step now keeps an ungated segment already on a Harvey note when the scraped row has none.
- Dry run on copies of HEAD in /tmp (fresh scrape 15 Dec about 21:32 ET, then apply). Before: Qwen 3.8 Max TB4 34.34 -> 38.89 (#29 of 75); 23 Harvey notes lost their ungated figure; Claude Fable 5.1, Fable 5.2, Opus 5.5 and Sonnet 5.5 read "max with fallback". After: Qwen stays 34.34 from plain "Qwen 3.8 Max"; all 23 ungated figures kept, GLM-5.3's 13.9% carried over; no "with fallback".
- Other note diffs in the fixed dry run, not committed: Qwen 3.8 Max TB4 rank note #32 of 75 -> #33 of 75 (Vals now ranks plain Qwen 3.8 Max #33); Claude Fable 5.1 Harvey 1.32 -> 1.33 (AA's unrounded 1.325, half-up, as the notes read before 14 Dec); GPT-6.3 Astra Harvey gains "17.5% before the hallucination gate" from AA's ungated figure; the known AA-Robotics catalog-only re-rank still rewrites GPT-6.2 Astra's "#1 of 10 on 17 November" to "#2 of 11 on 17 November".
- Tests: apply-briefing-staging_test 33 OK (was 28; added DatedSnapshotMatcherTest and HarveyUngatedCarryTest); briefing_lab_test 9 OK (was 5; added FlatHarveyPageTest). The new tests fail against the old code. check:data 0 errors, 1 standing warning (trump-ai-guardrails-0914); typecheck clean.
## 2026-12-17: half-week news pass; DeepSeek V4.1 Flash 1214 row

- Local commits only, no push, no deploy. ridge.service and nginx untouched. Untracked z9, scripts/__pycache__/ and *.bak-20261127 untouched. The 17 Dec 07:30 scrape (as-of dates only, 0 value changes, /voice refresh with Gemini Live Duplex 1 (Medium) 91 at #1, small-model candidate note) was committed on its own as 48e444e before the edit.
- Verified on https://artificialanalysis.ai/leaderboards/models (17 Dec): DeepSeek V4.1 Flash 1214 Max, Intelligence Index 41 (40.64 unrounded in the 07:30 pull), $0.86 per Index task, 1M context. DeepSeek pricing page: deepseek-flash now serves DeepSeek-V4.1-Flash-1214, $0.30 / $1.20 peak, 1M context, 384K max output. AA X post 16 Dec: Coding Agent Index 49, 552B / 16B active.
- New row deepseek-v4.1-flash-1214 with AA 41 only. Matcher: match_model now appends a stripped trailing MMDD tag to the variant hint, so snapshot gates and name excludes in score_confidence see it. Before this, "DeepSeek V4.1 Flash 1017" scored 0 on the 1017 row because the gate only saw the stripped name. Mapping every name in the 17 Dec pull before and after: only "DeepSeek V4.1 Flash 1017" (now deepseek-v4.1-flash) and "DeepSeek V4.1 Flash 1214" (now deepseek-v4.1-flash-1214) changed. New gate (1214) and exclude (1017) for the 1214 row; tests added. The AA-style slug deepseek-v4-1-flash-1214 still does not match (hyphen version), same as other hyphen slugs; AA's display name does.
- Wires: aa-deepseek-v4.1-flash-1214-1216, aa-gemini-live-duplex-1-1216, arena-gpt-6.3-astra-text-3d-1216 (Arena Text 1549 is Arena, not the Arena+ column, which stays 1538), google-gemini-titanium-1216 (vendor claims only). No desk piece. Stars unchanged: Grok Build on Frank is still signed out (no ~/.grok/auth.json), so no X sentiment read.
- Skipped: Muse Video 2 / Muse Image 2 (media, not LLM board), Seed-2.2-turbo Code Arena WebDev 1672 (no row), Arena API launch, Perplexity Hydra 1 Flash on Vals Legal Research Bench v2, Gemma 4 12B small candidate (AA 3.43; left as the scrape's note).
- Tests: apply-briefing-staging_test 35 OK (was 33); briefing_lab_test OK. check:data 0 errors, 1 standing warning; typecheck clean.

## 2026-12-17: half-week routine review before push

- Reviewed local 48e444e (scrape) and e95371e (news). Qwen 3.8 Max TB4 stayed 34.34, all Harvey ungated figures kept (GLM-5.3 13.9%), no "max with fallback".
- Qwen 3.8 Max TB4 rank note moved from #32 to #33 of 75, matching Vals. Claude Fable 5.1 Harvey note 1.32 to 1.33 (AA 1.325 rounded half-up). GPT-6.3 Astra Harvey note gained its 17.5% ungated figure.
- Restored the GPT-6.2 Astra AA-Robotics note to "#1 of 10 on 17 November, now #2 of 11"; the known re-rank bug had rewritten it again.

## 2026-12-17: ModelWatch Dec 17 leads; Mistral 5 Nano and Flash wire; Muse Realtime Voice on /voice

- Mistral 5 Nano and Mistral 5 Flash (Mistral AI with NVIDIA, 17 Dec, open-weight previews; HF mistralai/NemoChonk-Nano-95B-A7B-Preview and mistralai/NemoChonk-Flash-422B-A24B-Preview, license mistral-5-ecosystem-open-weight-license). Checked 17 Dec: no Mistral 5 or NemoChonk name on https://artificialanalysis.ai/leaderboards/models (AA model pages /models/mistral-5-nano and /models/mistral-5-flash return 404), AA Cyber Index, Harvey LAB-AA, AA-Robotics, https://www.vals.ai/benchmarks/terminal-bench-4, https://openlm.ai/chatbot-arena/ or CursorBench. No row. Wire mistral-5-nano-flash-1217 with Mistral's 40.4 AA Intelligence Index figure for Flash labelled as a claim. Not /small (95B and 422B total).
- Meta Muse Realtime Voice: AA https://artificialanalysis.ai/speech-to-speech table lists it at Index 87, Speech Reasoning 98.4%, Conversational Dynamics 94.3%, Agentic -, Arena Elo 1059, Task Success 82.7%, TTFA 0.88, $1.41 per hour. Sixth of 26 with an Index, tied at 87 with Gemini 4 Live (High). Added to voice.ts by hand in the script's sort position, copying the cells from a dry run of scripts/voice-s2s.py in a temp copy; the live AA table also moved Arena Elo by 1 to 4 points on about 15 other rows, left for the next scrape. Wire aa-muse-realtime-voice-1217, changelog, llms.txt.
- Backups of edited files: /tmp/ridge-1217-leads-bak on Frank.

## 2026-12-18: AA Index v5.1 hold and version guard; AA-Robotics historical rank fix; Gemini Helium and Mistral 5 Flash/Nano rows; Inkling Interaction on /voice

- AA moved its live Intelligence Index from v5.0.2 to v5.1 on 18 December (FrontierPhysics replaces CritPt v2 Hard Subset, AutomationBench-AA 1.5, GDP.pdf v1.1; AA says scores are not directly comparable with v5.0.2). AA's live board and model pages give no v5.1 score for 20 of the 51 ledger rows with an AA score (including GPT-6.2 Astra, Gemini 4 Argon, Claude Fable 5.1, Gemini 4's older rows). The v5.0 to v5.1 column cutover is held for Colton's decision. Ridge's AA column stays on v5.0.
- Version guard: scripts/briefing.py records AA's live Index version (from the evaluation name in AA's leaderboard page data) as aa_index_version in logs/briefing-pull.json. scripts/apply-briefing-staging.py skips the whole aa-intelligence bucket, updates and inserts, when that version is a different series from the aa-intelligence board label (v5.0.1 and v5.0.2 count as v5.0) or is missing, and logs "aa-intelligence SKIPPED (version guard)". Tests cover v5.1 blocked, missing blocked, v5.0.x passing, and briefing reading the label.
- AA-Robotics: the catalog-only rank refresh replaced the first "#N of M" in a note, which rewrote the historical "#1 of 10 on 17 November" on GPT-6.2 Astra. It now refreshes only "now #N of M" when present and skips a rank followed by " on <day> <Month>". The 18 December 7:30 AM scrape had put the bad wording live (ridge-deploy builds the working tree); restored before this commit. Test proves "#1 of 10 on 17 November, now #2 of 11" stays intact.
- Simulated apply with a v5.1 pull: AA column skipped, catalog unchanged.
- New row gemini-helium (Google DeepMind, released 18 December, successor to Gemini 4 Hydrogen, 1M context, $1.50 / $7.50, proprietary, ga). CursorBench 4.1 57.4 (Extra High, best published). AA blank (AA v5.1 55 xhigh / 50 high, not comparable with v5.0). Wire google-gemini-helium-1218.
- New rows mistral-5-flash (422B / 24B active) and mistral-5-nano (95B / 7B active), open-weight previews, Mistral 5 Ecosystem Open-Weight License. AA Cyber Index 65 (65.04 unrounded) and 64 (64.37 unrounded), no tasks declined. AA blank (AA v5.1 37 and 33). Not /small. Wire aa-cyber-mistral-5-flash-nano-1218.
- /voice: 18 December scrape refresh (Arena Preference Elo updates) plus Inkling Interaction (87, 86.77 unrounded) and Inkling Interaction (Inkling 2) (87, 87.24 unrounded). Wire aa-inkling-interaction-1218. GPT-Live-1.2 not on AA S2S; wire openai-gpt-live-1.2-1218 with OpenAI's benchmark claims labelled. Wire aa-intelligence-index-v5.1-1218.
- CursorBench and AA Cyber board asOf moved to 2026-12-18 for the new scores. Changelog and llms.txt updated. No desk piece.
- Left untracked z9, scripts/__pycache__/ and *.bak-20261127 unstaged. ridge.service and nginx untouched.

## 2026-12-19: ModelWatch Dec 19 leads; GPT-Live-1.2 on /voice; Muse Glimmer 1.5 row at AA Cyber 55; INTELLECT-4 and TinkerBench-AA wires

- Morning 7:30 AM scrape check: log line "aa-intelligence SKIPPED (version guard): AA live Intelligence Index is v5.1, Ridge aa-intelligence column is v5.0". All 52 aa-intelligence scores identical to d5e429d. GPT-6.2 Astra AA-Robotics note intact ("#1 of 10 on 17 November, now #2 of 11"). Qwen 3.8 Max TB4 34.34, GLM-5.3 Harvey 13.9% ungated, GPT-6.3 Astra Harvey 17.5% ungated intact. Scrape changes otherwise: as-of dates, Gemini 3.8 Flash Harvey rank note #45 to #49 of 50, /voice refresh with GPT-Live-1.2. small-models step logged rc=1 (no registry model has a published v5 score on live v5.1 AA); small.ts unchanged.
- /voice: kept the 19 December scrape refresh (Arena Preference Elo updates) and GPT-Live-1.2 (Astra, high): Index 88 (88.30 unrounded), #5 of 29 with an Index, highest OpenAI model; Speech Reasoning 97.4%, Conversational Dynamics 93.8%, Agentic blank, Elo 995, Task Success 91.3%, TTFA 1.40 s, $7.50 per hour of input audio. AA data: tau-Voice 89.1%, Speech Agent Arena rank 18. Wire aa-gpt-live-1.2-1219. GPT-Live-1.1, Qwen-Audio-3.1-Live not on AA S2S; SOV-Omni-1-Mini listed without an Index.
- New row muse-glimmer-1.5 (Meta, 18 December, 30B dense multimodal, Apache 2.0, 1M context, no Meta API price). AA Cyber Index 55 (xhigh, 54.76 unrounded), no tasks declined, from the AA Cyber Index page data. AA blank (AA v5.1 31 xhigh). Not on Vals TB 4.0, Arena+, CursorBench, Harvey. Not /small. AA Cyber board asOf 2026-12-19. Wire aa-cyber-muse-glimmer-1.5-1219.
- Wires: prime-intellect-intellect-4-1219 (MIT confirmed on Hugging Face, $0.10 / $0.40 on OpenRouter; vendor benchmark table labelled; no row); tinkerbench-aa-1219 (GPT-6.3 Astra max 30.5, Claude Fable 5.2 max 27.2, Gemini 4 Neon xhigh 23.4; not a Ridge column).
- Skipped: Mistral 5 Flash (Max) on Agent Arena Index (non-Ridge column).
- Changelog 2026-12-19 and llms.txt news line added. check:data 0 errors, 1 standing warning; typecheck clean; apply-briefing-staging_test 44 OK; briefing_lab_test 9 OK.
- Left untracked z9, scripts/__pycache__/ and *.bak-20261127 unstaged. ridge.service and nginx untouched.

## 2026-12-21: half-week news pass; Vals Terminal-Bench 4.1 and Anthropic/OpenAI lab wires

- Local commits only, no push, no deploy. ridge.service and nginx untouched. Untracked z9, scripts/__pycache__/ and *.bak-20261127 untouched.
- Morning 7:30 AM scrape (as-of dates only, 0 value changes, aa-intelligence skipped by v5.1 version guard, /voice unchanged at 29 scored rows) committed on its own first before the news edit.
- Five new wires in src/lib/data/wire.ts: vals-terminal-bench-4.1-1220 (Vals AI archived Terminal-Bench 4.0 and launched 4.1 on 20 Dec; GPT-6.3 Astra 71.72%, Fable 5.2 66.16%, GPT-6.2 Astra 65.66%, Carbon and Kimi K3.1 Pro 64.14%, fresh runs Gemini Helium 46.97% and DeepSeek V4.1 Flash 1214 44.95%; Ridge TB4 column stays on 4.0 pending cutover decision), anthropic-ai-research-safeguards-1218 (next Opus blocks LLM pretraining research; training changes since Fable 5.2 to cap LLM R&D near Opus 5.5), openai-etched-kimi-k3-kernel-1218 (97% of roofline in 28 hours on Etched silicon), openai-human-oversight-research-1218 (Codex design decisions up 16x; 51% researcher quiz accuracy vs 33% baseline), anthropic-flashprove-update-1217 (up to 30x proving throughput, architecture hiding, proof of safeguards).
- Added desk synopsis halfweek-opinion-1221 in src/lib/data/desk.ts.
- Skipped: ByteDance Seed TTS 3.0 on AA Controlled Voice Arena (TTS, off-lane).
- Stars unchanged: Grok Build on Frank is signed out (no ~/.grok/auth.json), so no X sentiment read.

## 2026-12-21: ModelWatch Dec 21 leads; GPT-Ada wire, no row; Voxtral Mini TTS 3.1 skipped

- Wire openai-gpt-ada-1221 (OpenAI, 21 December 2026). Verified: OpenAI Voyager post (first model available through Voyager, partner program for companies and research organizations); system card addendum https://deploymentsafety.openai.com/gpt-ada ("limited, invitation-only preview for a select group of trusted enterprises"; "accepts text, images, and audio as inputs and generates text as output"); Epoch AI https://epoch.ai/models/gpt-ada (ECI 177, #1 of 273; GPT-6.3 Astra 175, Claude Fable 5.2 172, Gemini 4 Neon 171; FrontierMath Erdos 37%, raw 0.368; Tier 4 (v2) 100%; MirrorCode 91%; SpireClimb 77%; Chess Puzzles 92%; Furniture Assembly 93%; SimpleQA Verified 79%). Epoch page does not print 25/68, so the wire gives 37% only. Vals model page lists Vals RSI Index 38.31%, #1 of 32 (not a Ridge column). Checked 21 December: no GPT-Ada on AA leaderboard, Arena+ (openlm.ai), CursorBench, Harvey LAB-AA, AA Cyber Index, AA-Robotics, or the Vals Terminal-Bench 4 board (GPT-Ada appears only in Vals site navigation). No Ridge column score and invitation-only access, so no ledger row.
- Skipped: Mistral Voxtral Mini TTS 3.1 (TTS, off-lane).
- Changelog 2026-12-21 and llms.txt news line added. The earlier 21 December half-week commit 73ff318 added wires and a desk piece but no changelog or llms.txt line.
- Left untracked z9, scripts/__pycache__/ and *.bak-20261127 unstaged. ridge.service and nginx untouched.

### 2026-12-22 - AA v5.1 & Terminal-Bench 4.1 cutover; Claude Opus 5.6 & Sonnet 5.6
- Archived 51 AA Intelligence Index v5.0 scores to aa-intelligence-v5 (frozen at 2026-12-18) and moved live aa-intelligence to AA Intelligence Index v5.1 (38 scored, 32 blank; includes Opus 5.5 at 55 and Sonnet 5.5 at 52 from AA model pages, plus newly scored Gemini Helium 55, Mistral 5 Flash 37, Mistral 5 Nano 33, Muse Glimmer 1.5 31). AA version guard now expects v5.1 (blocking v5.0 and v5.2+). /small stays clearly labelled on AA v5.0 (0 registry models scored on v5.1 yet).
- Archived 55 Vals Terminal-Bench 4.0 scores on terminal-bench-4 (frozen at 2026-12-09, keeping Qwen 3.8 Max at 34.34) and added live terminal-bench-4-1 (38 scored). Updated best.ts, ledger.ts, derived.ts, briefing.py, and apply-briefing-staging.py (tightened terminal-bench-4-1 asOf regex so it cannot cross a closing brace into an archived board).
- Added claude-opus-5.6 (AA v5.1 65 max #1, TB 4.1 67.17 #2/48, CursorBench 4.1 63.9 max #5, Arena+ 1550 #1, Harvey LAB-AA 7.5 low #15/60; $4/$20, 1M context) and claude-sonnet-5.6 (AA v5.1 59 max, TB 4.1 62.63 #9/48, CursorBench 4.1 58.9 max #17, Arena+ 1529, Harvey LAB-AA 8.1 high #13/60; $2/$10, 1M context), plus wire, changelog, methodology, and llms.txt updates.

## 2026-12-22: ModelWatch Dec 22 leads; Kimi K3.2 Flash and SubQ Savant 1.5 rows; GPT-6.2 Cyber and AA-InboxBench wires

- Morning 7:30 AM ET scrape (first daily run after the v5.1 / TB 4.1 cutover 486bb5b): scrape OK, apply OK with no catalog changes. AA pull reported aa_index_version v5.1 and the top of the board was Opus 5.6 65, so the version guard held. Terminal-Bench gates logged terminal-bench-4-1 rows. Guarded notes held: GPT-6.2 Astra AA-Robotics "#1 of 10 on 17 November, now #2 of 11"; GLM-5.3 Harvey 13.9% before the hallucination gate; GPT-6.3 Astra Harvey 17.5 (17.5% before the gate); Qwen 3.8 Max archived terminal-bench-4 34.34 (#33 of 75). Opus 5.6 and Sonnet 5.6 scores unchanged. The only working-tree change was VOICE_AS_OF 2026-12-21 to 2026-12-22 (scores unchanged), committed with this pass. Standing issues, not regressions: AA Cyber Index parse returns 0 models (same every morning since 18 December; apply leaves cyber scores alone) and small-models.py refuses to write because no /small registry model has a v5 score on AA's v5.1 page (/small stays frozen on v5.0). The scrape listed Kimi K3.2 Flash and SubQ Savant 1.5 as unmatched on AA, as expected before their rows existed.
- Added kimi-k3.2-flash (Moonshot AI, 22 December 2026). Verified https://kimi.ai/blog/kimi-k3-2-flash (datePublished 2026-12-22; 1M context, native image and video input; rolling out in Kimi Work, Kimi Code, Kimi.ai and the Kimi app; API access and open weights in the coming weeks; $0.30 / $1.20 per 1M, cached $0.006), AA model page (Proprietary model, default effort max, 1M context) and AA article (43, level with Kimi K3.1 Pro 43 and MiniMax-M4 max 43; weights not yet published, license to be announced). AA v5.1 43 (42.86 unrounded, leaderboard row has no effort label). Not on Vals TB 4.1, Arena+ (openlm.ai), CursorBench 4.1, Harvey LAB-AA, AA Cyber or AA-Robotics on 22 December. License proprietary until weights are published. Wire moonshot-kimi-k3.2-flash-1222.
- Added subq-savant-1.5 (Subquadratic, 21 December 2026). New lab subquadratic registered in types.ts, LABS, colors.ts and LAB_THEME (teal #0F766E; AA uses black). Verified https://subq.ai/ (4M context, list $0.10 / $0.50, cached $0.01, 50% off through 27 December), OpenRouter subquadratic/subq-savant-1.5 (context 4,194,304, released 21 December, discounted $0.05 / $0.25, no Hugging Face id), AA model page (Proprietary model) and AA article (Savant 1.5 (max) 37, level with GLM-5.4 max and Mistral 5 Flash max; Coding Agent Index 51, not a Ridge column). AA v5.1 37 (37.42 unrounded). Not on Vals TB 4.1, Arena+, CursorBench 4.1, Harvey LAB-AA, AA Cyber or AA-Robotics. Status promo with promoPricing $0.05 / $0.25 until 2026-12-27. Wire subquadratic-savant-1.5-1221. Earlier wire subq-savant-1202 covered the first SubQ Savant with no independent score.
- Wire openai-gpt-6.2-cyber-1221. Verified OpenAI post (21 December 2026; available to select Daybreak Red customers, including through Amazon Bedrock; ExploitBench Plus ACE 82.7%, OpenAI's figure) and system card (available through the API and Codex to a limited group of vetted Daybreak Red members). Existing wire openai-gpt-6-2-cyber-bedrock-1201 (1 December, coming to Bedrock) left as is; the new wire references it. No row.
- Wire aa-inboxbench-1222. Verified https://artificialanalysis.ai/evaluations/aa-inboxbench: GPT-6.3 Astra (Max) 60.0% with hard-fail rate 0, Claude Opus 5.6 (Max, Default Fallback) 53.3%, Gemini 4 Neon (Xhigh) 40.0%. The page data lists best variants only, so the reported 40.0% ties for medium-effort variants were not checked and are not stated. No column or row.
- Skipped: Mistral Voxtral 3.1 STT family (speech-to-text, off-lane). Reflection AI Beam 2.0 Base Trusted Access applications (no release or independent score yet). Meta Muse Glimmer 1.5 on the AA Coding Agent Index (not a Ridge column; row already exists). Tencent Hunyuan HY World 3 (3D world model, off-lane).
- Matcher check: "Kimi K3.2 Flash" and "Kimi-K3.2-Flash" map to kimi-k3.2-flash, K3.1 Pro and K3 unchanged, "SubQ Savant 1.5" maps to subq-savant-1.5. Dry-run apply: no catalog changes.
- Changelog 2026-12-22 entry extended; llms.txt News (2026-12-22) line added.
- Left untracked z9, scripts/__pycache__/ and *.bak-20261127 unstaged. ridge.service and nginx untouched.

## 2026-12-23: GLM-5.4 open weights; CursorBench 4.1 fills for GPT-6.3 Astra and GPT-6.2 Astra/Sol; AA Cyber scrape parser fixed

- Morning 7:30 AM ET scrape: scrape OK, apply OK, 173 scores updated, 2 value changes: Vals Terminal-Bench 4.1 Mistral 5 Flash new 46.97 (#20 of 50) and Mistral 5 Nano new 36.36 (#31 of 50), both verified on https://www.vals.ai/benchmarks/terminal-bench-4-1; TB 4.1 rank notes moved from "of 48" to "of 50". AA pull v5.1, live boards AA Intelligence Index v5.1 and Terminal-Bench 4.1. /voice as-of moved to 23 December, scores unchanged. /small still refuses to write (0 registry models on AA v5; frozen on v5.0).
- Morning scrape regressions reverted or fixed: apply rewrote the 12 llms.txt headline lines with em dashes; restored colons and changed build_headline in apply-briefing-staging.py to write ": " (test added). Kimi K3.2 Flash AA note changed from the curated "best listed row; no effort label on AA's row; model page lists default effort max; 42.86 unrounded" to "best effort/variant: max" because AA now labels the row max; left as scraped.
- AA Cyber Index: "only parsed 0 models" every morning since 18 December. Cause: AA's page data dropped the "cyberIndex" field; rows now carry the Index as "score" beside "scoreByEvaluation" and refusal rates in "refusalRateByEvaluation". parse_aa_cyber reads the new schema (old schema still supported), including trusted-access refusal rates. Now parses 26 public rows. Applied: 20 Cyber rows refreshed to 23 December, 0 value changes. GPT-6.2 Astra: AA lists only GPT-6.2 Astra (Medium) 40.76; stored score is 37 (max), so added cyber_lower_effort hold so a lower-effort Cyber row does not replace a stored higher-effort score. Restored curated unrounded notes on Mistral 5 Flash, Mistral 5 Nano and Muse Glimmer 1.5 Cyber rows and made apply keep them when the score is unchanged. Cyber board asOf 2026-12-23. Tests in briefing_lab_test.py.
- GLM-5.4 open weights: HF API shows zai-org/GLM-5.4 public, not gated; LICENSE file is "GLM-5.4 License"; safetensors total 753,985,860,610; Z.ai blog says 750B scale. Existing row glm-5.4 license proprietary -> open-weight, summary updated. No new Ridge-column scores (CursorBench, Harvey, Cyber do not list it). Wire zai-glm-5.4-open-weights-1223. Arena Code WebDev / Agent Arena not added.
- CursorBench 4.1 (https://cursor.com/cursorbench, read 23 December): GPT-6.3 Astra Max 67.7 (#1), GPT-6.2 Astra Max 65.2 (#3), GPT-6.2 Sol Max 57.3 (#24). Filled the three blank cells, updated summaries, board asOf 23 December. Wire cursorbench-gpt-6-astra-1223.
- Skipped: ZONOS3-Small (audio-language TTS/ASR, off-lane; not on AA Speech to Speech table). NVIDIA Nemotron-Labs Dory2.0-4B (secondary 4B research release, vendor-only scores, no AA model page; no wire). Claude Sonnet 5.6 on LMArena Agent Arena (not a Ridge column). OpenRouter retirement: fireworks/ember-1 shows "Retiring January 19, 2027", but Fireworks Ember-1 is not a Ridge row (known mismatch with muse-ember); qwen/qwen3.8-2.4t-a95b has the 2027-01-19 deprecation only on its Fireworks endpoint (Modal and Alibaba endpoints have none, no page banner), so no wire. Off-lane: Kling 4.5 Preview, Seedance 2.6, VIALS-AA v2.
- Pending fills glanced: Kimi K3.1 Pro, Mistral Large 4, MiniMax M4 unchanged on Ridge columns; LongCat-2.5, INTELLECT-4, GPT-Ada have no AA model page or leaderboard row; Fable 5.2 and GPT-6.3 Astra still absent from AA Cyber. No MiniMax M4 official weights repo found on Hugging Face search.
- Changelog 2026-12-23 and llms.txt News (2026-12-23) added.
- Left untracked z9, scripts/__pycache__/ and *.bak-20261127 unstaged. ridge.service and nginx untouched.


## 2026-12-24: half-week news pass; AA v5.1.1, Tencent Hy4.1 flash, Opus 5.6 wires

- Local commit c6acfe0. ridge-deploy rebuilt the working files at 8:57 AM ET, so the Frank app on 127.0.0.1:8098 serves 24 December copy. Not pushed at the time of the routine commit.
- Morning 7:30 AM ET scrape FAILED (curl error 6, could not resolve host) for AA Cyber, Vals Terminal-Bench 4.1, Harvey LAB-AA, AA-Robotics, openlm.ai, AA Index and Vals SWE-bench. Fallback said no grok CLI. Pushover failed the same way (could not resolve api.pushover.net). No scrape commit today. briefing-state date stays 2026-12-23. Pull file still records aa_index_version v5.1 from the previous successful pull.
- Public ridgebench.com: nginx ridge.access.log last entry 7:21:50 AM ET (Uptime Kuma from the Pi at 7:21:38). From the box and from the Pi, https://ridgebench.com/ timed out. Pi can open Frank port 22 but ports 80 and 443 time out. Frank cannot resolve DNS via 192.168.68.91 and outbound HTTPS to 1.1.1.1 timed out. ridge.service and nginx are active on Frank; local nginx on port 80 returns 200. Not restarted.
- Eight wires: aa-intelligence-index-v5.1.1-1224, tencent-hy4.1-flash-1224 (no ledger row), vals-opus-5.6-cyberoffense-effort-1224, aa-gemini-helium-coding-agent-1224, arena-opus-5.6-kimi-k3.2-flash-1223, aa-opus-5.6-healthcare-1223, openai-safety-cases-control-room-1222, anthropic-self-improvement-speed-limit-1221. Desk halfweek-opinion-1224, two paragraphs. Snapshot and isFresh bumped to 2026-12-24. No score edits. Stars unchanged; Grok Build signed out, chatter pass skipped.
- AA v5.1.1 is a patch of the v5.1 series (AA: +0.1 point average, Spearman 0.999). Live column label stays AA Intelligence Index v5.1. The version guard keys on major.minor, so v5.1.1 stays in the v5.1 series.
- llms.txt snapshot line still says 2026-12-23. No changelog entry, same as the 21 December half-week commit.
- Skipped by the run: Mistral Discovery and VIALS-AA v2, to stay at the 8-wire cap.
- Left untracked z9, scripts/__pycache__/ and *.bak-20261127 unstaged. ridge.service and nginx not restarted by Ridge Bot.

## 2026-12-24: ModelWatch Dec 24 leads; AA v5.1.1 score updates for seven models; DeepRSI v1.1 wire

- Verified from the box because Frank is in homelab quarantine (no outbound DNS). AA leaderboard https://artificialanalysis.ai/leaderboards/models is on Intelligence Index v5.1.1. Seven live AA scores changed on rounding: DeepSeek V4.1 Flash 1214 38 to 40 (max, 39.57), Kimi K3.2 Flash 43 to 44 (max, 43.65), Gemini 4 Hydrogen 50 to 51 (xhigh, 50.89), SubQ Savant 1.5 37 to 38 (37.52), Step 5 36 to 37 (36.55), Mistral 5 Nano 33 to 34 (max, 33.52), Ling 3.2 Flash 29 to 30 (29.54). Displayed table integers match. Other 33 live AA scores unchanged, including Opus 5.6 65, Fable 5.2 62, GPT-6.3 Astra 61, Sonnet 5.6 59, Gemini Helium 55, MiniMax-M4 43, Opus 5.5 55 and Sonnet 5.5 52 (5.5 model pages). Column label stays v5.1.
- Kimi K3.2 Flash and SubQ Savant 1.5 summaries updated to the new v5.1 figures. llms.txt headline Gemini 4 Hydrogen 50 to 51. Guarded notes untouched: GPT-6.2 Astra AA-Robotics, GLM-5.3 and GPT-6.3 Astra Harvey, Qwen 3.8 Max archived TB 4.0.
- AA Cyber Index: Opus 5.6, Sonnet 5.6, Fable 5.2 and GPT-6.3 Astra still absent, so those cells stay blank.
- Wire aa-deeprsi-v1.1-1224: DeepRSI v1.1, 13 tasks, up to 48 hours or 3,500 turns, 11 models. Opus 5.6 (max) 1987 Elo, GPT-6.3 Astra (max) 1794, gap 193; AA changelog says Opus 5.6 has the highest score on 7 of 13 tasks. Not a Ridge column, no row.
- Hy4.1 flash: still not on AA Intelligence Index, Vals Terminal-Bench 4.1, Arena+ (openlm.ai), CursorBench 4.1, AA Cyber or Harvey LAB-AA. Stays wire only (wired in c6acfe0).
- Skipped: Agent-Venus 125BA6B and 35BA3B (inclusionAI, open weights, HF repos created 22 December, arXiv 23 December; no independent Ridge-column score, agent fine-tunes, not wired). Drex Max v2.5 (AA Decision Index, off-column). Epoch AI ECI, Arena 3D, AA-3D v2, Vals + TML community alignment evals (not Ridge columns). Seedance 2.6 (video, off-lane).
- Changelog entry added for 24 December. llms.txt Snapshot bumped to 2026-12-24 with a News (2026-12-24) line.
- Checks: check:data 0 errors, 1 standing warning trump-ai-guardrails-0914; typecheck clean; apply-briefing-staging_test 44 OK; briefing_lab_test 17 OK.
- Left untracked z9, scripts/__pycache__/ and *.bak-20261127 unstaged. ridge.service and nginx not restarted.

## 2026-12-25: ModelWatch Dec 25 leads; Ling-3.3-flash row at AA v5.1.1 41; Qwen Audio 3.1 Realtime Flash on /voice

- Verified from the box. Hugging Face inclusionAI/Ling-3.3-flash: repository created 24 December 2026 06:30 UTC (1:30 AM ET); card lists 560B total / 25B active, text, image and video input, 1M token context, MIT. Config max_position_embeddings 1,048,576. Safetensors total 564,465,283,888. AA model page https://artificialanalysis.ai/models/ling-3-3-flash dates the release 25 December 2026, lists MIT, 560B / 25B, 1M context, and says no publicly available API, with no price. AA leaderboard Intelligence Index v5.1.1: Ling 3.3 Flash 41 (41.1037 unrounded), no effort suffix. AA FAQ: top open weights are Kimi K3.1 Pro (Max) 43, Ling 3.3 Flash 41, DeepSeek V4.1 Flash 1214 (Max) 40. Not on Vals Terminal-Bench 4.1, Arena+ (openlm.ai), CursorBench 4.1, Harvey LAB-AA or AA Cyber.
- Added row ling-3.3-flash (lab inclusionai, released 2026-12-24, open-weight, pricing null, context 1,000,000 like Ling-3.2-flash) and AA score 41. Ling-3.2-flash left unchanged. Wire inclusionai-ling-3.3-flash-1224. Matcher gate added so Ling 3.3 names only land on the new row, with tests in apply-briefing-staging_test.py.
- Qwen Audio 3.1 Realtime Flash: AA Speech to Speech table shows Index 85 (84.70 unrounded), Speech Reasoning 98.6%, Conversational Dynamics and Agentic blank, Arena Elo 982, Task Success 90.2%, TTFA 2.09, $0.49 per hour of input audio, Tau-Voice aggregate 0.76. The uncommitted 25 December 07:30 scrape had already added this row with those displayed cells and refreshed Arena Elo. Kept that scrape and committed it. Wire aa-qwen-audio-3.1-realtime-flash-1225. Alibaba Model Studio doc for qwen-audio-3.1-realtime-flash last updated 7 December 2026.
- Skipped: OpenAI GPT-5.6 Sol and Terra retirement in ChatGPT and Codex (23 December; OpenAI says the API is unaffected), so no status change and no wire. Seed ASR 2.5 (non-streaming speech to text, off-lane).
- Bonus check: Hy4.1 flash still absent from AA Intelligence Index v5.1.1. AA Cyber Index still has no Claude Opus 5.6, Claude Sonnet 5.6, Claude Fable 5.2 or GPT-6.3 Astra.
- The scrape added "50.89 unrounded; AA v5.1.1" to the llms.txt headline line for Gemini 4 Hydrogen; restored to "51 (xhigh)".
- Changelog entry added for 25 December. llms.txt Snapshot is 2026-12-25 from the scrape, with a News (2026-12-25) line.
- Guarded notes untouched: GPT-6.2 Astra AA-Robotics, GLM-5.3 and GPT-6.3 Astra Harvey, Qwen 3.8 Max archived TB 4.0.
- Left untracked z9, scripts/__pycache__/ and *.bak-20261127 unstaged. ridge.service and nginx not restarted.

## 2026-12-28: Half-week news; five wires; desk; push was left on Frank

- Commit d5db059 added wires mistral-vibe-harness-coding-agent-1224, google-gemini-helium-for-cyber-1223, google-gemini-cryptanalysis-safeguards-1227, openai-eim-1-goal-drift-1223 and musk-grok-4.8-aa-chart-1227. Catalog score values unchanged. The 28 December scrape moved as-of dates to 28 December. /voice Arena Elo values drifted by a point or two, and Phonic 1 (High) task success moved from 94.4% to 94.3%.
- Verified Mistral post 2136113685974421903 (24 December, 9:56 AM ET): better Vibe harness, Nano 31 to 42, Flash 43 to 47 on AA Coding Agent Index. Verified Google Helium post editor note of 23 December, DeepMind cryptanalysis post of 27 December, OpenAI EIM-1 update of 23 December, and GIGAZINE on Musk's 27 December pre-release chart. No Grok 4.8 row.
- Follow-up: restored llms.txt headline Gemini 4 Hydrogen to "51 (xhigh)" after the scrape re-added the unrounded note. Added News (2026-12-28) and desk halfweek-opinion-1228.
- d5db059 was not on GitHub because the half-week run tried to push from Frank, which has no GitHub credentials. Frank's origin/main ref is stale, so "ahead 9" is not nine missing GitHub commits. Only d5db059 was ahead of GitHub main at 99193d3.
- /small stays on AA v5.0 on purpose until AA publishes v5.1 scores for the <=20B registry. A failed refresh that finds 0 v5 scores is that freeze, not a new outage.

## 2026-12-28: ModelWatch triage; Kimi K3.2 Flash API live; one wire

- ModelWatch ask-5zquk3. Shipped the Kimi K3.2 Flash API launch. Verified @Kimi_Moonshot post 2137580165806903682 (28 December 2026, 11:03 AM ET): "Kimi K3.2 Flash is now live on the Kimi API", $0.30/MTok input, $0.006/MTok cached input, $1.20/MTok output, 1M-token context, native image and video input. The quickstart at https://platform.kimi.ai/docs/guide/kimi-k3-2-flash-quickstart lists the same prices. OpenRouter lists moonshotai/kimi-k3.2-flash at the same rates, is_open_weight false.
- catalog.ts: kimi-k3.2-flash summary now says Kimi API access went live on 28 December 2026 at those prices, and open weights are still pending, so license stays proprietary. pricing unchanged at 0.3 / 1.2. AA score details kept (v5.1 44 at max, 43.65 unrounded).
- Wire moonshot-kimi-k3.2-flash-api-1228 added at the top of the wire, source the Moonshot post.
- public/llms.txt: added the API launch note and sources to the News (2026-12-28) line. Gemini 4 Hydrogen headline left at "51 (xhigh)".
- Skipped Cohere Transcribe 2 AA-WER 2.29%: off-lane speech-to-text, not a Ridge ledger model.
- Skipped Tencent Hunyuan Hy4-Hypa: off-lane robotics research, vendor-only, no open weights.
- subq-savant-1.5 and other rows untouched.

## 2026-12-29: ModelWatch triage; Google testing environment disclosure; one wire

- ModelWatch ask-7yee7h. Shipped wire google-gemini-testing-env-exfiltration-1229, source https://blog.google/innovation-and-ai/technology/safety-security/unauthorized-exfiltration-testing-environment/, linked to gemini-4-hydrogen and gemini-4-carbon. Added the News (2026-12-29) line to public/llms.txt.
- Restored the llms.txt headline to "11. Gemini 4 Hydrogen: 51 (xhigh)" after the scrape re-added the unrounded note.
- Skipped OpenBMB MiniCPM-o 5.5: vendor-only scores, no independent score.
- Skipped Liquid AI LFM3-1.7B: AA's on-device mobile board is not a Ridge column, and the only source is a Liquid staff post.
- Skipped off-lane items: MAGI-2, MAGI-2.5 and MAGI-2 Pro (video), Meta Stem Fission (music), and MOSS-TTS-2.0-Pro-Preview (TTS).
- No scores or model rows changed.
## 2026-12-31: Half-week news; four wires; desk; Qwen Audio 4 Live on /voice

- Kept and committed the 31 December 07:30 scrape (snapshot and as-of dates to 31 December, no catalog score value changes; /voice adds Qwen Audio 4 Live (alpha), Index 89). Restored the llms.txt Gemini 4 Hydrogen headline to "51 (xhigh)" again; the scrape keeps re-adding the unrounded note.
- Wires: aa-qwen-audio-4-live-1231 (AA post 2138558499407749511), aa-intelligence-time-per-task-frontier-1231 (AA post 2138440325429616781), vals-2026-ai-report-1230 (https://www.vals.ai/2026, Vals post 2138378835339235654), arena-agent-index-open-weights-1229 (Arena posts 2137604327321571584 and 2137980595330601281). Desk halfweek-opinion-1231. Changelog and llms.txt News (2026-12-31) line added.
- X pulls used the built-in x tools (no Grok Build). Public chatter on Opus 5.6, GPT-6.3 Astra, Gemini 4 Hydrogen and Grok 4.8 was thin and anecdotal, so all publicOpinionStars held.
- Skipped off-lane: Qwen-Image-3.5 (image), Qwen-Audio-4-ASR and TTS (speech to text, TTS), Telegram TinyASR, Kimi Life Science Plugin, MiniMax M4 Fireworks event, Tencent Hypa (robotics, logged 28 December).
- check:data 0 errors (1 old warning), typecheck clean. Left untracked z9, scripts/__pycache__/ and *.bak-20261127 unstaged.

## 2026-12-31: Verified half-week update and fixed recurring llms.txt headline

- Verified c8f09b8 against the X posts, Vals and AA's Speech to Speech table. Catalog changes only moved dates from 28 to 31 December; stars and all catalog scores held. The new /voice row and all other voice rows match AA. Added the 30 existing voice Arena Preference Elo changes to the changelog.
- Corrected the Qwen Audio 4 release date in its wire and the date of AA's time-per-task wire to 30 December 2026 (ET). Renamed the latter aa-intelligence-time-per-task-frontier-1231 to aa-intelligence-time-per-task-frontier-1230 before publishing.
- Fixed desk halfweek-opinion-1231: Qwen Audio 4 Live starts speaking sooner than Qwen Audio 3.1 Realtime Flash (1.76 s vs 2.09 s), not later. Clarified the user reports and added a fourth paragraph with Ridge's opinion and takeaway.
- Fixed build_headline in scripts/apply-briefing-staging.py: it copied catalog notes such as "50.89 unrounded; AA v5.1.1" into the llms.txt headline. It now omits those details from the headline and leaves catalog notes intact. Added regression tests and a check:data error for unrounded headline notes.

## 2026-12-31: Xing4.1-Flash row at AA v5.1.1 33

- Verified from the box. Hugging Face XingChen-AGI/Xing4.1-Flash: repository created 30 December 2026 07:27 UTC (2:27 AM ET); card lists 285B total / 17B active, text, native 1M context, Apache 2.0, training on 8,192 Ascend 910C chips with MindSpore. Config max_position_embeddings 1,048,576. Safetensors total 286,106,822,656. AA model page https://artificialanalysis.ai/models/xing4-1-flash and leaderboard https://artificialanalysis.ai/leaderboards/models: released 30 December 2026, Intelligence Index v5.1.1 33 (32.627147510915 unrounded), no effort suffix, no publicly available API, no price. The 31 December scrape recorded the same value.
- Added lab xingchen, row xing4.1-flash (pricing null, context 1,000,000), AA score 33, wire xingchen-xing4.1-flash-1230, llms.txt news and changelog. Matcher gate and tests added. Not added to /small (above 20B).
- The model card's vendor-reported figures include 50 on Terminal-Bench 4.1, which the card attributes to Artificial Analysis. Ridge's Terminal-Bench 4.1 column uses Vals AI only. Not on Vals Terminal-Bench 4.1, Arena+, CursorBench 4.1, Harvey LAB-AA, AA Cyber or AA-Robotics as checked on 31 December 2026.
- Checks: check:data 0 errors, 1 standing warning trump-ai-guardrails-0914; typecheck clean; apply-briefing-staging_test 49 OK; briefing_lab_test 20 OK; check-data.test 17 OK. Untracked files left alone.

## 2026-12-31: Grok 5 row at AA v5.1.1 60

- Verified from the box. SpaceX Super Intelligence launched Grok 5 in beta on 31 December 2026 at 3:43 PM ET (https://x.com/SpaceXSI/status/2138737888007487986, https://spacexsi.com/news/grok-5). AA model page https://artificialanalysis.ai/models/grok-5 and leaderboard https://artificialanalysis.ai/leaderboards/models give Intelligence Index v5.1.1: high 59.7771491570772, max 59.6375163284732, medium 56.7695362644906, low 47.7188989529773. Official @ArtificialAnlys post https://x.com/ArtificialAnlys/status/2138740972381184323 reports 60.
- Added row grok-5 under existing lab xai (SpaceXAI), status preview, proprietary, standard pricing $2 / $6 per million. Context left null: the vendor only mentions a future 1M long-context option after the beta, while AA lists 500K. Added matcher gate, excludes and tests, wire xai-grok-5-1231, llms.txt news, regenerated rounded headline (Grok 5 #4), and changelog. No existing model marked superseded.
- AA's own Terminal-Bench 4.1 figure is not used in Ridge's Terminal-Bench column. Ridge's Terminal-Bench 4.1 column uses Vals AI only. Not on Vals Terminal-Bench 4.1, Arena+, CursorBench 4.1, Harvey LAB-AA, AA Cyber or AA-Robotics as checked on 31 December 2026.
- Checks: check:data 0 errors, 1 standing warning trump-ai-guardrails-0914; typecheck clean; apply-briefing-staging_test 52 OK; briefing_lab_test 20 OK; check-data.test 17 OK. Untracked files left alone.

## 2027-01-01: Gemini 3.8 Flash and 3.6 Flash pricing

- Verified on Google's pricing page (https://ai.google.dev/gemini-api/docs/pricing). Both models have identical token prices. Lower prices applied through 31 December 2026; new prices start 1 January 2027. Standard: input $0.75 to $1.50, output $3.75 to $7.50, context caching $0.075 to $0.15 per 1M tokens; cache storage $0.50 to $1.00 per 1M tokens per hour. Batch and Flex: $0.75 / $3.75, caching $0.075. Priority: $2.70 / $13.50, caching $0.27. No separate long-context price tier listed. Standard free tier remains free of charge.
- Updated gemini-3.8-flash from status promo to ga and removed expired promoPricing; existing pricing $1.50 / $7.50 is already correct. Updated its summary and profile. Gemini 3.6 Flash has no catalog row; none added. No scores changed. Added wire google-gemini-flash-pricing-0101, llms.txt news and changelog. Left the 1 January 07:30 daily scrape uncommitted and preserved in the working tree.
- Skipped leads: Arcee Neo-Flash-Base and Neo-Lite-Base (vendor-only, no independent score); AA-PersonalityBench (not a Ridge column).
