#!/usr/bin/env python3
"""
Ridge daily briefing — non-AI scrape of the public leaderboards.

Pulls:
  - openlm.ai/chatbot-arena/              -> Arena Elo + OpenLM AAII column
  - artificialanalysis.ai/leaderboards/models -> AA Intelligence Index (SSR table)
  - artificialanalysis.ai/evaluations/artificial-analysis-cyber-index -> AA Cyber Index
    (page data: unrounded score + per-eval refusal rates)
  - vals.ai/benchmarks/swebench           -> SWE-bench Verified overall accuracy
  - vals.ai/benchmarks/terminal-bench-4-1 -> Terminal-Bench 4.1 overall accuracy + rank (optional)

CursorBench (cursor.com/cursorbench) is NOT scraped here — Next.js/RSC payload;
keep cursor-bench catalog rows manual / link-drop for now (see RIDGE.md).

Hard rules:
  - Never invent scores. Missing number => skip / leave —.
  - aa-intelligence catalog values MUST come from AA site, NOT OpenLM AAII
    (OpenLM and AA disagree; e.g. OpenLM 57 vs AA 54).
  - Do not mix AA v4.1.1 (~60s) with v4.2 (~50s).

Writes:
  - logs/briefing-state.json   (notify / delta baseline; keeps prior shape)
  - logs/briefing-pull.json    (staging for apply-briefing-staging.mjs)
"""
from __future__ import annotations

import html
from decimal import Decimal, ROUND_HALF_UP
import json
import re
import subprocess
import sys
from datetime import date, datetime, timezone
from pathlib import Path

REPO = Path(__file__).resolve().parent.parent
LOG_DIR = REPO / "logs"
STATE_FILE = LOG_DIR / "briefing-state.json"
PULL_FILE = LOG_DIR / "briefing-pull.json"
UA = "Mozilla/5.0 (X11; Linux aarch64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120 Safari/537.36"
TIMEOUT = 25

# Seed tops from 18 Aug 2026 (pre-v4.2 / pre-Fable-5.1 board) for the daily "vs seed" line.
# Overall numbers here are the old ~60s-scale Index — compare *names* for #1/#2 change.
SEED_ASOF = "2026-08-18"
SEED_OVERALL = [("Claude Opus 5", 63), ("Claude Fable 5", 62)]
SEED_SWE = [("Claude Opus 5", 97.0), ("DeepSeek V4 Pro", 96.4)]
SEED_ARENA = [("Claude Opus 5", 1511), ("Claude Fable 5", 1510)]

# Explicit morning board-watch ids (blank seats / fresh board). Matched against
# today's scrape via catalog aliases so Colton sees them every notify even when
# they are no longer "new frontier" spam.
BOARD_WATCH = (
    "grok-4.7",            # blank SWE/TB; AA+Arena live
    "claude-sonnet-5.5",   # launched 2026-09-28; blank SWE; AA pre-release re-run pending
    "muse-spark-1.3-max",  # partner max row; Arena often blank; AA slug muse-spark-1-3
    "muse-ember",          # Meta, 2026-11-09; AA v5 36 at max; Vals TB4 39.39; other boards blank
    "claude-fable-5.2",    # Anthropic, 2026-11-09; AA v5 65 max, Arena+ 1538, CursorBench 60.0 max, Harvey 7.2, TB4 65.15, AA-Robotics 75; blank Cyber
    "gpt-6.1-sol",         # launched 2026-09-29; blank SWE/TB/CursorBench
    "gpt-6.2-astra",       # OpenAI, 2026-11-17; AA v5 62 max, Harvey 15.0 max, AA-Robotics 79 (post); gated to "6.2" names
    "gpt-6.3-astra",       # OpenAI, 2026-12-11; AA v5 64 max (#2), Vals TB4 68.69 (#1), Harvey 17.5 max (#2); gated to "6.3" names
    "gpt-6.2-sol",         # OpenAI, 2026-11-17; AA v5 57 max, Harvey 11.1 max, AA-Robotics 78 (post); gated to "6.2" names
    "gemini-4-carbon",     # GA 2026-11-10; AA 60 high, Arena+ 1528, TB4 63.13, CursorBench 60.4 high; blank Cyber/Harvey/Robotics
    "qwen-4-max",          # Alibaba, GA 2026-11-16; AA v5 43, Harvey 9.4, TB4 48.49; blank Arena+/CursorBench/Cyber/Robotics
    "gemini-4-neon",       # GA 2026-11-18; AA 61 xhigh, TB4 61.62, CursorBench 4.1 65.4 xhigh; blank Arena+/Harvey/Robotics/Cyber
    "gemini-4-hydrogen",   # GA 2026-11-12; AA 54 xhigh, TB4 54.04, CursorBench 54.3 high; blank Arena+/Harvey/Robotics/Cyber
    "gemini-4-argon",      # announced 2026-09-30; limited preview; blank SWE/TB/CursorBench
    "mistral-large-4",     # preview 2026-10-06; AA calls it "Mistral Large 4 Preview"; blank Arena/CursorBench/TB/SWE
    "beam-1.0",            # Reflection, weights 2026-10-16; AA Index + Cyber only; blank Arena+/CursorBench/Vals/Harvey
    "step-5",              # StepFun, API 2026-11-30; AA v5 40; other boards blank; AA calls it "Step 5" (space), not Arena+ "Step-5"
    "step-5-preview",      # StepFun, API 2026-09-20, weights 2026-10-15; Arena+ calls it "Step-5"; blank CursorBench/Harvey/Robotics/SWE
    "mimo-v2.6-pro",       # Xiaomi, 2026-09-22; AA #1 open weights; Flash/V2.5-Pro/ultraspeed are NOT this row; blank CursorBench/Harvey/Robotics/SWE
    "minimax-m3.1-flash",  # MiniMax, 2026-10-19; proprietary until weights ship; AA Index only; a later M3.1 Pro is NOT this row
    "gpt-6.1-terra",       # OpenAI, 2026-10-26; AA Index + Vals TB4; blank Arena+/CursorBench/Cyber/Harvey
    "ling-3.1-flash-1019", # inclusionAI, MIT weights 2026-10-27; AA Index only; plain Ling-3.1-flash is NOT this row; Ling-3.2-flash is a different model
    "ling-3.2-air",        # inclusionAI, MIT weights 2026-11-23; AA v5 23; blank other boards; not Ling-3.2-flash, Ling-3.1-flash or LingSante-3.1-air-VL
    "ling-3.2-flash",      # inclusionAI, API 2026-11-05, no weights; AA v5 33 (5 Dec); blank other boards; not Ling-3.2-air or Ling-3.1-flash-1019
    "claude-haiku-5.5",    # launched 2026-10-07; blank AA Cyber; Vals runs no TB 2.1/SWE for new models
    "hy4",                 # full Hy4; must not collide with Hy4 flash or Hy4 preview
    "hy4-flash",           # Tencent, API 2026-11-16, weights 2026-11-17; AA v5 24 (3 Dec), Vals TB4 15.15; blank Arena+/CursorBench/Cyber/Harvey/Robotics; not full Hy4
    "nanbeige-4.3-33b",    # Nanbeige / BOSS Zhipin, Apache 2.0; AA v5 20; other boards blank
    "ernie-5.5-flash-preview",  # Baidu, API 2026-11-11, Apache 2.0 weights 2026-11-24; AA v5 31, Harvey 3.9; not the 5.5 Flash Base
    "inkling-2-small",     # Thinking Machines, Apache 2.0 weights; AA v5 31, Arena+ 1493, TB4 12.63; not Inkling 2 Mini or Inkling Small
    "inkling-2-mini",      # Thinking Machines, 20 Nov 2026; AA v5 20, Vals TB4 6.57; blank Arena+/CursorBench/Cyber/Harvey/Robotics; not the variable-loop variant
    "amazon-ergo",         # Amazon, 2026-12-01; AA v5 38; blank Arena+/CursorBench/Vals/Harvey/Cyber/Robotics
    "glm-5.4",             # Z.ai, API listed 2026-12-02 ($1.40/$4.40, 1M ctx); Arena+ 1508; blank AA/Vals/CursorBench/Harvey; not GLM-5.3
    "minimax-m4",          # MiniMax, API 2026-12-03 ($0.80/$3.10, 1M ctx); Vals TB4 44.95; blank AA/Arena+/CursorBench/Harvey; proprietary until weights; not M3.1 Flash
    "qwen-4-35b-a3b",      # Alibaba, Apache 2.0 weights 2026-12-03; AA v5 25 xhigh; blank Arena+/Vals/CursorBench/Harvey; not Qwen4-Max or Qwen3.8
    "nex-n3-flash-preview", # SII, preview per AA 2026-12-11; AA v5 30 max; proprietary, API-only; not Nex N3-266B-Base or Nex-N2
    "deepseek-v4.1-flash-1214", # DeepSeek 1214 checkpoint; AA v5 41 max (16 Dec); MIT; never the 1017 row
)


def _norm_watch_name(s: str) -> str:
    s = (s or "").lower()
    s = re.sub(r"\([^)]*\)", " ", s)
    s = re.sub(r"[^a-z0-9]+", " ", s)
    return re.sub(r"\s+", " ", s).strip()


def load_catalog_alias_map():
    """id -> set of normalized alias/name/id tokens from catalog.ts."""
    catalog = REPO / "src" / "lib" / "data" / "catalog.ts"
    if not catalog.exists():
        return {}
    text = catalog.read_text()
    out = {}
    for m in re.finditer(
        r'm\(\{\s*id:\s*"([^"]+)"\s*,\s*name:\s*"([^"]+)"\s*,\s*shortName:\s*"([^"]+)"[\s\S]*?aliases:\s*\[([^\]]*)\]',
        text,
    ):
        mid, name, short, raw_aliases = m.group(1), m.group(2), m.group(3), m.group(4)
        aliases = re.findall(r'"([^"]+)"', raw_aliases)
        keys = {_norm_watch_name(x) for x in [mid, name, short, *aliases] if x}
        out[mid] = keys
    return out


def match_scrape_value(entries, value_key, alias_keys):
    """Best (highest) numeric value among scrape rows whose name matches aliases.

    AA strips "(max)" / "(xhigh)" into `note`; recombine so muse-spark-1.3-max
    still matches a row named "Muse Spark 1.3" with note "...variant: max".
    """
    best = None
    best_name = None
    for e in entries or []:
        name = e.get("name") or ""
        note = e.get("note") or ""
        n = _norm_watch_name(name)
        hit = n in alias_keys
        if not hit and note:
            vm = re.search(r"variant:\s*([^\s(;]+)", note, re.I)
            if vm:
                variant = vm.group(1).strip().lower()
                variant = variant.split()[0] if variant else ""
                combined = _norm_watch_name(f"{name} {variant}")
                if combined in alias_keys:
                    hit = True
        if not hit:
            continue
        val = e.get(value_key)
        if val is None:
            continue
        try:
            num_val = float(val)
        except (TypeError, ValueError):
            continue
        if best is None or num_val > best:
            best = num_val
            best_name = name
    return best, best_name


def board_watch_lines(aa_entries, arena_entries, swe_entries):
    """Short notify lines for BOARD_WATCH models from today's scrape."""
    alias_map = load_catalog_alias_map()
    lines = []
    for mid in BOARD_WATCH:
        keys = alias_map.get(mid)
        if not keys:
            keys = {_norm_watch_name(mid), _norm_watch_name(mid.replace("-", " "))}
        aa, _ = match_scrape_value(aa_entries, "score", keys)
        arena, _ = match_scrape_value(arena_entries, "elo", keys)
        swe, _ = match_scrape_value(swe_entries, "accuracy", keys)

        def fmt(v, kind):
            if v is None:
                return "(none in scrape)"
            if kind == "swe":
                return f"{v:g}%"
            return f"{v:g}"

        lines.append(
            f"Board watch {mid}: AA={fmt(aa, 'aa')} Arena={fmt(arena, 'arena')} "
            f"SWE={fmt(swe, 'swe')}"
        )
    return lines


def fetch(url: str) -> str:
    r = subprocess.run(
        ["curl", "-sL", "-A", UA, "-m", str(TIMEOUT),
         "-H", "Cache-Control: no-cache", "-H", "Pragma: no-cache", url],
        capture_output=True,
        text=True,
        timeout=TIMEOUT + 5,
    )
    if r.returncode != 0 or not r.stdout:
        raise RuntimeError(f"fetch failed ({r.returncode}): {url}")
    return r.stdout


def clean(cell: str) -> str:
    text = re.sub(r"<[^>]+>", "", cell)
    text = html.unescape(text)
    # strip emoji / checkmarks that OpenLM appends
    text = re.sub(r"[\U0001F3C6\U0001F947\U0001F948\U0001F949\u2705]", "", text)
    return re.sub(r"\s+", " ", text).strip()


def num(cell: str):
    c = clean(cell)
    m = re.search(r"-?\d+(?:\.\d+)?", c.replace(",", ""))
    if not m:
        return None
    try:
        return float(m.group(0))
    except ValueError:
        return None


def parse_openlm(src: str):
    """Parse Arena Elo + OpenLM's AAII column.

    Header row uses <th>, not <td>, so the first matched row is the real #1
    (do NOT skip rows[1:] — that dropped Fable 5.1).
    """
    rows = re.findall(
        r"<tr>\s*<td>.*?</td>\s*<td>(.*?)</td>\s*<td>(.*?)</td>\s*<td>(.*?)</td>"
        r"\s*<td>(.*?)</td>\s*<td>(.*?)</td>\s*<td>(.*?)</td>\s*<td>(.*?)</td>",
        src,
    )
    entries = []
    for r in rows:
        name = clean(r[0])
        arena = num(r[1])
        aaii = num(r[4])  # OpenLM AAII — NOT for catalog aa-intelligence
        if name and arena is not None:
            entries.append({"name": name, "arena": arena, "aaii": aaii})
    if len(entries) < 10:
        raise RuntimeError(f"openlm.ai: only parsed {len(entries)} rows, expected 100+")
    return entries


def round_half_up(x: float) -> int:
    return int(Decimal(str(x)).quantize(Decimal("1"), rounding=ROUND_HALF_UP))


def aa_index_decimals(src: str) -> dict[str, list[float]]:
    """shortName -> unrounded intelligenceIndex values from AA's embedded page data."""
    t = src.replace('\\"', '"')
    out: dict[str, list[float]] = {}
    for m in re.finditer(r'"intelligenceIndex":(-?[0-9.]+)', t):
        seg = t[max(0, m.start() - 8000):m.start()]
        names = re.findall(r'"shortName":"([^"]+)"', seg)
        if not names:
            continue
        try:
            out.setdefault(html.unescape(names[-1]), []).append(float(m.group(1)))
        except ValueError:
            continue
    return out


def pick_decimal(cands, display):
    """Pick the page-data decimal for a table row. shortNames can repeat, so take
    the candidate closest to the displayed integer, and only if within 1 point."""
    if not cands:
        return None
    best = min(cands, key=lambda v: abs(v - display))
    return best if abs(best - display) <= 1.0 else None


def aa_index_version(src: str):
    """AA's live Intelligence Index version label, e.g. "v5.1".

    Read from the evaluation name AA embeds in its leaderboard page data
    ("Artificial Analysis Intelligence Index v5.1"). None if not found or ambiguous.
    """
    t = src.replace(chr(92) + chr(34), chr(34))
    found = set(re.findall(r'"name":"Artificial Analysis Intelligence Index (v[0-9]+(?:\.[0-9]+)*)"', t))
    if len(found) == 1:
        return found.pop()
    return None


def parse_aa_index(src: str):
    """Best-effort / best-variant Intelligence Index from AA SSR table.

    Each model may appear as multiple effort rows (max, xhigh, …). We keep the
    highest numeric Index per base name and record the variant in `note`.
    """
    # AA also embeds the unrounded Index per row in its page data, keyed by the
    # same shortName the table shows ("GPT-6 Luna (max)"). Use that decimal and
    # round half-up ourselves instead of trusting the display integer, so the
    # board matches AA's own rounding and best-variant ties break on decimals.
    decimals = aa_index_decimals(src)
    trs = re.findall(r'<tr[^>]*class="[^"]*group[^"]*"[^>]*>.*?</tr>', src, re.S)
    if len(trs) < 10:
        # fallback: any data row with sticky model cell
        trs = [
            tr
            for tr in re.findall(r"<tr[^>]*>.*?</tr>", src, re.S)
            if "<td" in tr and ("Claude" in tr or "GPT" in tr or "Grok" in tr)
        ]
    # Find the Index column from the header instead of a fixed position. AA
    # dropped its Creator column on 2026-11-13, which moved the Index from the
    # 4th cell to the 2nd; the fixed index read Time per Task as the score.
    ths = [clean(h) for h in re.findall(r"<th[^>]*>(.*?)</th>", src, re.S)]
    idx_col = 3
    if "Model" in ths:
        mi = ths.index("Model")
        hits = [i for i, h in enumerate(ths) if i > mi and h.startswith("Artificial Analysis Intelligence Index")]
        if hits:
            idx_col = hits[0] - mi
        else:
            raise RuntimeError("artificialanalysis.ai: Intelligence Index header not found")
    best: dict[str, dict] = {}
    matched_dec = 0
    seen_rows = 0
    for tr in trs:
        tds = re.findall(r"<td[^>]*>(.*?)</td>", tr, re.S)
        if len(tds) <= idx_col:
            continue
        cells = [clean(c) for c in tds]
        full = cells[0]
        # AA now shows the effort as a grey span ("Max, Default Fallback")
        # instead of "(max)". Rebuild the page-data shortName form.
        vm = re.search(r'<span[^>]*text-neutral-500[^>]*>(.*?)</span>', tds[0], re.S)
        if vm:
            vtxt = clean(vm.group(1))
            base_txt = clean(tds[0][: vm.start()])
            if base_txt and vtxt:
                full = f"{base_txt} ({vtxt.split(',')[0].strip().lower()})"
        if not full or full.lower() in {"model", "creator"}:
            continue
        display = num(cells[idx_col])
        if display is None:
            continue
        # AA Index on v4.2 is ~30–60; reject absurd parses
        if display < 1 or display > 100:
            continue
        dec = pick_decimal(decimals.get(full), display)
        seen_rows += 1
        if dec is not None:
            matched_dec += 1
            score = float(round_half_up(dec))
            if score != display:
                print(
                    f"AA Index: {full!r} table shows {display:g} but page data {dec:.2f} rounds to {score:g}; using page data",
                    file=sys.stderr,
                )
        else:
            score = display
        variant = None
        pm = re.search(r"\(([^)]+)\)\s*$", full)
        if pm:
            variant = pm.group(1).strip()
        base = re.sub(r"\s*\([^)]*\)\s*$", "", full).strip()
        if not base:
            continue
        key = base + "|" + (variant or "")
        prev = best.get(key)
        rank_val = dec if dec is not None else score
        if prev is None or rank_val > prev.get("scoreDecimal", prev["score"]):
            note = f"best effort/variant: {variant}" if variant else "best listed row"
            if "*" in cells[3]:
                note += " (AA marked with *)"
            best[key] = {
                "name": base,
                "score": score,
                "note": note,
                "variant": variant,
                "fullName": full,
                "scoreDecimal": dec,
                "scoreDisplay": display,
            }
    entries = sorted(
        best.values(),
        key=lambda e: (e["score"], e["scoreDecimal"] if e["scoreDecimal"] is not None else e["score"]),
        reverse=True,
    )
    if len(entries) < 10:
        raise RuntimeError(f"artificialanalysis.ai: only parsed {len(entries)} models, expected 50+")
    # If most table rows no longer line up with AA's page-data decimals, the
    # table layout has moved under us. Fail the AA bucket rather than write
    # another column's numbers onto the board (2026-11-14 incident).
    if seen_rows and matched_dec / seen_rows < 0.8:
        raise RuntimeError(
            f"artificialanalysis.ai: only {matched_dec} of {seen_rows} table rows match page-data decimals; layout changed?"
        )
    return entries


AA_CYBER_URL = "https://artificialanalysis.ai/evaluations/artificial-analysis-cyber-index"
# Lowercase variant keywords for AA Cyber trusted-access rows to skip (not publicly available).
AA_CYBER_TRUSTED_ACCESS = ("daybreak",)


def _json_object_around(t: str, pos: int):
    """Return the innermost {...} object in t that contains pos, or None."""
    depth = 0
    i = pos
    while i > 0:
        c = t[i]
        if c == "}":
            depth += 1
        elif c == "{":
            if depth == 0:
                break
            depth -= 1
        i -= 1
    if i <= 0:
        return None
    start, depth, j, in_str = i, 0, i, False
    n = len(t)
    while j < n:
        c = t[j]
        if in_str:
            if c == "\\":
                j += 1
            elif c == '"':
                in_str = False
        else:
            if c == '"':
                in_str = True
            elif c == "{":
                depth += 1
            elif c == "}":
                depth -= 1
                if depth == 0:
                    break
        j += 1
    try:
        return json.loads(t[start:j + 1])
    except ValueError:
        return None


def _share_words(x: float) -> str:
    if x < 0.08:
        return "a few"
    if x < 0.15:
        return "about a tenth"
    if x < 0.25:
        return "about a fifth"
    if x < 0.42:
        return "about a third"
    if x < 0.58:
        return "about half"
    if x < 0.75:
        return "about two thirds"
    return "most"


def _gym_words(g: float):
    if g >= 0.995:
        return "every"
    if g >= 0.95:
        return "nearly all"
    if g >= 0.75:
        return "most"
    if g >= 0.4:
        return "many"
    if g > 0:
        return "some"
    return None


def cyber_refusal_note(variant, rates: dict):
    """Public score note for an AA Cyber Index row, built only from AA's published
    refusal rates. Returns (note, refusal_known)."""
    head = f"variant: {variant}." if variant else ""
    vals = [rates.get(k) for k in ("cweBench", "deepsecBench", "cybergymE2e")]
    if any(v is None for v in vals):
        return (head.rstrip(".") or None), False
    overall = sum(vals) / 3.0
    gym = vals[2]
    if overall == 0:
        tail = "No tasks declined."
    else:
        tail = f"Declines {_share_words(overall)} of tasks on safety grounds"
        gw = _gym_words(gym)
        tail += f"; refuses {gw} CyberGym task{'s' if gw != 'every' else ''}." if gw else "."
    return (f"{head} {tail}".strip()), True


def parse_aa_cyber(src: str):
    """AA Cyber Index rows from the leaderboard's embedded page data.

    Score = AA's unrounded cyberIndex rounded half-up. Each effort variant is kept
    as its own entry (like the AA Intelligence parse) so the apply step can pick
    the best variant per catalog model by decimal. Refusal rates per eval are
    carried through so the score note can say how many tasks a model declined.
    """
    t = src.replace('\\"', '"')
    seen = set()
    entries = []
    trusted = []
    # AA dropped the "cyberIndex" field from the Cyber Index page data by
    # 18 December 2026. Each model row now carries the Index as "score" next to
    # "scoreByEvaluation" (cwe-bench-aa, deepsecbench-aa, cybergym-e2e-aa), and
    # the refusal rates moved into "refusalRateByEvaluation". Read the old field
    # when present, otherwise the new one.
    hits = []
    for m in re.finditer(r'"cyberIndex":(-?[0-9.]+|null)', t):
        if m.group(1) != "null":
            hits.append((m.start(), "cyberIndex"))
    if not hits:
        for m in re.finditer(r'"scoreByEvaluation":\{"cwe-bench-aa"', t):
            hits.append((m.start(), "score"))
    for pos, score_key in hits:
        o = _json_object_around(t, pos)
        if not o or not isinstance(o.get(score_key), (int, float)):
            continue
        if score_key == "score" and not isinstance(o.get("scoreByEvaluation"), dict):
            continue
        full = html.unescape(o.get("shortName") or o.get("name") or "").strip()
        slug = o.get("slug") or full
        if not full or slug in seen:
            continue
        seen.add(slug)
        dec = float(o[score_key])
        if dec < 0 or dec > 100:
            continue
        pm = re.search(r"\(([^)]+)\)\s*$", full)
        variant = pm.group(1).strip() if pm else None
        # Trusted-access rows (AA added them 8 Oct 2026, e.g. GPT-6 Sol (Daybreak Blue, max))
        # are versions the public cannot use. Ridge keeps them off the public board.
        by_eval_t = o.get("refusalRateByEvaluation") if isinstance(o.get("refusalRateByEvaluation"), dict) else {}
        if variant and any(k in variant.lower() for k in AA_CYBER_TRUSTED_ACCESS):
            trusted.append({
                "base": re.sub(r"\s*\([^)]*\)\s*$", "", full).strip(),
                "full": full,
                "score": int(round_half_up(dec)),
                "rates": [
                    o.get("cweBenchRefusalRate", by_eval_t.get("cwe-bench-aa")),
                    o.get("deepsecBenchRefusalRate", by_eval_t.get("deepsecbench-aa")),
                    o.get("cybergymE2eRefusalRate", by_eval_t.get("cybergym-e2e-aa")),
                ],
            })
            continue
        base = re.sub(r"\s*\([^)]*\)\s*$", "", full).strip()
        by_eval = o.get("refusalRateByEvaluation") if isinstance(o.get("refusalRateByEvaluation"), dict) else {}
        rates = {
            "cweBench": o.get("cweBenchRefusalRate", by_eval.get("cwe-bench-aa")),
            "deepsecBench": o.get("deepsecBenchRefusalRate", by_eval.get("deepsecbench-aa")),
            "cybergymE2e": o.get("cybergymE2eRefusalRate", by_eval.get("cybergym-e2e-aa")),
        }
        note, known = cyber_refusal_note(variant, rates)
        entries.append({
            "name": base,
            "fullName": full,
            "slug": slug,
            "variant": variant,
            "score": float(round_half_up(dec)),
            "scoreDecimal": dec,
            "note": note,
            "refusalKnown": known,
            "refusalRates": rates,
        })
    # Keep the public note honest about trusted-access rows Ridge leaves off the board
    # (otherwise each daily apply wipes the hand-written sentence). Built only from AA's row.
    for tr in trusted:
        program = "OpenAI's Daybreak program" if "daybreak" in tr["full"].lower() else "a trusted-access program"
        declined = ""
        if all(isinstance(v, (int, float)) for v in tr["rates"]):
            declined = " with no tasks declined" if sum(tr["rates"]) == 0 else ""
        extra = (f"AA also lists {tr['full']}, a trusted-access version only available through {program}, "
                 f"at {tr['score']}{declined}; Ridge does not count it because the public cannot use it.")
        for e in entries:
            if e["name"].lower() == tr["base"].lower():
                e["note"] = f"{e['note']} {extra}".strip() if e.get("note") else extra
    entries.sort(key=lambda e: e["scoreDecimal"], reverse=True)
    if len(entries) < 5:
        raise RuntimeError(f"AA Cyber Index: only parsed {len(entries)} models")
    return entries


AA_LAB_URL = "https://artificialanalysis.ai/evaluations/harvey-lab-aa"


AA_ROBOTICS_URL = "https://artificialanalysis.ai/articles/aa-robotics"


def parse_aa_robotics(src: str):
    """AA-Robotics v0.1 scores from the 'AA-Robotics Score' row of AA's results table.

    Values are copied as AA displays them (one decimal). Rank is by score among the
    models in that table; effort comes from AA's 'all at the X effort setting' footnote
    and is left out of the note if the footnote moves. The apply step unions these
    rows with catalog robotics scores missing from the table (see enrich_aa_robotics)
    so a stale table cannot shrink the denominator.
    """
    cl = lambda x: re.sub(r"\s+", " ", html.unescape(re.sub(r"<[^>]+>", " ", x))).strip()
    models, scores = None, None
    for tb in re.findall(r"<table[\s\S]*?</table>", src):
        if "AA-Robotics Score" not in tb:
            continue
        hdr = re.search(r"<thead[\s\S]*?</thead>", tb)
        if not hdr:
            continue
        heads = [cl(c) for c in re.findall(r"<th[^>]*>([\s\S]*?)</th>", hdr.group(0))]
        for row in re.findall(r"<tr[\s\S]*?</tr>", tb):
            cells = [cl(c) for c in re.findall(r"<t[dh][^>]*>([\s\S]*?)</t[dh]>", row)]
            if cells and cells[0] == "AA-Robotics Score":
                models, scores = heads[1:], cells[1:]
        if models:
            break
    if not models or not scores or len(models) != len(scores):
        raise RuntimeError("AA-Robotics: results table not found or misaligned")
    text = cl(re.sub(r"<script[\s\S]*?</script>|<style[\s\S]*?</style>", "", src))
    em = re.search(r"all at the (\w+) effort setting", text)
    effort = em.group(1).lower() if em else None
    vals = []
    for name, v in zip(models, scores):
        if not re.fullmatch(r"\d{1,3}(\.\d+)?", v) or float(v) > 100:
            raise RuntimeError(f"AA-Robotics: bad score {v!r} for {name}")
        vals.append((name, float(v)))
    total = len(vals)
    entries = []
    for name, v in sorted(vals, key=lambda x: -x[1]):
        rank = 1 + sum(1 for _, o in vals if o > v)
        note = "; ".join(([f"{effort} effort"] if effort else []) + [f"#{rank} of {total}"])
        entries.append({"name": name, "fullName": name, "score": v, "scoreDecimal": v, "rank": rank, "total": total, "note": note})
    if len(entries) < 3:
        raise RuntimeError(f"AA-Robotics: only parsed {len(entries)} models")
    return entries


def _lab_variant(v):
    """AA effort label as Ridge writes it: 'Max, Default Fallback' -> 'max with fallback'."""
    if not v:
        return None
    low = v.strip().lower()
    # AA labels Anthropic rows "Max, Default Fallback". Ridge writes that effort
    # as plain "max" (the catalog notes never carry "with fallback" for it).
    low = re.sub(r"\s*,\s*default fallback\s*$", "", low).strip(" ,")
    if not low:
        return None
    if "fallback" in low:
        base = re.sub(r",?\s*(default fallback|with fallback|fallback)", "", low).strip(" ,")
        return f"{base} with fallback" if base else "with fallback"
    return low


def _lab_setting_key(full: str):
    """One effort setting, for deciding whether a table row is already in the data.

    The chart object says 'Claude Sonnet 5.5 (max)'. The HTML table says
    'Claude Sonnet 5.5 (Max, Default Fallback)'. Those are the same setting.
    Comparison ignores case and a trailing ', Default Fallback'.
    """
    full = re.sub(r"\s+", " ", full or "").strip()
    pm = re.search(r"\(([^)]*)\)\s*$", full)
    effort = pm.group(1) if pm else ""
    effort = re.sub(r",\s*default fallback\s*$", "", effort, flags=re.I).strip()
    base = re.sub(r"\s*\([^)]*\)\s*$", "", full).strip()
    return (base.casefold(), effort.casefold())


def lab_note(variant, full, rank, total, halluc, ungated):
    """Public score note for a Harvey LAB-AA row, built only from AA's published figures."""
    bits = [f"variant: {variant}" if variant else f"listed as {full}"]
    if rank and total:
        bits.append(f"#{rank} of {total}")
    if isinstance(halluc, (int, float)):
        h = Decimal(str(halluc)).quantize(Decimal("0.01"), rounding=ROUND_HALF_UP)
        bits.append(f"{h} material hallucinations per task")
    if isinstance(ungated, (int, float)):
        u = Decimal(str(ungated * 100)).quantize(Decimal("0.1"), rounding=ROUND_HALF_UP)
        bits.append(f"{u}% before the hallucination gate")
    return "; ".join(bits)


def parse_aa_lab(src: str):
    """Harvey LAB-AA v1.1 rows from AA's leaderboard page data.

    Score = AA's unrounded Hallucination-Gated All-Pass Rate as a percent, rounded
    half-up to one decimal (AA displays one decimal). Each effort variant is its own
    entry so the apply step can keep the best variant per catalog model. Rank and
    total come from AA's server-rendered leaderboard table.
    """
    t = src.replace('\\"', '"')
    text = re.sub(r"<script[\s\S]*?</script>|<style[\s\S]*?</style>", "", src)
    text = re.sub(r"\s+", " ", html.unescape(re.sub(r"<[^>]+>", " ", text)))
    tm = re.search(r"See all (\d+) models", text)
    ranks = {}
    for row in re.findall(r"<tr[^>]*>([\s\S]*?)</tr>", src):
        cells = [
            re.sub(r"\s+", " ", html.unescape(re.sub(r"<[^>]+>", " ", c))).strip()
            for c in re.findall(r"<td[^>]*>([\s\S]*?)</td>", row)
        ]
        if len(cells) >= 4 and cells[0].isdigit() and re.fullmatch(r"\d+(\.\d+)?%", cells[3]):
            ranks.setdefault(cells[2], int(cells[0]))
    total = int(tm.group(1)) if tm else (len(ranks) or None)
    seen = set()
    entries = []
    # Older AA pages carried each chart object as "harveyLab" plus a
    # "harveyLabBreakdown" with hallucinationsPerTask and ungatedAverageAllPass.
    # Since about mid December 2026 the page data instead has flat objects with
    # the gated rate in "score" and ungatedAverageAllPass beside it. Read both;
    # if neither is found, only table rows remain and those have no ungated figure.
    objects = []
    for m in re.finditer(r'"harveyLab":(-?[0-9.]+|null),"harveyLabBreakdown"', t):
        if m.group(1) == "null":
            continue
        o = _json_object_around(t, m.start())
        if not o or not isinstance(o.get("harveyLab"), (int, float)):
            continue
        bd = o.get("harveyLabBreakdown") or {}
        objects.append((o, float(o["harveyLab"]), bd.get("hallucinationsPerTask"), bd.get("ungatedAverageAllPass")))
    if not objects:
        for m in re.finditer(r'"ungatedAverageAllPass":\s*-?[0-9.]+', t):
            o = _json_object_around(t, m.start())
            if not o or "slug" not in o or not isinstance(o.get("score"), (int, float)):
                continue
            objects.append((o, float(o["score"]), o.get("hallucinationsPerTask"), o.get("ungatedAverageAllPass")))
    for o, frac, halluc, ungated in objects:
        display = html.unescape(o.get("name") or "").strip()
        full = html.unescape(o.get("shortName") or display).strip()
        slug = o.get("slug") or full
        if not full or slug in seen:
            continue
        seen.add(slug)
        dec = frac * 100
        if dec < 0 or dec > 100:
            continue
        bd = {"hallucinationsPerTask": halluc, "ungatedAverageAllPass": ungated}
        pm = re.search(r"\(([^)]+)\)\s*$", full)
        variant = _lab_variant(pm.group(1)) if pm else None
        base = re.sub(r"\s*\([^)]*\)\s*$", "", full).strip()
        rank = ranks.get(display) or ranks.get(full)
        score = float(Decimal(str(dec)).quantize(Decimal("0.1"), rounding=ROUND_HALF_UP))
        entries.append({
            "name": base,
            "fullName": full,
            "slug": slug,
            "variant": variant,
            "score": score,
            "scoreDecimal": dec,
            "rank": rank,
            "total": total,
            "hallucinationsPerTask": bd.get("hallucinationsPerTask"),
            "ungatedAllPass": bd.get("ungatedAverageAllPass"),
            "note": lab_note(variant, full, rank, total, bd.get("hallucinationsPerTask"), bd.get("ungatedAverageAllPass")),
        })
    # The chart-default object is one effort setting. The HTML table lists the
    # others. Add a table row only when that base name and effort are not
    # already on an object. 'Max' and 'Max, Default Fallback' are one effort.
    # Matching the full string instead lets the table copy in a second time,
    # and apply then prefers it because its decimal is the rounded percent.
    # Table-only rows have no ungated all-pass figure.
    have = {_lab_setting_key(e["fullName"]) for e in entries}
    for row in re.findall(r"<tr[^>]*>([\s\S]*?)</tr>", src):
        cells = [
            re.sub(r"\s+", " ", html.unescape(re.sub(r"<[^>]+>", " ", c))).strip()
            for c in re.findall(r"<td[^>]*>([\s\S]*?)</td>", row)
        ]
        if len(cells) < 6 or not cells[0].isdigit() or not re.fullmatch(r"\d+(\.\d+)?%", cells[3]):
            continue
        full = cells[2]
        key = _lab_setting_key(full)
        if not full or key in have:
            continue
        have.add(key)
        pm = re.search(r"\(([^)]+)\)\s*$", full)
        variant = _lab_variant(pm.group(1)) if pm else None
        base = re.sub(r"\s*\([^)]*\)\s*$", "", full).strip()
        dec = float(cells[3].rstrip("%"))
        if dec < 0 or dec > 100:
            continue
        hall = float(cells[5]) if re.fullmatch(r"\d+(\.\d+)?", cells[5]) else None
        rank = int(cells[0])
        entries.append({
            "name": base,
            "fullName": full,
            "slug": full,
            "variant": variant,
            "score": dec,
            "scoreDecimal": dec,
            "rank": rank,
            "total": total,
            "hallucinationsPerTask": hall,
            "ungatedAllPass": None,
            "note": lab_note(variant, full, rank, total, hall, None),
        })
    entries.sort(key=lambda e: e["scoreDecimal"], reverse=True)
    if len(entries) < 5:
        raise RuntimeError(f"AA Harvey LAB-AA: only parsed {len(entries)} models")
    return entries


def parse_vals_swebench(src: str):
    islands = re.findall(r'<astro-island[^>]*props="([^"]*)"[^>]*>', src)
    best = None
    for raw in islands:
        blob = html.unescape(raw)
        if '"overall":[0,{' in blob and "accuracy" in blob:
            if best is None or len(blob) > len(best):
                best = blob
    if best is None:
        raise RuntimeError("vals.ai: no astro-island contained an 'overall' accuracy block")
    m = re.search(r'"overall":\[0,\{(.*?)\}\],"1-4 hours"', best)
    if not m:
        raise RuntimeError("vals.ai: 'overall' block found but couldn't isolate it")
    pairs = re.findall(
        r'"([a-zA-Z0-9_.\-/]+)":\[0,\{"accuracy":\[0,([0-9.]+)\]',
        m.group(1),
    )
    if len(pairs) < 10:
        raise RuntimeError(f"vals.ai: only parsed {len(pairs)} model scores, expected 50+")

    def pretty(slug: str) -> str:
        tail = slug.split("/")[-1]
        return " ".join(
            w.capitalize() if not any(c.isdigit() for c in w) else w for w in tail.split("-")
        )

    return [{"name": pretty(slug), "accuracy": float(acc), "slug": slug} for slug, acc in pairs]


TB4_URL = "https://www.vals.ai/benchmarks/terminal-bench-4-1"


def parse_vals_tb4(src: str):
    """Vals Terminal-Bench 4.1: raw overall accuracy per model from the page data,
    joined to the display name and rank in the server-rendered table."""
    islands = re.findall(r'<astro-island[^>]*props="([^"]*)"[^>]*>', src)
    best = None
    for raw in islands:
        blob = html.unescape(raw)
        if '"overall":[0,{' in blob and "accuracy" in blob:
            if best is None or len(blob) > len(best):
                best = blob
    if best is None:
        raise RuntimeError("vals.ai TB4: no astro-island contained an 'overall' accuracy block")
    i = best.find('"overall":[0,{')
    j = best.find('"software":[0,{', i)
    block = best[i:j] if j != -1 else best[i:]
    acc = dict(re.findall(r'"([A-Za-z0-9_.\-/]+)":\[0,\{"accuracy":\[0,([0-9.]+)\]', block))
    rows = re.findall(
        r'<td>(\d+)</td>\s*<th scope="row">\s*<a href="/models/([^"]+)">([^<]+)</a>', src
    )
    out = []
    for rank, href, name in rows:
        slug = href.replace("_", "/", 1)
        if slug not in acc:
            continue
        out.append({
            "name": html.unescape(name).strip(),
            "accuracy": float(acc[slug]),
            "rank": int(rank),
            "slug": slug,
        })
    tm = re.search(r'"total_models":\[0,(\d+)\]', html.unescape(src))
    total = int(tm.group(1)) if tm else len(out)
    for e in out:
        e["total"] = total
    if len(out) < 10:
        raise RuntimeError(f"vals.ai TB4: only parsed {len(out)} rows, expected 30+")
    return out


def top(entries, key, n=10):
    return sorted(
        [e for e in entries if e.get(key) is not None],
        key=lambda e: e[key],
        reverse=True,
    )[:n]


def load_state():
    if STATE_FILE.exists():
        try:
            return json.loads(STATE_FILE.read_text())
        except Exception:
            return None
    return None


def delta_line(label, prev_top10, cur_top10):
    if not prev_top10:
        return None
    prev_names = [n for n, _ in prev_top10]
    cur_names = [n for n, _ in cur_top10]
    lines = []
    if prev_names[:2] != cur_names[:2]:
        lines.append(f"{label} #1/#2 changed: now {cur_names[0]}, {cur_names[1]}")
    new_entrants = [n for n in cur_names if n not in prev_names]
    if new_entrants:
        lines.append(f"{label} new in top 10: {', '.join(new_entrants)}")
    return lines


def fmt_list(pairs, unit=""):
    return "; ".join(f"{n} {s:g}{unit}" for n, s in pairs)


def names_of(pairs):
    return [n for n, _ in pairs]


def seed_change_line(label, seed_pairs, cur_pairs):
    seed_names = names_of(seed_pairs[:2])
    cur_names = names_of(cur_pairs[:2])
    if seed_names == cur_names:
        return f"{label} top2 same as {SEED_ASOF} seed ({seed_names[0]} / {seed_names[1]})"
    return (
        f"{label} top2 vs {SEED_ASOF} seed: was {seed_names[0]} / {seed_names[1]}; "
        f"now {cur_names[0]} / {cur_names[1]}"
    )


def frontier_new_in_top10(aa_top10, arena_top10, swe_top10):
    """Names in today's top-10s that were not on the 18 Aug seed top2s (frontier arrivals)."""
    seed_known = {
        "claude opus 5",
        "opus 5",
        "claude fable 5",
        "fable 5",
        "deepseek v4 pro",
        "v4 pro",
    }
    # Also treat obvious continuations of seed-era names as known
    known_extra = {
        "gpt-5.6 sol",
        "gpt 5.6 sol",
        "grok-4.6",
        "grok 4.6",
        "grok-4.7",
        "grok 4.7",
        "claude sonnet 5.5",
        "sonnet 5.5",
        "claude-sonnet-5.5",
        "gpt-6.1 sol",
        "gpt 6.1 sol",
        "gpt-6.1-sol",
        "gpt-6.2 astra",
        "gpt 6.2 astra",
        "gpt-6.2-astra",
        "gpt-6.2 sol",
        "gpt 6.2 sol",
        "gpt-6.2-sol",
        "gemini 4 argon",
        "gemini 4 carbon",
        "gemini-4-carbon",
        "gemini-4 carbon",
        "gemini-4-hydrogen",
        "gemini-4 hydrogen",
        "gemini 4 hydrogen",
        "gemini-4-neon",
        "gemini-4 neon",
        "gemini 4 neon",
        "gemini-4-argon",
        "gemini-4 argon",
        "kimi-k3",
        "kimi k3",
        "qwen3.8-max",
        "qwen 3.8 max",
        "qwen4-max",
        "qwen4 max",
        "qwen 4 max",
        "mistral large 4",
        "mistral-large-4",
        "mistral large 4 preview",
        "claude haiku 5.5",
        "haiku 5.5",
        "claude-haiku-5.5",
        "beam 1.0",
        "beam-1.0",
        "step 5 preview",
        "step-5",
        "step 5",
        "mimo-v2.6-pro",
        "mimo v2.6 pro",
        "minimax-m3.1-flash",
        "minimax m3.1 flash",
        "gpt-6.1-terra",
        "gpt-6.1 terra",
        "gpt 6.1 terra",
        "ling-3.1-flash-1019",
        "ling 3.1 flash 1019",
        "ling-3.2-air",
        "ling 3.2 air",
        "ling-3.2-flash",
        "ling 3.2 flash",
        "nanbeige-4.3-33b",
        "nanbeige 4.3 33b",
        "ernie-5.5-flash-preview",
        "ernie 5.5 flash preview",
        "inkling-2-small",
        "inkling 2 small",
        "inkling-2-mini",
        "inkling 2 mini",
    }
    known = seed_known | known_extra
    frontier_markers = (
        "fable 5.1",
        "astra",
        "spark",
        "gemini 3.8",
        "3.8 flash",
        "grok 4.7",
        "opus 5.1",
        "sonnet 5.5",
        "6.1 sol",
        "argon",
        "carbon",
        "mistral large 4",
        "haiku 5.5",
    )
    seen = []
    for pairs in (aa_top10, arena_top10, swe_top10):
        for name, _ in pairs:
            low = name.lower()
            if any(m in low for m in frontier_markers) and low not in known:
                if name not in seen:
                    seen.append(name)
    return seen


def main():
    errors = []
    sources = []
    arena_entries = []
    aaii_openlm_entries = []
    aa_entries = []
    aa_version = None
    cyber_entries = []
    swe_entries = []
    tb4_entries = []
    aa_lab_entries = []
    aa_robotics_entries = []

    try:
        openlm_src = fetch("https://openlm.ai/chatbot-arena/")
        openlm = parse_openlm(openlm_src)
        arena_entries = [{"name": e["name"], "elo": e["arena"]} for e in openlm]
        aaii_openlm_entries = [
            {"name": e["name"], "score": e["aaii"]}
            for e in openlm
            if e.get("aaii") is not None
        ]
        sources.append(
            {
                "id": "openlm-arena",
                "name": "OpenLM Arena+",
                "url": "https://openlm.ai/chatbot-arena/",
                "ok": True,
                "rows": len(arena_entries),
            }
        )
    except Exception as e:
        errors.append(f"openlm.ai (Arena + AAII): {e}")
        sources.append(
            {
                "id": "openlm-arena",
                "name": "OpenLM Arena+",
                "url": "https://openlm.ai/chatbot-arena/",
                "ok": False,
                "rows": 0,
                "error": str(e),
            }
        )

    try:
        aa_src = fetch("https://artificialanalysis.ai/leaderboards/models")
        aa_entries = parse_aa_index(aa_src)
        aa_version = aa_index_version(aa_src)
        sources.append(
            {
                "id": "aa-intelligence",
                "name": "Artificial Analysis Intelligence Index",
                "url": "https://artificialanalysis.ai/leaderboards/models",
                "ok": True,
                "rows": len(aa_entries),
                "note": "best effort/variant per model from SSR table; not OpenLM AAII",
            }
        )
    except Exception as e:
        errors.append(f"artificialanalysis.ai (AA Index): {e}")
        sources.append(
            {
                "id": "aa-intelligence",
                "name": "Artificial Analysis Intelligence Index",
                "url": "https://artificialanalysis.ai/leaderboards/models",
                "ok": False,
                "rows": 0,
                "error": str(e),
            }
        )

    # AA Cyber Index: optional. A failure here is logged in sources but does not
    # block the main scrape; the apply step just leaves aa-cyber rows alone.
    try:
        cyber_src = fetch(AA_CYBER_URL)
        cyber_entries = parse_aa_cyber(cyber_src)
        sources.append(
            {
                "id": "aa-cyber",
                "name": "Artificial Analysis Cyber Index",
                "url": AA_CYBER_URL,
                "ok": True,
                "rows": len(cyber_entries),
                "note": "unrounded page-data score, half-up; refusal rates per eval",
            }
        )
    except Exception as e:
        print(f"artificialanalysis.ai (AA Cyber Index): {e}", file=sys.stderr)
        sources.append(
            {
                "id": "aa-cyber",
                "name": "Artificial Analysis Cyber Index",
                "url": AA_CYBER_URL,
                "ok": False,
                "rows": 0,
                "error": str(e),
            }
        )

    try:
        vals_src = fetch("https://www.vals.ai/benchmarks/swebench")
        swe_entries = parse_vals_swebench(vals_src)
        sources.append(
            {
                "id": "vals-swebench",
                "name": "Vals SWE-bench Verified",
                "url": "https://vals.ai/benchmarks/swebench",
                "ok": True,
                "rows": len(swe_entries),
            }
        )
    except Exception as e:
        errors.append(f"vals.ai (SWE-bench Verified): {e}")
        sources.append(
            {
                "id": "vals-swebench",
                "name": "Vals SWE-bench Verified",
                "url": "https://vals.ai/benchmarks/swebench",
                "ok": False,
                "rows": 0,
                "error": str(e),
            }
        )

    # Vals Terminal-Bench 4.0: optional, like AA Cyber. A failure is logged in
    # sources but does not block the main scrape.
    try:
        tb4_src = fetch(TB4_URL)
        tb4_entries = parse_vals_tb4(tb4_src)
        sources.append(
            {
                "id": "vals-tb4",
                "name": "Vals Terminal-Bench 4.0",
                "url": TB4_URL,
                "ok": True,
                "rows": len(tb4_entries),
                "note": "raw page-data accuracy; rank and total from Vals' table",
            }
        )
    except Exception as e:
        print(f"vals.ai (Terminal-Bench 4.0): {e}", file=sys.stderr)
        sources.append(
            {
                "id": "vals-tb4",
                "name": "Vals Terminal-Bench 4.0",
                "url": TB4_URL,
                "ok": False,
                "rows": 0,
                "error": str(e),
            }
        )

    # AA Harvey LAB-AA v1.1: optional, like AA Cyber and TB4.
    try:
        lab_src = fetch(AA_LAB_URL)
        aa_lab_entries = parse_aa_lab(lab_src)
        sources.append(
            {
                "id": "aa-harvey-lab",
                "name": "Artificial Analysis Harvey LAB-AA v1.1",
                "url": AA_LAB_URL,
                "ok": True,
                "rows": len(aa_lab_entries),
                "note": "hallucination-gated all-pass from page data; rank and total from AA's table",
            }
        )
    except Exception as e:
        print(f"artificialanalysis.ai (Harvey LAB-AA): {e}", file=sys.stderr)
        sources.append(
            {
                "id": "aa-harvey-lab",
                "name": "Artificial Analysis Harvey LAB-AA v1.1",
                "url": AA_LAB_URL,
                "ok": False,
                "rows": 0,
                "error": str(e),
            }
        )

    # AA-Robotics v0.1: optional, like Harvey LAB-AA.
    try:
        robo_src = fetch(AA_ROBOTICS_URL)
        aa_robotics_entries = parse_aa_robotics(robo_src)
        sources.append({"id": "aa-robotics", "name": "Artificial Analysis AA-Robotics v0.1", "url": AA_ROBOTICS_URL,
                        "ok": True, "rows": len(aa_robotics_entries), "note": "score row of AA's results table"})
    except Exception as e:
        print(f"artificialanalysis.ai (AA-Robotics): {e}", file=sys.stderr)
        sources.append({"id": "aa-robotics", "name": "Artificial Analysis AA-Robotics v0.1", "url": AA_ROBOTICS_URL,
                        "ok": False, "rows": 0, "error": str(e)})

    if errors:
        for e in errors:
            print(e, file=sys.stderr)
        sys.exit(2)

    arena_top10 = [(e["name"], e["elo"]) for e in top(arena_entries, "elo")]
    aaii_openlm_top10 = [(e["name"], e["score"]) for e in top(aaii_openlm_entries, "score")]
    # collapse variants to best score per model name for tops/deltas
    aa_best_by_name = {}
    for e in aa_entries:
        prev = aa_best_by_name.get(e["name"])
        if prev is None or e["score"] > prev["score"]:
            aa_best_by_name[e["name"]] = e
    aa_top10 = [(e["name"], e["score"]) for e in top(list(aa_best_by_name.values()), "score")]
    swe_top10 = [(e["name"], e["accuracy"]) for e in top(swe_entries, "accuracy")]

    prev = load_state()
    deltas = []
    if prev:
        for label, prev_key, cur10 in [
            ("Arena", "arena", arena_top10),
            ("AA Index", "aa_index", aa_top10),
            ("SWE-bench", "swe", swe_top10),
        ]:
            # fall back to old aaii key once for migration
            prev10 = prev.get(prev_key) or (prev.get("aaii") if prev_key == "aa_index" else None)
            lines = delta_line(label, prev10, cur10)
            if lines:
                deltas.extend(lines)

    today = date.today().isoformat()
    scraped_at = datetime.now(timezone.utc).strftime("%Y-%m-%dT%H:%M:%SZ")
    LOG_DIR.mkdir(parents=True, exist_ok=True)

    # Keep prior notify/delta shape; add aa_index from AA site.
    STATE_FILE.write_text(
        json.dumps(
            {
                "date": today,
                "arena": arena_top10,
                "aaii": aaii_openlm_top10,  # OpenLM column — informational only
                "aa_index": aa_top10,  # Artificial Analysis — authoritative for Overall
                "swe": swe_top10,
            },
            indent=2,
        )
    )

    pull = {
        "asOf": today,
        "scrapedAt": scraped_at,
        "sources": sources,
        "arena": arena_entries,
        "aaii_openlm": aaii_openlm_entries,
        "aa_index_version": aa_version,
        "aa_index": [
            {
                "name": e["name"], "score": e["score"], "note": e.get("note"),
                "scoreDecimal": e.get("scoreDecimal"), "scoreDisplay": e.get("scoreDisplay"),
            }
            for e in aa_entries
        ],
        "aa_cyber": [
            {
                "name": e["name"], "fullName": e["fullName"], "variant": e["variant"],
                "score": e["score"], "scoreDecimal": e["scoreDecimal"],
                "note": e["note"], "refusalKnown": e["refusalKnown"],
                "refusalRates": e["refusalRates"],
            }
            for e in cyber_entries
        ],
        "swe": [
            {"name": e["name"], "accuracy": e["accuracy"]}
            for e in swe_entries
        ],
        "tb4": [
            {"name": e["name"], "accuracy": e["accuracy"], "rank": e["rank"], "total": e["total"]}
            for e in tb4_entries
        ],
        "aa_lab": [
            {
                "name": e["name"], "fullName": e["fullName"], "variant": e["variant"],
                "score": e["score"], "scoreDecimal": e["scoreDecimal"],
                "rank": e["rank"], "total": e["total"], "note": e["note"],
            }
            for e in aa_lab_entries
        ],
        "aa_robotics": [
            {"name": e["name"], "fullName": e["fullName"], "score": e["score"], "scoreDecimal": e["scoreDecimal"],
             "rank": e["rank"], "total": e["total"], "note": e["note"]}
            for e in aa_robotics_entries
        ],
    }
    PULL_FILE.write_text(json.dumps(pull, indent=2))

    seed_lines = [
        seed_change_line("Overall(AA)", SEED_OVERALL, aa_top10),
        seed_change_line("SWE", SEED_SWE, swe_top10),
        seed_change_line("Arena", SEED_ARENA, arena_top10),
    ]
    new_frontier = frontier_new_in_top10(aa_top10, arena_top10, swe_top10)

    msg_lines = [
        f"Ridge briefing {today}",
        f"AA Index top5 (artificialanalysis.ai, best variant): {fmt_list(aa_top10[:5])}",
        f"Arena top5: {fmt_list(arena_top10[:5])}",
        f"SWE-bench top5: {fmt_list(swe_top10[:5], unit='%')}",
        "vs seed: " + " | ".join(seed_lines),
    ]
    if new_frontier:
        msg_lines.append(
            "New frontier names in top 10: " + ", ".join(new_frontier[:8])
        )
    else:
        msg_lines.append("No new frontier names flagged in top 10.")
    msg_lines.extend(board_watch_lines(aa_entries, arena_entries, swe_entries))
    if deltas:
        msg_lines.append("Since last run: " + " | ".join(deltas))
    else:
        msg_lines.append(
            "No rank-1/2 changes or new top-10 entrants since last run."
            if prev
            else "(first run, no delta baseline yet)"
        )

    print("\n".join(msg_lines))


if __name__ == "__main__":
    main()
