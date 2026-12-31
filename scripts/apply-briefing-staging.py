#!/usr/bin/env python3
"""Apply briefing-pull.json to catalog SCORES.

Updates existing score rows and INSERTs new ones when a scrape row matches a
catalog model that has no SCORES entry yet. Unmatched names, ambiguous ties,
non-main Arena junk, duplicate/lower claims, and low-confidence fuzzy large
deltas are still skipped (claim-on-first-match + safety rails from 4f6425b).
"X Thinking" may map to model X when aliased or the Thinking strip matches.
"""
from __future__ import annotations
import json, os, re, subprocess, sys
from pathlib import Path
from decimal import Decimal, ROUND_HALF_UP
REPO = Path(__file__).resolve().parent.parent
PULL_PATH = Path(os.environ.get("RIDGE_PULL_PATH") or (REPO / "logs" / "briefing-pull.json"))
CATALOG_PATH = REPO / "src" / "lib" / "data" / "catalog.ts"
DESK_PATH = REPO / "src" / "lib" / "data" / "desk.ts"
CHANGELOG_PATH = REPO / "src" / "lib" / "data" / "changelog.ts"
LLMS_PATH = REPO / "public" / "llms.txt"
DRY_RUN = "--dry-run" in sys.argv
AA_URL = "https://artificialanalysis.ai/leaderboards/models"
AA_CYBER_URL = "https://artificialanalysis.ai/evaluations/artificial-analysis-cyber-index"
ARENA_URL = "https://openlm.ai/chatbot-arena/"
SWE_URL = "https://vals.ai/benchmarks/swebench"
TB4_URL = "https://www.vals.ai/benchmarks/terminal-bench-4-1"
AA_LAB_URL = "https://artificialanalysis.ai/evaluations/harvey-lab-aa"

# Large-delta safety rails (absolute points). Exceeding these without a
# high-confidence exact/alias match → log and skip.
ARENA_DELTA_MAX = 80
SWE_DELTA_MAX = 5
TB4_DELTA_MAX = 10
AA_DELTA_MAX = 8
LAB_DELTA_MAX = 5
ROBO_DELTA_MAX = 10
AA_ROBO_URL = "https://artificialanalysis.ai/articles/aa-robotics"

# Dated snapshots that replaced an older checkpoint behind the same API name.
# A scraped row only counts for the model when its own name (or variant text)
# carries the snapshot tag, so a board that still lists the older checkpoint can
# never overwrite or re-date the newer one, and the two never mix. Rows without
# the tag are skipped and the scores already on the board keep their stale note.
# "stale" is the note text on scores earned by the older checkpoint; "label" is
# what a row from the new snapshot gets instead.
SNAPSHOT_GATES = {
    # Grok 5 (SpaceX Super Intelligence beta, 2026-12-31). Reject later point
    # releases such as Grok 5.1, including hyphenated AA slugs.
    "grok-5": {
        "pattern": r"(?i)(?<![a-z0-9])grok\s*[-_]?\s*5(?![a-z0-9]|\s*[.\-_]\s*\d|\.\d)",
        "stale": "row not labelled Grok 5",
        "label": "Grok 5",
        "labelNote": False,
    },
    # Muse Ember 1.1 only takes rows that carry "1.1"; plain Muse Ember is the 1.0 row.
    "muse-ember-1.1": {
        "pattern": r"(?i)ember[\s_-]*1[\s._-]*1(?!\d)",
        "stale": "Muse Ember 1.0 row",
        "label": "Muse Ember 1.1",
        "labelNote": False,
    },
    "deepseek-v4.1-flash": {
        "pattern": r"(?<!\d)1017(?!\d)",
        "stale": "September checkpoint, before the 1017 update",
        "label": "1017 snapshot",
    },
    # Arena+ still lists the earlier Ling-3.1-flash; only rows tagged 1019 count.
    # Ling-3.2-flash is a different multimodal model and must never match this row.
    "ling-3.1-flash-1019": {
        "pattern": r"(?<!\d)1019(?!\d)",
        "stale": "earlier Ling-3.1-flash checkpoint",
        "label": "1019 snapshot",
    },
    # DeepSeek-V4.1-Flash-1214 (14 Dec 2026); only rows tagged 1214 count.
    "deepseek-v4.1-flash-1214": {
        "pattern": r"(?<!\d)1214(?!\d)",
        "stale": "1017 snapshot",
        "label": "1214 snapshot",
    },
    # Inkling 2 Small vs Inkling 2 Mini and vs earlier Inkling Small (no Ridge row).
    "inkling-2-small": {
        "pattern": r"(?i)inkling\s*[-_]?2\s*[-_]?small",
        "stale": "row not labelled Inkling 2 Small",
        "label": "Inkling 2 Small",
        "labelNote": False,
    },
    # Inkling 2 Mini must not take Inkling 2 Small, earlier Inkling/Inkling Small,
    # or the variable-loop research variant shipped alongside it.
    "inkling-2-mini": {
        "pattern": r"(?i)inkling\s*[-_]?2\s*[-_]?mini",
        "stale": "row not labelled Inkling 2 Mini",
        "label": "Inkling 2 Mini",
        "labelNote": False,
    },
    # Gemini 4 Carbon and Argon share the "gemini 4" stem; only rows that say
    # Carbon may land on the Carbon row, so an Argon row can never be copied over.
    "gemini-4-carbon": {
        "pattern": r"(?i)carbon",
        "stale": "row not labelled Carbon",
        "label": "Carbon",
        "labelNote": False,
    },
    # GPT-6.2 Astra / Sol (17 Nov 2026) share stems with GPT-6 Astra, GPT-6 Sol and
    # GPT-6.1 Sol. A "6.2" row may only land on a 6.2 row, and never on the older ones.
    "gpt-6.2-astra": {"pattern": r"6[.\-]2", "stale": "row not labelled 6.2", "label": "GPT-6.2", "labelNote": False},
    # GPT-6.3 Astra (11 Dec 2026) only takes rows that say 6.3 (AA slug gpt-6-3-astra).
    "gpt-6.3-astra": {"pattern": r"6[.\-_\s]3(?!\d)", "stale": "row not labelled 6.3", "label": "GPT-6.3", "labelNote": False},
    # Nex N3-Flash-Preview shares "Flash Preview" with other labs (SWE-bench
    # "Gemini 3 Flash Preview" matched it as contains). Only names that say Nex land here.
    "nex-n3-flash-preview": {"pattern": r"(?i)\bnex\b", "stale": "row not labelled Nex", "label": "Nex", "labelNote": False},
    "gpt-6.2-sol": {"pattern": r"6[.\-]2", "stale": "row not labelled 6.2", "label": "GPT-6.2", "labelNote": False},
    "gpt-6-astra": {"pattern": r"^(?!.*6[.\-\s_][23](?!\d))", "stale": "GPT-6.2/6.3 row", "label": "not 6.2/6.3", "labelNote": False},
    "gpt-6-sol": {"pattern": r"^(?!.*6[.\-][12])", "stale": "GPT-6.1/6.2 row", "label": "not 6.1/6.2", "labelNote": False},
    "gpt-6.1-sol": {"pattern": r"^(?!.*6[.\-]2)", "stale": "GPT-6.2 row", "label": "not 6.2", "labelNote": False},
    # Step 5 Preview vs Step 5. AA, AA Cyber and Vals label the preview
    # "Step 5 Preview"; Arena+ lists the preview as plain "Step-5" (hyphen).
    # AA's plain "Step 5" (space) is the generally available model (row step-5).
    "step-5-preview": {
        "pattern": r"(?i)(preview|^step-5(\s|$))",
        "stale": "row not labelled Step 5 Preview",
        "label": "Step 5 Preview",
        "labelNote": False,
    },
    # The GA model only accepts "Step 5" with a space, and never a Preview
    # name or Arena+'s hyphenated "Step-5".
    "step-5": {
        "pattern": r"(?i)(?!.*preview)step\s+5(\s|$)",
        "stale": "row not labelled Step 5",
        "label": "Step 5",
        "labelNote": False,
    },
    # ERNIE 5.5 Flash Preview: only rows that say ERNIE 5.5 Flash; never ERNIE 5.1 / 5.0
    # or the 5.5 Flash Base checkpoint (see NAME_EXCLUDES).
    "ernie-5.5-flash-preview": {
        "pattern": r"(?i)ernie\s*[-_]?5\s*[.\-]\s*5\s*[-_ ]?flash",
        "stale": "row not labelled ERNIE 5.5 Flash",
        "label": "ERNIE 5.5 Flash",
        "labelNote": False,
    },
    # Ling-3.2-air must not take Ling-3.2-flash, Ling-3.1-flash, Ling-3.0-flash-VL
    # or LingSante-3.1-air-VL (same 124B / 5.5B class, also "air").
    # Hy4 flash (row hy4-flash) only takes rows that say Hy4 flash; never full Hy4,
    # Hy4 Preview or the flash base checkpoint (see NAME_EXCLUDES).
    "hy4-flash": {
        "pattern": r"(?i)hy4\s*[-_]?\s*flash",
        "stale": "row not labelled Hy4 flash",
        "label": "Hy4 flash",
        "labelNote": False,
    },
    "ling-3.2-air": {
        "pattern": r"(?i)ling\s*[-_]?3\s*[.]\s*2\s*[-_]?air",
        "stale": "row not labelled Ling-3.2-air",
        "label": "Ling-3.2-air",
        "labelNote": False,
    },
    # Ling-3.2-flash (inclusionAI, 560B / 25B, no weights) only takes rows that say
    # Ling 3.2 flash; never Ling-3.2-air, Ling-3.1-flash-1019 or LingSante.
    # Ling-3.3-flash (inclusionAI, MIT weights 2026-12-24) only takes rows that say
    # Ling 3.3 flash; never Ling-3.2-flash, Ling-3.2-air, Ling-3.1-flash-1019 or LingSante.
    "ling-3.3-flash": {
        "pattern": r"(?i)ling\s*[-_]?3\s*[.]\s*3\s*[-_ ]?flash",
        "stale": "row not labelled Ling-3.3-flash",
        "label": "Ling-3.3-flash",
        "labelNote": False,
    },
    # Xing4.1-Flash (China Telecom, Apache 2.0 weights 2026-12-30) only takes rows
    # that say Xing4.1 Flash, including AA's slug xing4-1-flash.
    "xing4.1-flash": {
        "pattern": r"(?i)(?<![a-z0-9])xing\s*[-_]?\s*4\s*[.\-]\s*1\s*[-_ ]?\s*flash(?![a-z])",
        "stale": "row not labelled Xing4.1-Flash",
        "label": "Xing4.1-Flash",
        "labelNote": False,
    },
    "ling-3.2-flash": {
        "pattern": r"(?i)ling\s*[-_]?3\s*[.]\s*2\s*[-_ ]?flash",
        "stale": "row not labelled Ling-3.2-flash",
        "label": "Ling-3.2-flash",
        "labelNote": False,
    },
}

NOTE_GUARDS = json.loads((Path(__file__).resolve().parent / "note-guards.json").read_text())

# Scraped names that must never land on these catalog rows, even if a snapshot
# tag happens to be present. Ling-3.2-flash is not Ling-3.1-flash-1019.
NAME_EXCLUDES = {
    # Grok 5 launched as a beta, so Beta is allowed; separate variants are not.
    "grok-5": r"(?i)(?<![a-z])(mini|fast|heavy|code|coding|base|preview|distill(?:ed)?|multi[-_ ]?agent|imagine|voice|nano|flash|lite)(?![a-z])",
    # Xing4.1-Flash is the released model, not Xing4.1-Preview or a Base checkpoint.
    "xing4.1-flash": r"(?i)(?<![a-z])(preview|base|distill(?:ed)?)(?![a-z])",
    "ling-3.1-flash-1019": r"(?i)3\s*[.]\s*2",
    # Full Hy4 must never take Hy4 flash or Hy4 preview board rows.
    "hy4": r"(?i)\b(flash|preview)\b",
    # Inkling 2 Mini / Small must never take each other or the variable-loop research variant.
    "inkling-2-mini": r"(?i)(\bsmall\b|varloop|variable[-_ ]?loop|tml-d24)",
    "inkling-2-small": r"(?i)(\bmini\b|varloop|variable[-_ ]?loop|tml-d24)",
    # ERNIE 5.5 Flash Preview is not the Base checkpoint.
    "ernie-5.5-flash-preview": r"(?i)\bbase\b",
    # Ling-3.2-air is not LingSante, not Ling-3.2-flash, and not the 3.1 / 3.0 Ling lines.
    "ling-3.2-air": r"(?i)(sante|flash|\b3\s*[.]\s*1\b|\b3\s*[.]\s*0\b)",
    # Ling-3.3-flash is not LingSante, not Ling-3.2-air, and not the 3.2 / 3.1 / 3.0 Ling lines.
    "ling-3.3-flash": r"(?i)(sante|\bair\b|\b3\s*[.]\s*2\b|\b3\s*[.]\s*1\b|\b3\s*[.]\s*0\b|\b1019\b)",
    # Ling-3.2-flash is not LingSante, not Ling-3.2-air, and not the 3.1 / 3.0 Ling lines.
    "ling-3.2-flash": r"(?i)(sante|\bair\b|\b3\s*[.]\s*1\b|\b3\s*[.]\s*0\b|\b1019\b)",
    # Step 5 (GA) must never take Step 5 Preview board rows.
    "step-5": r"(?i)preview",
    # Hy4 flash is not Hy4 Preview or the Hy4-flash-base checkpoint.
    "hy4-flash": r"(?i)\b(preview|base)\b",
    # MiniMax M4 is not M3.1 Flash or any M3 line.
    "minimax-m4": r"(?i)(flash|\bm3\b|\b3\s*[.]\s*1\b)",
    # M3.1 Flash must never take M4 board rows.
    "minimax-m3.1-flash": r"(?i)\bm4\b",
    # Qwen4-Max must never take the 35B-A3B open-weights row.
    "qwen-4-max": r"(?i)(35\s*b|\ba3b\b)",
    # Qwen4-35B-A3B is not Qwen4-Max or the Qwen3.8 line.
    "qwen-4-35b-a3b": r"(?i)(\bmax\b|3\s*[.]\s*8)",
    # Muse Ember (1.0, released 9 Nov) must never take Muse Ember 1.1 board rows
    # (Vals writes "Ember 1.1", AA slug muse-ember-1-1). Fireworks' "Ember-1" is neither.
    "muse-ember": r"(?i)ember[\s_-]*1[\s._-]*1(?!\d)",
    # DeepSeek-V4.1-Flash-1214 (14 Dec 2026) is a newer checkpoint with its own row.
    # The 1017 snapshot gate reads the name plus the variant hint, so a 1214 row
    # whose hint mentions 1017 could otherwise land on the 1017 row.
    "deepseek-v4.1-flash": r"(?<!\d)1214(?!\d)",
    # The 1214 row never takes 1017 snapshot listings.
    "deepseek-v4.1-flash-1214": r"(?<!\d)1017(?!\d)",
    # Nex N3-Flash-Preview is not the open base checkpoints (Nex N3-266B-Base,
    # Nex-N3-266B-Phase3) or the older Nex-N2 line (Nex-N2-Pro, Nex-N2.6).
    "nex-n3-flash-preview": r"(?i)(\bbase\b|phase[\s_-]*3|266\s*b|nex[\s_-]*n?2)",
}


def archived_boards(catalog_src):
    """Board ids whose name says "(archived)". The scrape never writes scores or dates to them."""
    return set(re.findall(r'id: "([^"]+)",\s*\n\s*name: "[^"]*\(archived\)', catalog_src))


def archived_block(catalog_src, bid):
    m = re.search(r'\{\s*id: "' + re.escape(bid) + r'",[\s\S]*?\n  \}', catalog_src)
    return m.group(0) if m else None


def guard_note(model_id, benchmark_id, note):
    """Enforce scripts/note-guards.json: drop banned segments, keep protected prefixes."""
    if not note:
        note = ""
    for b in NOTE_GUARDS.get("bannedFragments", []):
        if b.get("benchmarkId") in (None, benchmark_id) and b.get("modelId") in (None, model_id) and b["fragment"] in note:
            note = "; ".join(p for p in note.split("; ") if b["fragment"] not in p)
    for g in NOTE_GUARDS.get("protectedPrefixes", []):
        if g["modelId"] == model_id and g["benchmarkId"] == benchmark_id and not note.startswith(g["prefix"]):
            note = f'{g["prefix"]}; {note}' if note else g["prefix"]
    return note or None


# Dated snapshot suffixes (MMDD, as in Vals' "Qwen 3.8 Max 0902" or
# "DeepSeek V4 Pro 0813"). match_model strips a trailing 4-digit tag before
# matching, so "Qwen 3.8 Max 0902" arrived as plain "Qwen 3.8 Max" and, being
# the higher score, claimed the undated row. A dated row now stays off an
# undated catalog row unless that row is known to be scored from the dated
# listing. A catalog row whose own id, name or aliases carry the tag (the
# 1017 and 1019 snapshot rows) is dated itself and keeps its rows.
_DATE_TAG = r"(0[1-9]|1[0-2])(0[1-9]|[12]\d|3[01])"
_TRAILING_DATE_RE = re.compile(r"[\s_\-]+" + _DATE_TAG + r"\s*$")
_PAREN_DATE_RE = re.compile(r"\(\s*" + _DATE_TAG + r"\s*\)\s*$")
# Undated rows that Ridge scores from a dated listing on the boards.
DATED_LISTING_OK = {
    # AA and Vals list DeepSeek V4 Pro only as "DeepSeek V4 Pro 0813".
    "deepseek-v4-pro": {"0813"},
}

def dated_snapshot_mismatch(scraped_name, model):
    """True when SCRAPED_NAME carries a trailing MMDD snapshot tag that the
    undated catalog MODEL does not stand for."""
    name = (scraped_name or "").strip()
    m = _TRAILING_DATE_RE.search(name) or _PAREN_DATE_RE.search(name)
    if not m:
        return False
    tag = m.group(1) + m.group(2)
    own = " ".join([model["id"], model["name"], model["shortName"], *model["aliases"]])
    if re.search(r"(?<!\d)" + tag + r"(?!\d)", own):
        return False
    return tag not in DATED_LISTING_OK.get(model["id"], set())

def snapshot_note(model_id, note):
    """Swap the stale-checkpoint text in a score note for the snapshot label."""
    gate = SNAPSHOT_GATES.get(model_id)
    if not gate or gate.get("labelNote") is False:
        return note
    n = re.sub(r"(?:;\s*|\s+)?" + re.escape(gate["stale"]) + r"\.?", "", note or "").strip()
    label = gate["label"]
    if label in n:
        return n
    if not n:
        return label
    return f"{n} {label}." if n.endswith(".") else f"{n}; {label}"

def die(msg, code=1):
    print(msg, file=sys.stderr)
    raise SystemExit(code)

def normalize(s):
    s = (s or "").lower()
    s = re.sub(r"[\u2705]", "", s)
    s = re.sub(r"\([^)]*\)", " ", s)
    s = re.sub(r"[^a-z0-9]+", " ", s)
    s = re.sub(r"\b(claude|gpt|google|gemini|muse|meta|deepseek|kimi|qwen|glm)\b", " ", s)
    return re.sub(r"\s+", " ", s).strip()


BRANDS = (
    "claude", "gpt", "gemini", "gemma", "grok", "muse", "spark", "kimi", "qwen",
    "glm", "deepseek", "llama", "command", "sonnet", "opus", "fable", "astra",
    "sol", "terra", "luna", "phi", "step", "intellect", "mistral", "nova", "mimo",
    "minimax",
)

def brands_in(s):
    low = (s or "").lower()
    return {b for b in BRANDS if b in low}

def version_tokens(s):
    """Whole version tokens only (no substring digit tricks)."""
    return re.findall(r"\d+(?:\.\d+)+|\d+", (s or "").lower())

def versions_compatible(scraped_name, model):
    """Require at least one exact shared version token when both sides have versions."""
    vs = set(version_tokens(re.sub(r"\([^)]*\)", " ", scraped_name or "")))
    vm = set(version_tokens(f"{model['name']} {model['shortName']} {model['id']}"))
    if not vs or not vm:
        return True
    return bool(vs & vm)

def brands_compatible(scraped_name, model):
    sb = brands_in(scraped_name)
    mb = brands_in(model["name"] + " " + model["id"] + " " + " ".join(model["aliases"]))
    if sb and mb and sb.isdisjoint(mb):
        return False
    return True

def arena_row_skippable(name):
    """Skip Arena rows that are style-control / deprecated / clearly non-main."""
    n = (name or "").lower()
    if re.search(r"style[\s-]?control", n):
        return True
    if re.search(r"\bdeprecated\b", n):
        return True
    # Ancient single-digit Claude (Claude-1 / Claude-2) — not frontier Fable/Opus
    if re.match(r"^claude[\s_-]*[12]\b", n):
        return True
    return False

def parse_models(src):

    models = []
    for m in re.finditer(
        r'm\(\{\s*id:\s*"([^"]+)"\s*,\s*name:\s*"([^"]+)"\s*,\s*shortName:\s*"([^"]+)"[\s\S]*?aliases:\s*\[([^\]]*)\]',
        src,
    ):
        aliases = re.findall(r'"([^"]+)"', m.group(4))
        models.append({"id": m.group(1), "name": m.group(2), "shortName": m.group(3), "aliases": aliases})
    # status can sit before or after aliases, so read it per m({...}) block.
    status_by_id = {}
    for block in re.split(r"\bm\(\{", src)[1:]:
        mid = re.search(r'^\s*id:\s*"([^"]+)"', block)
        st = re.search(r'\n\s*status:\s*"([^"]+)"', block.split("\n  }),")[0])
        if mid and st:
            status_by_id[mid.group(1)] = st.group(1)
    for model in models:
        model["status"] = status_by_id.get(model["id"])
    if len(models) < 5:
        die(f"failed to parse MODELS (got {len(models)})")
    return models

def parse_scores(src):
    scores = []
    for m in re.finditer(
        r's\(\s*"([^"]+)"\s*,\s*"([^"]+)"\s*,\s*([0-9.]+)\s*,\s*"([^"]*)"\s*,\s*"([^"]*)"\s*,\s*"([^"]*)"(?:\s*,\s*"([^"]*)")?\s*\)',
        src,
    ):
        scores.append({
            "modelId": m.group(1), "benchmarkId": m.group(2), "value": float(m.group(3)),
            "sourceName": m.group(4), "sourceUrl": m.group(5), "asOf": m.group(6),
            "note": m.group(7), "raw": m.group(0),
        })
    return scores

def is_high_confidence(why, score):
    return why in (
        "exact", "exact-norm", "exact-alias", "exact-short",
        "thinking-strip", "thinking-alias",
    ) or score >= 95

def score_confidence(scraped_name, model, variant_hint):
    sn = normalize(scraped_name)
    candidates = [normalize(x) for x in [model["id"], model["name"], model["shortName"], *model["aliases"]]]
    mid = model["id"]
    # Snapshot / name gates belong here, before exact alias matches, so a
    # colliding id (Arena+ "Step-5" vs catalog id step-5) can lose to the
    # preview row instead of winning match_model and then being skipped.
    raw_for_gates = f"{scraped_name} {variant_hint or ''}"
    # AA's model slug writes the version with a hyphen (muse-ember-1-1). Version
    # tokens read "1-1" as 1 and 1, so map that exact slug to the 1.1 row.
    if (scraped_name or "").strip().lower() == "muse-ember-1-1":
        scraped_name = "muse-ember-1.1"
    # Same for the GPT Astra slugs (gpt-6-3-astra, gpt-6-2-astra).
    slug = (scraped_name or "").strip().lower()
    for v in ("2", "3"):
        if slug in (f"gpt-6-{v}-astra", f"openai/gpt-6-{v}-astra"):
            scraped_name = f"gpt-6.{v}-astra"
    # AA also writes Xing4.1-Flash as the slug xing4-1-flash.
    if (scraped_name or "").strip().lower() in ("xing4-1-flash", "xingchen-agi/xing4-1-flash"):
        scraped_name = "xing4.1-flash"
    exclude = NAME_EXCLUDES.get(mid)
    if exclude and re.search(exclude, raw_for_gates):
        return 0, "name-exclude"
    gate = SNAPSHOT_GATES.get(mid)
    if gate and not re.search(gate["pattern"], raw_for_gates):
        return 0, "snapshot-gate"
    # Spark max vs xhigh: gate BEFORE alias exact-match (aliases collide on base name)
    if mid.startswith("muse-spark"):
        raw_slug = (scraped_name or "").strip().lower()
        # AA writes the version with hyphens. muse-spark-1-3 is the max release
        # page; xhigh is muse-spark-1-3-xhigh. Version tokens read "1-3" as 1 and
        # 3, which do not match 1.3, so an alias alone never lands.
        if raw_slug == "muse-spark-1-3":
            if mid == "muse-spark-1.3-max":
                return 100, "exact"
            return 0, "aa slug muse-spark-1-3 is the max release"
        if raw_slug == "muse-spark-1-3-xhigh":
            if mid == "muse-spark-1.3":
                return 100, "exact"
            return 0, "aa slug muse-spark-1-3-xhigh"
        v = (variant_hint or scraped_name or "").lower()
        if mid.endswith("-max"):
            if not re.search(r"\bmax\b", v):
                return 0, "spark-max needs max variant"
        elif re.search(r"\bmax\b", v) and not re.search(r"\bxhigh\b", v):
            return 0, "spark-xhigh rejected max-only"
    # Models whose id/name includes max should see max in the scrape
    # (check name AND variant hint — notes like "best listed row" must not hide Max in the title)
    if re.search(r"\bmax\b", model["id"] + " " + model["name"].lower()):
        v = f"{variant_hint or ''} {scraped_name or ''}".lower()
        if not re.search(r"\bmax\b", v):
            return 0, "max-model needs max token"

    if not brands_compatible(scraped_name, model):
        return 0, "brand-mismatch"
    if not versions_compatible(scraped_name, model):
        return 0, "version-mismatch"

    # Exact on normalized id / name / shortName / aliases
    raw_lower = re.sub(r"\s+", " ", re.sub(r"\([^)]*\)", " ", (scraped_name or "").lower())).strip()
    exact_raw = {model["id"].lower(), model["name"].lower(), model["shortName"].lower(), *[a.lower() for a in model["aliases"]]}
    if raw_lower in exact_raw or (scraped_name or "").strip().lower() in exact_raw:
        return 100, "exact"
    if sn and sn in candidates:
        # Avoid ultra-short alias traps (e.g. alias "k3" vs random "...3")
        if len(sn) <= 2:
            return 0, "short-norm"
        return 100, "exact-norm"

    # Reject contains when scraped norm is tiny / digits-only (Claude-1 → "1" ⊂ "fable 5 1")
    if not sn or len(sn) <= 2 or sn.isdigit():
        return 0, "too-short"

    # Past exact matching, a versioned model needs a version in the scraped name.
    # match_model strips trailing 4-digit dates, so "Mistral-Large-2411" (and Vals'
    # "Mistral Large 2512") reach here as bare "Mistral Large" and would otherwise
    # contain-match "Mistral Large 4".
    model_versions = version_tokens(f"{model['name']} {model['shortName']} {model['id']}")
    if model_versions and not version_tokens(re.sub(r"\([^)]*\)", " ", scraped_name or "")):
        return 0, "version-missing"

    best, why = 0, "none"
    for c in candidates:
        if not c or len(c) <= 2:
            continue
        if c == sn:
            return 100, "exact-norm"
        if sn in c or c in sn:
            # contained side must be meaningful
            shorter = sn if len(sn) <= len(c) else c
            if len(shorter) < 4 and not re.search(r"\d", shorter):
                continue
            ratio = min(len(c), len(sn)) / max(len(c), len(sn))
            # Prefer near-equal contains (Deepseek v4 Pro ⊂ Deepseek v4 Pro 0813)
            sc = 80 + round(ratio * 15)
            if sc > best:
                best, why = sc, "contains"

    # Token overlap — stricter: need brand overlap when model has brands,
    # and solid coverage (not a single shared digit).
    sb, mb = brands_in(scraped_name), brands_in(model["name"] + " " + model["id"] + " " + " ".join(model["aliases"]))
    if mb and not (sb & mb):
        # No shared brand → do not allow weak token matches
        return (best, why) if best >= 80 else (0, "token-no-brand")

    raw_tokens = [
        t.replace(".", "")
        for t in re.sub(r"[^a-z0-9.]+", " ", re.sub(r"\([^)]*\)", " ", scraped_name.lower())).split()
        if t and t not in {"thinking", "instruct", "preview", "it", "chat"}
    ]
    # Drop bare brand tokens from comparison set noise
    st = {t for t in (set(raw_tokens) | set(sn.split())) if t and not t.isdigit()}
    st_digits = {t for t in raw_tokens if any(ch.isdigit() for ch in t)}
    st = st | st_digits

    for c in candidates:
        if not c or len(c) <= 2:
            continue
        ct = set(c.split())
        if not ct:
            continue
        # Ignore pure brand-only candidate tokens already stripped by normalize
        inter_tokens = []
        for t in ct:
            if t in st or any(t == x for x in st):
                inter_tokens.append(t)
            elif any((not t.isdigit() and not x.isdigit() and (t in x or x in t) and min(len(t), len(x)) >= 3) for x in st):
                inter_tokens.append(t)
        inter = len(set(inter_tokens))
        if inter == 0:
            continue
        # Single shared numeric token alone is not enough (Step-3 vs k3)
        if inter == 1:
            only = next(iter(set(inter_tokens)))
            if only.isdigit() or len(only) <= 2:
                continue
        jaccard = inter / len(ct | st)
        coverage = inter / len(ct)
        sc = round(coverage * 55 + jaccard * 35)
        if mb and sb & mb:
            sc += 5
        if sc > best:
            best, why = sc, f"token({inter}/{len(ct)})"
    return best, why

_VARIANT_RE = re.compile(r"\bvariant:", re.I)

def keep_variant(benchmark_id, prev_note, next_note):
    """AA lists some models with no bracketed variant (e.g. "Mistral Large 4 Preview").
    Those scrape as "best listed row" on the Index and with no "variant:" lead on
    Cyber. Keep the variant already on the board instead of stripping it. On Cyber,
    keep the "variant: X." lead but take the fresh refusal read after it."""
    if benchmark_id not in ("aa-intelligence", "aa-cyber"):
        return next_note
    if not prev_note or not _VARIANT_RE.search(prev_note):
        return next_note
    if next_note and _VARIANT_RE.search(next_note):
        return next_note
    if benchmark_id == "aa-intelligence" or not next_note:
        return prev_note
    m = re.match(r"^\s*(variant:[^.]*\.)", prev_note, re.I)
    return f"{m.group(1)} {next_note}".strip() if m else prev_note

def dot_claude_versions(name):
    """Vals slugs render Claude versions with spaces or underscores ("Claude Sonnet 5 5").
    Re-dot them so "Sonnet 5 5" is read as 5.5 and never fuzzy-matches Sonnet 5
    (same for "Opus 5 5" vs Opus 5)."""
    return re.sub(
        r"(?<![a-z])(opus|sonnet|haiku|fable|mythos)[\s_-]+(\d{1,2})[\s_-]+(\d{1,2})(?!\d)",
        r"\1 \2.\3",
        name or "",
        flags=re.I,
    )

def match_model(scraped_name, models, variant_hint):
    dated_name = dot_claude_versions(scraped_name)
    scraped_name = re.sub(r"\s*\b\d{4}\b\s*$", "", scraped_name or "").strip()
    # Keep a stripped MMDD tag visible to the snapshot gates and name excludes
    # in score_confidence, so "DeepSeek V4.1 Flash 1214" can reach the 1214 row.
    tag_m = _TRAILING_DATE_RE.search((dated_name or "").strip())
    if tag_m:
        variant_hint = f"{variant_hint or ''} {tag_m.group(1)}{tag_m.group(2)}".strip()
    thinking_base = None
    tm = re.match(r"^(.*?)\s+Thinking\s*$", scraped_name or "", re.I)
    if tm:
        thinking_base = tm.group(1).strip()
    ranked = []
    for model in models:
        sc, why = score_confidence(scraped_name, model, variant_hint)
        if thinking_base:
            sc2, why2 = score_confidence(thinking_base, model, variant_hint)
            aliases_l = {a.lower() for a in model["aliases"]}
            full_l = (scraped_name or "").lower()
            aliased_thinking = full_l in aliases_l or full_l in {
                (model["name"] + " Thinking").lower(),
                (model["shortName"] + " Thinking").lower(),
            }
            # Accept Thinking→base when alias lists Thinking name, or base is exact
            if aliased_thinking and sc2 >= 80:
                if sc2 >= sc:
                    sc, why = sc2, "thinking-alias"
            elif is_high_confidence(why2, sc2) and sc2 > sc:
                sc, why = sc2, "thinking-strip"
            elif sc2 >= 100 and sc2 > sc:
                sc, why = sc2, "thinking-strip"
        ranked.append((sc, why, model))
    ranked.sort(key=lambda x: -x[0])
    # Prefer exact / strong matches; reject weak fuzzy
    if not ranked or ranked[0][0] < 80:
        return None
    top_sc, top_why, top = ranked[0]
    # Non-exact fuzzy must clear a higher bar and prove brand+version
    if not is_high_confidence(top_why, top_sc):
        if top_sc < 88:
            return None
        if not brands_compatible(scraped_name, top) or not versions_compatible(scraped_name, top):
            return None
        # contains with strong ratio only
        if top_why == "contains" and top_sc < 90:
            return None
        if top_why.startswith("token") and top_sc < 92:
            return None
    if len(ranked) > 1:
        sec_sc, _, sec = ranked[1]
        if (sec_sc >= top_sc - 5 and sec["id"] != top["id"]
            and not (top["id"].startswith("muse-spark") and sec["id"].startswith("muse-spark"))):
            # Exact top beats near-tied fuzzy second
            if is_high_confidence(top_why, top_sc) and sec_sc < 95:
                pass
            else:
                return {"ambiguous": True, "top": top, "second": sec}
    if dated_snapshot_mismatch(dated_name, top):
        return None
    return {"model": top, "score": top_sc, "why": top_why}

def format_snapshot_label(iso):
    y, m, d = map(int, iso.split("-"))
    months = ["January","February","March","April","May","June","July","August","September","October","November","December"]
    return f"{d} {months[m - 1]} {y}"

def format_num(n):
    if float(n).is_integer():
        return str(int(n))
    t = round(float(n) * 10) / 10
    if float(t).is_integer():
        return str(int(t))
    return f"{t:.1f}"

def fmt_score(n, benchmark_id):
    """Value as written to catalog.ts. Terminal-Bench 4.0 keeps two decimals
    (Vals' raw figure, half-up); every other board keeps format_num."""
    if benchmark_id == "terminal-bench-4-1":
        d = Decimal(str(n)).quantize(Decimal("0.01"), rounding=ROUND_HALF_UP)
        return str(int(d)) if d == d.to_integral() else format(d.normalize(), "f")
    return format_num(n)

_HIST_RANK_RE = re.compile(
    r"#\d+ of \d+(?= on \d{1,2} [A-Z][a-z]+\b)"
)


def robotics_rank_note(old, rank, total):
    """Refresh the current "#N of M" in an AA-Robotics note.

    A historical rank tied to a date ("#1 of 10 on 17 November, now #2 of 11")
    is never rewritten: when the note has "now #N of M", only that part moves,
    and a dated rank is skipped when picking the rank to refresh.
    """
    tag = f"#{rank} of {total}"
    if not old:
        return tag
    now = re.search(r"\bnow #\d+ of \d+", old)
    if now:
        return old[: now.start()] + "now " + tag + old[now.end():]
    for m in re.finditer(r"#\d+ of \d+", old):
        if _HIST_RANK_RE.match(old, m.start()):
            continue
        return old[: m.start()] + tag + old[m.end():]
    if _HIST_RANK_RE.search(old):
        # Only a historical dated rank: keep it and append the current rank.
        return f"{old}; now {tag}"
    return f"{tag}; {old}"


def aa_version_key(label):
    """(major, minor) of an AA Index version label; patch levels (v5.0.2) stay in the v5.0 series."""
    if not label:
        return None
    m = re.search(r"v?(\d+)(?:\.(\d+))?", str(label))
    if not m:
        return None
    return (int(m.group(1)), int(m.group(2) or 0))


def ridge_aa_version(catalog_src):
    """Version label of Ridge's live aa-intelligence board, e.g. "v5.0"."""
    m = re.search(r'id: "aa-intelligence",\s*name: "([^"]+)"', catalog_src)
    if not m:
        return None
    v = re.search(r"v\d+(?:\.\d+)*", m.group(1))
    return v.group(0) if v else None


def aa_version_block_reason(pull, catalog_src):
    """Why the aa-intelligence bucket must be skipped, or None when versions agree.

    Ridge never mixes AA Intelligence Index versions in one column. If AA's live
    version (recorded by briefing.py as pull["aa_index_version"]) is a different
    series from Ridge's board label, or cannot be read, the AA scores are not applied.
    """
    ridge = ridge_aa_version(catalog_src)
    live = pull.get("aa_index_version")
    rk = aa_version_key(ridge)
    lk = aa_version_key(live)
    if rk is None:
        return f"Ridge aa-intelligence board label carries no version ({ridge!r})"
    if lk is None:
        return f"AA live Intelligence Index version not recorded in the pull ({live!r}); Ridge board is {ridge}"
    if lk != rk:
        return f"AA live Intelligence Index is {live}, Ridge aa-intelligence column is {ridge}"
    return None


_UNGATED_RE = re.compile(r"\d+(?:\.\d+)?% before the hallucination gate")

def tb4_note(prev_note, rank, total):
    """Refresh the "#N of M" rank in a Terminal-Bench 4.0 note and keep the rest."""
    if not rank or not total:
        return prev_note
    if not prev_note:
        return f"Mini-SWE-agent; #{rank} of {total}"
    if re.search(r"#\d+ of \d+", prev_note):
        return re.sub(r"#\d+ of \d+", f"#{rank} of {total}", prev_note, count=1)
    return prev_note

def values_differ(a, b, benchmark_id):
    if benchmark_id == "terminal-bench-4-1":
        return abs(a - b) >= 0.005
    if benchmark_id in ("swe-bench", "harvey-lab-aa", "aa-robotics"):
        return abs(a - b) >= 0.05
    if benchmark_id == "arena-elo":
        return abs(a - b) >= 0.5
    return abs(a - b) >= 0.5

def replace_score_call(catalog_src, existing, next_row):
    note = next_row.get("note")
    note_part = f', "{note}"' if note else ""
    if note and '"' in note:
        note_part = ', "' + note.replace('"', '\\"') + '"'
    replacement = (
        f's("{next_row["modelId"]}", "{next_row["benchmarkId"]}", {fmt_score(next_row["value"], next_row["benchmarkId"])}, '
        f'"{next_row["sourceName"]}", "{next_row["sourceUrl"]}", "{next_row["asOf"]}"{note_part})'
    )
    if existing["raw"] not in catalog_src:
        die(f'could not locate score for {existing["modelId"]}/{existing["benchmarkId"]}')
    return catalog_src.replace(existing["raw"], replacement, 1)


def insert_score_call(catalog_src, next_row):
    """Insert a new s(...) call into SCORES, grouped with the same benchmark."""
    note = next_row.get("note")
    note_part = f', "{note}"' if note else ""
    if note and '"' in note:
        note_part = ', "' + note.replace('"', '\\"') + '"'
    line = (
        f'  s("{next_row["modelId"]}", "{next_row["benchmarkId"]}", {fmt_score(next_row["value"], next_row["benchmarkId"])}, '
        f'"{next_row["sourceName"]}", "{next_row["sourceUrl"]}", "{next_row["asOf"]}"{note_part}),'
    )
    bench = next_row["benchmarkId"]
    last = None
    for m in re.finditer(
        rf'^\s*s\(\s*"[^"]+"\s*,\s*"{re.escape(bench)}"\s*,[^\n]+\)',
        catalog_src,
        re.M,
    ):
        last = m
    if last:
        end = last.end()
        if end < len(catalog_src) and catalog_src[end] == ",":
            end += 1
        return catalog_src[:end] + "\n" + line + catalog_src[end:]
    m = re.search(r"(export const SCORES: Score\[\] = \[[\s\S]*?)(\n\];)", catalog_src)
    if not m:
        die("could not locate SCORES array for insert")
    return catalog_src[: m.start(2)] + "\n" + line + catalog_src[m.start(2) :]

def build_headline(aa_scores, models_by_id):
    lines = []
    rank = 0
    last_val = None
    display_rank = 0
    for row in aa_scores[:12]:
        rank += 1
        if last_val is None or row["value"] != last_val:
            display_rank = rank
        last_val = row["value"]
        model = models_by_id.get(row["modelId"])
        name = model["name"] if model else row["modelId"]
        note = row.get("note") or ""
        note = re.sub(r"^best effort/variant:\s*", "", note, flags=re.I)
        # Keep the headline rounded. Preserve the detailed provenance in the catalog.
        parts = [part.strip() for part in note.split(";")]
        unrounded = r"[0-9]+(?:\.[0-9]+)?\s+unrounded"
        if any(re.fullmatch(unrounded, part, flags=re.I) for part in parts):
            parts = [
                part for part in parts
                if not re.fullmatch(unrounded, part, flags=re.I)
                and not re.fullmatch(r"AA v\d+(?:\.\d+)*", part, flags=re.I)
            ]
            note = "; ".join(part for part in parts if part)
        if model and model.get("status") == "partner":
            note = (note + "; " if note else "") + "partner access only, not generally available"
        suffix = f" ({note})" if note else ""
        lines.append(f"{display_rank}. {name}: {format_num(row['value'])}{suffix}")
    return lines

def safety_delta_limit(benchmark_id):
    if benchmark_id == "arena-elo":
        return ARENA_DELTA_MAX
    if benchmark_id == "swe-bench":
        return SWE_DELTA_MAX
    if benchmark_id == "terminal-bench-4-1":
        return TB4_DELTA_MAX
    if benchmark_id in ("aa-intelligence", "aa-cyber"):
        return AA_DELTA_MAX
    if benchmark_id == "harvey-lab-aa":
        return LAB_DELTA_MAX
    if benchmark_id == "aa-robotics":
        return ROBO_DELTA_MAX
    return None


ROBO_UNION = {"vals": [], "pull_ids": set()}


def enrich_aa_robotics(rows, existing_scores, models):
    """Recompute AA-Robotics rank notes over the article table plus catalog-only rows.

    The article table is the scrape's only source, but it has lagged behind
    scores AA published elsewhere. Catalog rows not in the table stay on the
    board; they just participate in the denominator and the rank order.
    """
    if not rows:
        return rows
    matched = []
    pull_ids = set()
    pull_vals = []
    for row in rows:
        name = row.get("name") or ""
        found = match_model(name, models, row.get("fullName") or name)
        mid = None
        if found and not found.get("ambiguous"):
            mid = found["model"]["id"]
            pull_ids.add(mid)
        try:
            val = float(row.get("score"))
        except (TypeError, ValueError):
            val = None
        matched.append((row, mid, val))
        if val is not None:
            pull_vals.append(val)
    extra_vals = []
    for score in existing_scores:
        if score.get("benchmarkId") != "aa-robotics":
            continue
        if score.get("modelId") in pull_ids:
            continue
        try:
            extra_vals.append(float(score["value"]))
        except (TypeError, ValueError, KeyError):
            continue
    all_vals = pull_vals + extra_vals
    total = len(all_vals)
    ROBO_UNION["vals"] = all_vals
    ROBO_UNION["pull_ids"] = set(pull_ids)
    if total == 0:
        return list(rows)
    enriched = []
    for row, mid, val in matched:
        new = dict(row)
        if val is not None:
            rank = 1 + sum(1 for other in all_vals if other > val)
            effort = None
            note = row.get("note") or ""
            m = re.search(r"\b(\w+ effort)\b", note, re.I)
            if m:
                effort = m.group(1)
            bits = [effort] if effort else []
            bits.append(f"#{rank} of {total}")
            new["note"] = "; ".join(bits)
            new["rank"] = rank
            new["total"] = total
        enriched.append(new)
    return enriched


def cyber_lower_effort(prev_note, incoming):
    """AA Cyber: True when the incoming row is a lower effort setting than the
    variant already stored on the board. AA's Cyber page listed GPT-6.2 Astra
    only at medium (max dropped off), and the medium row would otherwise
    replace the stored max score. A lower effort row never replaces a
    higher effort score."""
    order = {"none": 0, "minimal": 0, "low": 1, "medium": 2, "high": 3, "xhigh": 4, "max": 5}
    pm = re.match(r"\s*variant:\s*([a-z]+)", prev_note or "", re.I)
    im = re.search(r"\b(minimal|none|low|medium|high|xhigh|max)\b", incoming or "", re.I)
    if not pm or not im:
        return False
    a, b = order.get(pm.group(1).lower()), order.get(im.group(1).lower())
    return a is not None and b is not None and b < a


def main():
    if not PULL_PATH.exists():
        die(f"missing {PULL_PATH} — run briefing.py first")
    pull = json.loads(PULL_PATH.read_text())
    as_of = pull.get("asOf")
    if not as_of:
        die("pull.asOf missing")

    catalog_src = CATALOG_PATH.read_text()
    models = parse_models(catalog_src)
    models_by_id = {m["id"]: m for m in models}
    existing_scores = parse_scores(catalog_src)
    unmatched, ambiguous, updates, logs = [], [], [], []
    safety_skips = []

    def apply_bucket(benchmark_id, rows, mapper):
        nonlocal catalog_src
        if benchmark_id in archived_boards(catalog_src):
            logs.append(f"skip archived board {benchmark_id}: never touched by the scrape")
            return
        used = set()
        # higher sourced values first so Pro 96.4 beats Pro 77.4
        def _val(r):
            mp = mapper(r)
            try:
                v = float(mp.get("value") or -1)
            except Exception:
                v = -1
            d = mp.get("decimal")
            return (v, float(d) if isinstance(d, (int, float)) else v)
        rows = sorted(list(rows), key=_val, reverse=True)
        for row in rows:
            mapped = mapper(row)
            name = mapped["name"]
            value = mapped["value"]
            note = mapped.get("note")
            variant_hint = mapped.get("variantHint")
            if value is None:
                continue
            try:
                num_val = float(value)
            except (TypeError, ValueError):
                continue
            if benchmark_id == "arena-elo" and arena_row_skippable(name):
                (logs.append("skip arena non-main row %r" % name) if DRY_RUN else None)
                continue
            matched = match_model(name, models, variant_hint or note)
            if not matched:
                unmatched.append({"benchmarkId": benchmark_id, "name": name, "value": num_val})
                continue
            if matched.get("ambiguous"):
                ambiguous.append({"benchmarkId": benchmark_id, "name": name, "a": matched["top"]["id"], "b": matched["second"]["id"]})
                continue
            model = matched["model"]
            model_id = model["id"]
            raw_for_gates = f"{name} {variant_hint or ''}"
            exclude = NAME_EXCLUDES.get(model_id)
            if exclude and re.search(exclude, raw_for_gates):
                if DRY_RUN:
                    logs.append("name exclude: skip %s %r for %s" % (benchmark_id, name, model_id))
                continue
            gate = SNAPSHOT_GATES.get(model_id)
            snapshot_ok = False
            if gate:
                # match_model drops a trailing 4-digit date, so test the raw name here.
                if not re.search(gate["pattern"], raw_for_gates):
                    if DRY_RUN:
                        logs.append("snapshot gate: skip %s %r for %s (no %s tag)" % (benchmark_id, name, model_id, gate["label"]))
                    continue
                snapshot_ok = True
                logs.append("snapshot gate: %s row %r accepted for %s (%s)" % (benchmark_id, name, model_id, gate["label"]))
            # Belt and braces with the same check inside match_model.
            if dated_snapshot_mismatch(name, model):
                if DRY_RUN:
                    logs.append("dated snapshot: skip %s %r for undated row %s" % (benchmark_id, name, model_id))
                unmatched.append({"benchmarkId": benchmark_id, "name": name, "value": num_val})
                continue
            if model_id in used:
                # keep higher sourced value for this model/benchmark
                prev_u = next((u for u in updates if u["modelId"]==model_id and u["benchmarkId"]==benchmark_id), None)
                # Also respect claim-only matches (no update row) — higher already claimed
                if prev_u is not None and num_val <= prev_u["to"]:
                    logs.append("skip duplicate match %s %s -> %s" % (benchmark_id, name, model_id)) if DRY_RUN else None
                    continue
                if prev_u is None:
                    # claimed by a no-op higher/equal match
                    logs.append("skip duplicate match %s %s -> %s (already claimed)" % (benchmark_id, name, model_id)) if DRY_RUN else None
                    continue
                # else fall through to overwrite with higher value
            if benchmark_id == "aa-cyber":
                prev_c = next((s_ for s_ in existing_scores if s_["modelId"] == model_id and s_["benchmarkId"] == benchmark_id), None)
                if prev_c and cyber_lower_effort(prev_c.get("note"), f"{variant_hint or ''} {note or ''}"):
                    logs.append("aa-cyber lower-effort hold %s: scraped %r is below the stored variant; keeping %s" % (model_id, variant_hint or name, format_num(prev_c["value"])))
                    continue
            # Claim this model as soon as we accept a confident match — even if
            # the catalog value is unchanged — so a later weaker/lower row cannot
            # overwrite (root cause of 2026-09-10 Arena/SWE corruption).
            used.add(model_id)
            prev = next((s for s in existing_scores if s["modelId"] == model_id and s["benchmarkId"] == benchmark_id), None)
            if benchmark_id == "aa-intelligence":
                source_name, source_url = "Artificial Analysis", AA_URL
            elif benchmark_id == "aa-cyber":
                source_name, source_url = "Artificial Analysis", AA_CYBER_URL
            elif benchmark_id == "arena-elo":
                source_name, source_url = "Arena+", ARENA_URL
            elif benchmark_id == "terminal-bench-4-1":
                source_name, source_url = "Vals AI", TB4_URL
            elif benchmark_id == "harvey-lab-aa":
                source_name, source_url = "Artificial Analysis", AA_LAB_URL
            elif benchmark_id == "aa-robotics":
                source_name, source_url = "Artificial Analysis", AA_ROBO_URL
            else:
                source_name, source_url = "Vals AI", SWE_URL
            if not prev:
                next_note = note if benchmark_id in ("aa-intelligence", "aa-cyber", "terminal-bench-4-1", "harvey-lab-aa", "aa-robotics") else (
                    "Arena lists Thinking" if (
                        benchmark_id == "arena-elo"
                        and re.search(r"\bThinking\b", name or "", re.I)
                    ) else None
                )
                if snapshot_ok:
                    next_note = snapshot_note(model_id, next_note)
                next_note = guard_note(model_id, benchmark_id, next_note)
                next_row = {
                    "modelId": model_id, "benchmarkId": benchmark_id, "value": num_val,
                    "sourceName": source_name, "sourceUrl": source_url, "asOf": as_of,
                    "note": next_note,
                }
                note_part = f', "{next_note}"' if next_note else ""
                raw = (
                    f's("{model_id}", "{benchmark_id}", {fmt_score(num_val, benchmark_id)}, '
                    f'"{source_name}", "{source_url}", "{as_of}"{note_part})'
                )
                if not DRY_RUN:
                    catalog_src = insert_score_call(catalog_src, next_row)
                existing_scores.append({
                    "modelId": model_id, "benchmarkId": benchmark_id, "value": num_val,
                    "sourceName": source_name, "sourceUrl": source_url, "asOf": as_of,
                    "note": next_note, "raw": raw,
                })
                updates.append({
                    "benchmarkId": benchmark_id, "modelId": model_id,
                    "name": model["shortName"] or model["name"],
                    "from": None, "to": num_val, "changedVal": True,
                    "matchWhy": matched["why"], "note": next_note, "scrapedName": name,
                    "inserted": True,
                })
                logs.append(
                    f"insert {benchmark_id} row for {model_id} ({name}) = {format_num(num_val)}"
                )
                continue
            from_val = prev["value"]
            # Small-drop guard for AA: a 1-point dip is usually display rounding or a
            # stale page, not a real re-score. Only lower the board when AA's own
            # decimal rounds (half-up) to the new value and sits clearly below the old.
            if benchmark_id in ("aa-intelligence", "aa-cyber") and from_val is not None and 0 < from_val - num_val <= 1:
                dec = mapped.get("decimal")
                ok = (
                    isinstance(dec, (int, float))
                    and int(Decimal(str(dec)).quantize(Decimal("1"), rounding=ROUND_HALF_UP)) == int(num_val)
                    and dec < from_val - 0.5
                )
                if not ok:
                    msg = (
                        "%s small-drop hold %s: %s->%s not backed by AA decimal (%r); keeping %s"
                        % (benchmark_id, model_id, format_num(from_val), format_num(num_val), dec, format_num(from_val))
                    )
                    logs.append(msg)
                    safety_skips.append(msg)
                    continue
                logs.append(
                    "%s small-drop applied %s: %s->%s (AA decimal %.2f)"
                    % (benchmark_id, model_id, format_num(from_val), format_num(num_val), dec)
                )
            high_conf = is_high_confidence(matched["why"], matched["score"])
            lim = safety_delta_limit(benchmark_id)
            if lim is not None and abs(num_val - from_val) > lim and not high_conf:
                msg = (
                    "safety skip %s %s: %s->%s (delta %.1f > %s) matched %r via %s conf=%s"
                    % (benchmark_id, model_id, format_num(from_val), format_num(num_val),
                       abs(num_val - from_val), lim, name, matched["why"], matched["score"])
                )
                logs.append(msg)
                safety_skips.append(msg)
                # Keep claim so an even worse later row cannot apply either
                continue
            next_note = (note or prev.get("note")) if benchmark_id == "aa-intelligence" else prev.get("note")
            # AA Cyber: the note carries AA's refusal read. Only replace it when the
            # scrape actually had refusal rates; otherwise keep the existing note.
            if benchmark_id == "aa-cyber":
                next_note = note if (note and mapped.get("refusalKnown")) else prev.get("note")
            # Keep a curated suffix on the AA note (e.g. "...; AA tested a pre-release build ...")
            # when the scrape only re-reports the same variant prefix.
            prev_note = prev.get("note") or ""
            if benchmark_id == "aa-intelligence" and note and prev_note.startswith(note + ";"):
                next_note = prev_note
            next_note = keep_variant(benchmark_id, prev_note, next_note)
            # AA Cyber: keep a curated "; NN.NN unrounded" figure when the fresh
            # note says the same thing without it and the score is unchanged.
            if benchmark_id == "aa-cyber" and next_note and prev_note and not values_differ(from_val, num_val, benchmark_id):
                um = re.search(r"; [0-9]+\.[0-9]+ unrounded", prev_note)
                if um and "unrounded" not in next_note:
                    stripped = prev_note.replace(um.group(0), "", 1)
                    if stripped == next_note:
                        next_note = prev_note
            if benchmark_id == "terminal-bench-4-1":
                next_note = tb4_note(prev_note, mapped.get("rank"), mapped.get("total"))
            # Harvey LAB-AA: the note is built only from AA's figures, so take it whole.
            if benchmark_id in ("harvey-lab-aa", "aa-robotics"):
                next_note = note or prev.get("note")
            # Harvey LAB-AA: a row AA only lists in its HTML table (no chart
            # object, e.g. GLM-5.3) has no ungated figure. Keep the one already
            # on the board rather than dropping it.
            if benchmark_id == "harvey-lab-aa" and next_note and prev_note:
                prev_ungated = _UNGATED_RE.search(prev_note)
                if prev_ungated and not _UNGATED_RE.search(next_note):
                    next_note = f"{next_note}; {prev_ungated.group(0)}"
            if snapshot_ok:
                next_note = snapshot_note(model_id, next_note)
            next_note = guard_note(model_id, benchmark_id, next_note)
            changed_val = values_differ(from_val, num_val, benchmark_id)
            changed_meta = prev["asOf"] != as_of or prev["sourceUrl"] != source_url or (
                snapshot_ok and next_note != prev.get("note")
            ) or (
                benchmark_id == "aa-intelligence" and next_note != prev.get("note")
            ) or (benchmark_id == "aa-cyber" and next_note != prev.get("note")) or (
                benchmark_id in ("terminal-bench-4-1", "harvey-lab-aa", "aa-robotics") and next_note != prev.get("note")
            )
            if not changed_val and not changed_meta:
                continue
            next_row = {
                "modelId": model_id, "benchmarkId": benchmark_id, "value": num_val,
                "sourceName": source_name, "sourceUrl": source_url, "asOf": as_of, "note": next_note,
            }
            catalog_src = replace_score_call(catalog_src, prev, next_row)
            note_part = f', "{next_note}"' if next_note else ""
            prev.update({
                "value": num_val, "asOf": as_of, "sourceUrl": source_url, "sourceName": source_name,
                "note": next_note,
                "raw": f's("{model_id}", "{benchmark_id}", {fmt_score(num_val, benchmark_id)}, "{source_name}", "{source_url}", "{as_of}"{note_part})',
            })
            updates.append({
                "benchmarkId": benchmark_id, "modelId": model_id,
                "name": model["shortName"] or model["name"],
                "from": from_val, "to": num_val, "changedVal": changed_val,
                "matchWhy": matched["why"], "note": next_note, "scrapedName": name,
            })
    # aa-intelligence from AA site ONLY — never aaii_openlm
    # Version guard: skip the whole AA bucket when AA's live Index version is not
    # the version Ridge's column holds (e.g. AA moved to v5.1 while Ridge stays v5.0).
    aa_block = aa_version_block_reason(pull, catalog_src)
    if aa_block:
        msg = f"aa-intelligence SKIPPED (version guard): {aa_block}; AA scores left unchanged"
        logs.append(msg)
        safety_skips.append(msg)
        print(msg, file=sys.stderr)
    else:
        apply_bucket("aa-intelligence", pull.get("aa_index") or [], lambda r: {
            "name": r["name"], "value": r.get("score"), "note": r.get("note"), "variantHint": r.get("note"),
            "decimal": r.get("scoreDecimal"),
        })
    # aa-cyber from AA's Cyber Index page data (unrounded score, refusal rates)
    apply_bucket("aa-cyber", pull.get("aa_cyber") or [], lambda r: {
        "name": r["name"], "value": r.get("score"), "note": r.get("note"),
        "variantHint": r.get("variant") or r.get("fullName"),
        "decimal": r.get("scoreDecimal"), "refusalKnown": r.get("refusalKnown"),
    })
    apply_bucket("arena-elo", pull.get("arena") or [], lambda r: {
        "name": r["name"], "value": r.get("elo"), "note": None, "variantHint": None,
    })
    apply_bucket("swe-bench", pull.get("swe") or [], lambda r: {
        "name": r["name"], "value": r.get("accuracy"), "note": None, "variantHint": None,
    })
    # Terminal-Bench 4.1 from Vals: raw accuracy half-up to two decimals, rank from Vals' table.
    # variantHint is the display name so the rank note never feeds the matcher.
    apply_bucket("terminal-bench-4-1", pull.get("tb4") or [], lambda r: {
        "name": r["name"],
        "value": (
            float(Decimal(str(r["accuracy"])).quantize(Decimal("0.01"), rounding=ROUND_HALF_UP))
            if r.get("accuracy") is not None else None
        ),
        "note": (f"Mini-SWE-agent; #{r['rank']} of {r['total']}" if r.get("rank") and r.get("total") else None),
        "variantHint": r["name"], "rank": r.get("rank"), "total": r.get("total"),
    })

    # Harvey LAB-AA v1.1 from AA's page data: gated all-pass percent, half-up to one decimal,
    # best effort setting per model. variantHint is the full AA name so the note never feeds the matcher.
    apply_bucket("harvey-lab-aa", pull.get("aa_lab") or [], lambda r: {
        "name": r["name"], "value": r.get("score"), "note": r.get("note"),
        "variantHint": r.get("fullName"), "decimal": r.get("scoreDecimal"),
    })
    # AA-Robotics v0.1: scores copied as AA displays them (one decimal).
    # AA's article table can lag behind scores AA posted later (Fable 5.2 is
    # still missing from that table). Rank notes use the union of the table and
    # robotics scores already in the catalog, so a stale 5-row table cannot
    # rewrite "#2 of 6" back to "#1 of 5".
    robo_rows = enrich_aa_robotics(pull.get("aa_robotics") or [], existing_scores, models)
    apply_bucket("aa-robotics", robo_rows, lambda r: {
        "name": r["name"], "value": r.get("score"), "note": r.get("note"),
        "variantHint": r.get("fullName"), "decimal": r.get("scoreDecimal"),
    })
    # Rows that exist only in the catalog (AA posted them; the article table lags)
    # count in the denominator above, so refresh their own "#N of M" too. Value,
    # source and date stay as they were: the scrape did not re-read them.
    if robo_rows and "aa-robotics" not in archived_boards(catalog_src):
        u_vals = ROBO_UNION["vals"]
        u_total = len(u_vals)
        for sc in existing_scores:
            if sc["benchmarkId"] != "aa-robotics" or sc["modelId"] in ROBO_UNION["pull_ids"]:
                continue
            try:
                v = float(sc["value"])
            except (TypeError, ValueError):
                continue
            rank = 1 + sum(1 for o in u_vals if o > v)
            old = sc.get("note") or ""
            tag = f"#{rank} of {u_total}"
            new = robotics_rank_note(old, rank, u_total)
            if new == old:
                continue
            nxt = {"modelId": sc["modelId"], "benchmarkId": "aa-robotics", "value": v,
                   "sourceName": sc["sourceName"], "sourceUrl": sc["sourceUrl"], "asOf": sc["asOf"], "note": new}
            catalog_src = replace_score_call(catalog_src, sc, nxt)
            note_part = f', "{new}"'
            sc.update({"note": new, "raw": f's("{sc["modelId"]}", "aa-robotics", {fmt_score(v, "aa-robotics")}, "{sc["sourceName"]}", "{sc["sourceUrl"]}", "{sc["asOf"]}"{note_part})'})
            logs.append(f"aa-robotics catalog-only rank: {sc['modelId']} {old!r} -> {new!r}")
            updates.append({"benchmarkId": "aa-robotics", "modelId": sc["modelId"], "name": sc["modelId"],
                            "from": v, "to": v, "changedVal": False, "matchWhy": "catalog-only rank", "note": new, "scrapedName": None})

    material = [u for u in updates if u["changedVal"]]
    current_snap_m = re.search(r'SNAPSHOT_DATE = "([^"]+)"', CATALOG_PATH.read_text())
    current_snap = current_snap_m.group(1) if current_snap_m else None
    need_bump = bool(material) or (bool(updates) and current_snap != as_of)

    if not updates:
        for line in logs:
            print(line, file=sys.stderr)
        if unmatched:
            print("unmatched (skipped): " + ", ".join(f'{u["benchmarkId"]}:{u["name"]}' for u in unmatched[:20]), file=sys.stderr)
        if safety_skips:
            print("safety skips: %d" % len(safety_skips), file=sys.stderr)
        print("no catalog changes")
        return

    desk_src = DESK_PATH.read_text()
    changelog_src = CHANGELOG_PATH.read_text()
    llms_src = LLMS_PATH.read_text()

    if need_bump:
        label = format_snapshot_label(as_of)
        catalog_src = re.sub(
            r'export const SNAPSHOT_DATE = "[^"]+";',
            f'export const SNAPSHOT_DATE = "{as_of}";',
            catalog_src, count=1,
        )
        catalog_src = re.sub(
            r'export const SNAPSHOT_LABEL = "[^"]+";',
            f'export const SNAPSHOT_LABEL = "{label}";',
            catalog_src, count=1,
        )
        touched = {u["benchmarkId"] for u in updates}
        if "arena-elo" in touched:
            catalog_src = re.sub(
                r'(id: "arena-elo"[\s\S]*?asOf: )"[^"]+"',
                rf'\1"{as_of}"',
                catalog_src, count=1,
            )
        if "aa-cyber" in touched:
            catalog_src = re.sub(
                r'(id: "aa-cyber"[\s\S]*?asOf: )"[^"]+"',
                rf'\1"{as_of}"',
                catalog_src, count=1,
            )
        if "swe-bench" in touched:
            catalog_src = re.sub(
                r'(id: "swe-bench"[\s\S]*?asOf: )"[^"]+"',
                rf'\1"{as_of}"',
                catalog_src, count=1,
            )
        if "terminal-bench-4-1" in touched:
            catalog_src = re.sub(
                r'(id: "terminal-bench-4-1"[^}]*?asOf: )"[^"]+"',
                rf'\1"{as_of}"',
                catalog_src, count=1,
            )
        if "harvey-lab-aa" in touched:
            catalog_src = re.sub(
                r'(id: "harvey-lab-aa"[\s\S]*?asOf: )"[^"]+"',
                rf'\1"{as_of}"',
                catalog_src, count=1,
            )
        if "aa-robotics" in touched:
            catalog_src = re.sub(
                r'(id: "aa-robotics"[\s\S]*?asOf: )"[^"]+"',
                rf'\1"{as_of}"',
                catalog_src, count=1,
            )
        desk_src = re.sub(
            r'export function isFresh\(date: string, asOf = "[^"]+"\)',
            f'export function isFresh(date: string, asOf = "{as_of}")',
            desk_src, count=1,
        )
        if material:
            by_bench = {}
            for u in material:
                by_bench.setdefault(u["benchmarkId"], []).append(u)
            items = []
            for bench, rows in by_bench.items():
                bits = ", ".join(
                    (
                        "%s INSERT %s" % (u["name"], fmt_score(u["to"], bench))
                        if u.get("from") is None
                        else "%s %s->%s" % (u["name"], fmt_score(u["from"], bench), fmt_score(u["to"], bench))
                    )
                    for u in rows[:6]
                )
                items.append("%s: %s." % (bench, bits))
            items.append("Scores sourced from daily briefing scrape (AA / AA Cyber / AA Harvey LAB / Arena+ / Vals).")
            nl = chr(10)
            entry_items = ("," + nl).join("      " + json.dumps(i) for i in items)
            entry = (
                "  {" + nl
                + "    date: %s," % json.dumps(as_of) + nl
                + "    title: \"Daily scrape - sourced score refresh\"," + nl
                + "    items: [" + nl + entry_items + "," + nl + "    ]," + nl
                + "  }," + nl
            )
            if "Daily scrape" not in changelog_src:
                changelog_src = changelog_src.replace(
                    "export const CHANGELOG = [" + nl,
                    "export const CHANGELOG = [" + nl + entry,
                    1,
                )
        aa_scores = sorted(
            [s for s in parse_scores(catalog_src) if s["benchmarkId"] == "aa-intelligence"],
            key=lambda s: -s["value"],
        )
        headline = build_headline(aa_scores, models_by_id)
        llms_src = re.sub(r"- Snapshot: .*?\n", "- Snapshot: %s\n" % as_of, llms_src, count=1)
        start = llms_src.find("Headline AA Intelligence Index")
        if start != -1:
            after = llms_src.find(chr(10), start) + 1
            rest = llms_src[after:]
            # Replace only the numbered rank lines; keep whatever follows
            # (news line, notes) instead of eating it to end of file.
            m = re.match(r"(?:\d+\. [^\n]*(?:\n|$))*", rest)
            end = after + m.end()
            llms_src = llms_src[:after] + chr(10).join(headline) + chr(10) + llms_src[end:].lstrip(chr(10))
            if not llms_src.endswith(chr(10)):
                llms_src += chr(10)


    if DRY_RUN:
        print(
            "DRY-RUN: would update %d score row(s); material value changes: %d"
            % (len(updates), len(material))
        )
        for u in updates:
            if u.get("inserted") or u.get("from") is None:
                print(
                    "  INSERT %s %s: %s [%s] scraped=%r"
                    % (u["benchmarkId"], u["modelId"], fmt_score(u["to"], u["benchmarkId"]), u["matchWhy"], u.get("scrapedName"))
                )
                continue
            extra = "" if u["changedVal"] else " (asOf/source only)"
            print(
                "  %s %s: %s -> %s%s [%s] scraped=%r"
                % (u["benchmarkId"], u["modelId"], fmt_score(u["from"], u["benchmarkId"]), fmt_score(u["to"], u["benchmarkId"]), extra, u["matchWhy"], u.get("scrapedName"))
            )
        if unmatched:
            names = sorted({("%s:%s" % (u["benchmarkId"], u["name"])) for u in unmatched})
            print("unmatched: " + ", ".join(names[:25]))
        if ambiguous:
            print("ambiguous: " + ", ".join("%s->%s|%s" % (u["name"], u["a"], u["b"]) for u in ambiguous))
        if safety_skips:
            print("safety skips:")
            for line in safety_skips[:40]:
                print("  " + line)
        for line in logs[:30]:
            print(line)
        return

    original_src = CATALOG_PATH.read_text()
    for bid in archived_boards(original_src):
        if archived_block(original_src, bid) != archived_block(catalog_src, bid):
            die(f"refusing to write: archived board {bid} changed; archived boards are frozen")
        if any(r["benchmarkId"] == bid for r in updates):
            die(f"refusing to write: score update on archived board {bid}")
    CATALOG_PATH.write_text(catalog_src)
    if need_bump:
        DESK_PATH.write_text(desk_src)
        CHANGELOG_PATH.write_text(changelog_src)
        LLMS_PATH.write_text(llms_src)
    print("updated %d scores (%d value changes) asOf=%s" % (len(updates), len(material), as_of))
    for u in material[:12]:
        frm = "new" if u.get("from") is None else fmt_score(u["from"], u["benchmarkId"])
        print("  %s %s: %s->%s" % (u["benchmarkId"], u["modelId"], frm, fmt_score(u["to"], u["benchmarkId"])))
    if unmatched:
        print("unmatched skipped: " + ", ".join(sorted({u["name"] for u in unmatched})[:15]))
    if safety_skips:
        print("safety skipped: %d" % len(safety_skips))

if __name__ == "__main__":
    main()
