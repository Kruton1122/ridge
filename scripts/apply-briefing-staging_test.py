#!/usr/bin/env python3
"""Step 5 vs Step 5 Preview matcher gates.

AA's plain "Step 5" must land on the GA row. "Step 5 Preview" and Arena+'s
hyphenated "Step-5" must stay on the preview.

Run: python3 scripts/apply-briefing-staging_test.py
"""
import importlib.util
import re
import sys
import unittest
from pathlib import Path

SCRIPT = Path(__file__).resolve().parent / "apply-briefing-staging.py"
CATALOG = Path(__file__).resolve().parent.parent / "src" / "lib" / "data" / "catalog.ts"

spec = importlib.util.spec_from_file_location("apply_briefing_staging", SCRIPT)
mod = importlib.util.module_from_spec(spec)
sys.modules["apply_briefing_staging"] = mod
spec.loader.exec_module(mod)


def _id(name, models):
    matched = mod.match_model(name, models, None)
    if not matched:
        return None
    if matched.get("ambiguous"):
        return f"ambiguous:{matched['top']['id']}/{matched['second']['id']}"
    return matched["model"]["id"]


class Step5MatcherTest(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        cls.models = mod.parse_models(CATALOG.read_text())

    def test_aa_plain_step_5_goes_to_the_ga_row(self):
        self.assertEqual(_id("Step 5", self.models), "step-5")

    def test_preview_name_stays_on_the_preview_row(self):
        self.assertEqual(_id("Step 5 Preview", self.models), "step-5-preview")

    def test_arena_hyphen_stays_on_the_preview_row(self):
        self.assertEqual(_id("Step-5", self.models), "step-5-preview")

    def test_vals_preview_label_stays_on_the_preview_row(self):
        self.assertEqual(_id("StepFun Step 5 Preview", self.models), "step-5-preview")



class AmazonErgoMatcherTest(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        cls.models = mod.parse_models(CATALOG.read_text())

    def test_amazon_ergo_names_go_to_the_ergo_row(self):
        for name in (
            "Amazon Ergo",
            "Ergo",
            "Amazon-FMR/Ergo",
            "AWS Ergo",
        ):
            with self.subTest(name=name):
                self.assertEqual(_id(name, self.models), "amazon-ergo")

    def test_nova_names_do_not_land_on_ergo(self):
        for name in (
            "Nova 2.0 Pro Preview",
            "Amazon Nova Pro",
            "Amazon-Nova-Chat-11-10",
        ):
            with self.subTest(name=name):
                self.assertNotEqual(_id(name, self.models), "amazon-ergo")

class Hy4FlashMatcherTest(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        cls.models = mod.parse_models(CATALOG.read_text())

    def test_flash_names_go_to_the_flash_row(self):
        for name in ("Tencent Hy4 Flash", "Hy4 Flash", "Hy4-flash"):
            with self.subTest(name=name):
                self.assertEqual(_id(name, self.models), "hy4-flash")

    def test_full_hy4_names_stay_on_hy4(self):
        for name in ("Tencent Hy4", "Hy4", "Hunyuan-Hy4"):
            with self.subTest(name=name):
                self.assertEqual(_id(name, self.models), "hy4")

    def test_vals_ergo_label_goes_to_ergo(self):
        self.assertEqual(_id("Ergo 1.0", self.models), "amazon-ergo")


class Glm54MatcherTest(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        cls.models = mod.parse_models(CATALOG.read_text())

    def test_glm_54_names_go_to_the_54_row(self):
        for name in ("GLM-5.4", "GLM 5.4"):
            with self.subTest(name=name):
                self.assertEqual(_id(name, self.models), "glm-5.4")

    def test_glm_53_names_stay_on_the_53_row(self):
        for name in ("GLM-5.3", "GLM 5.3"):
            with self.subTest(name=name):
                self.assertEqual(_id(name, self.models), "glm-5.3")


class MiniMaxM4MatcherTest(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        cls.models = mod.parse_models(CATALOG.read_text())

    def test_m4_names_go_to_the_m4_row(self):
        for name in ("MiniMax M4", "MiniMax-M4", "minimax-m4"):
            with self.subTest(name=name):
                self.assertEqual(_id(name, self.models), "minimax-m4")

    def test_m31_flash_names_stay_on_the_flash_row(self):
        for name in (
            "MiniMax M3.1 Flash",
            "MiniMax-M3.1-Flash",
            "M3.1 Flash",
        ):
            with self.subTest(name=name):
                self.assertEqual(_id(name, self.models), "minimax-m3.1-flash")


class Qwen435bMatcherTest(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        cls.models = mod.parse_models(CATALOG.read_text())

    def test_qwen4_35b_names_go_to_the_35b_row(self):
        for name in (
            "Qwen4-35B-A3B",
            "Qwen4 35B A3B",
            "Qwen4 35B A3B (xhigh)",
        ):
            with self.subTest(name=name):
                self.assertEqual(_id(name, self.models), "qwen-4-35b-a3b")

    def test_qwen4_max_names_stay_on_the_max_row(self):
        for name in ("Qwen4-Max", "Qwen 4 Max", "Qwen4 Max"):
            with self.subTest(name=name):
                self.assertEqual(_id(name, self.models), "qwen-4-max")

    def test_qwen38_max_names_stay_on_the_38_row(self):
        for name in ("Qwen 3.8 Max", "Qwen3.8-Max"):
            with self.subTest(name=name):
                self.assertEqual(_id(name, self.models), "qwen-3.8-max")


class Ling32FlashMatcherTest(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        cls.models = mod.parse_models(CATALOG.read_text())

    def test_ling_32_flash_names_go_to_the_flash_row(self):
        for name in ("Ling 3.2 Flash", "Ling-3.2-flash"):
            with self.subTest(name=name):
                self.assertEqual(_id(name, self.models), "ling-3.2-flash")

    def test_other_ling_rows_stay_put(self):
        self.assertEqual(_id("Ling-3.2-air", self.models), "ling-3.2-air")
        # match_model strips the trailing 1019 tag, so only check that 3.1 never lands on 3.2 flash.
        self.assertNotEqual(_id("Ling-3.1-flash", self.models), "ling-3.2-flash")


    def test_ling_33_flash_names_go_to_the_33_row(self):
        for name in ("Ling 3.3 Flash", "Ling-3.3-flash"):
            with self.subTest(name=name):
                self.assertEqual(_id(name, self.models), "ling-3.3-flash")

    def test_ling_32_flash_does_not_take_ling_33(self):
        self.assertNotEqual(_id("Ling 3.3 Flash", self.models), "ling-3.2-flash")
        self.assertEqual(_id("Ling 3.2 Flash", self.models), "ling-3.2-flash")

    def test_lingsante_does_not_land_on_flash(self):
        self.assertNotEqual(_id("LingSante-3.1-air-VL", self.models), "ling-3.2-flash")



class MuseEmber11MatcherTest(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        cls.models = mod.parse_models(CATALOG.read_text())

    def test_ember_11_names_go_to_the_11_row(self):
        for name in (
            "Muse Ember 1.1",
            "Muse Ember 1.1 (Max)",
            "muse-ember-1.1",
            "muse-ember-1-1",  # AA model slug
            "Ember 1.1",  # Vals Terminal-Bench 4.0 name
        ):
            with self.subTest(name=name):
                self.assertEqual(_id(name, self.models), "muse-ember-1.1")

    def test_ember_10_names_stay_on_the_10_row(self):
        for name in ("Muse Ember", "muse-ember", "Muse Ember (max)", "Muse Ember 1.0"):
            with self.subTest(name=name):
                self.assertEqual(_id(name, self.models), "muse-ember")


class Gpt63AstraMatcherTest(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        cls.models = mod.parse_models(CATALOG.read_text())

    def test_63_names_go_to_the_63_row(self):
        for name in (
            "GPT-6.3 Astra",
            "GPT-6.3 Astra (Max)",
            "gpt-6.3-astra",
            "gpt-6-3-astra",  # AA model slug
            "openai/gpt-6.3-astra",  # Vals slug
        ):
            with self.subTest(name=name):
                self.assertEqual(_id(name, self.models), "gpt-6.3-astra")

    def test_older_astra_names_stay_on_their_rows(self):
        for name, want in (
            ("GPT-6.2 Astra", "gpt-6.2-astra"),
            ("GPT-6.2 Astra (Max)", "gpt-6.2-astra"),
            ("GPT-6 Astra", "gpt-6-astra"),
            ("GPT-6 Astra (Max)", "gpt-6-astra"),
        ):
            with self.subTest(name=name):
                self.assertEqual(_id(name, self.models), want)

    def test_astra_for_law_is_not_a_row(self):
        self.assertNotEqual(_id("Astra for Law 6.2 (Max)", self.models), "gpt-6.3-astra")
        self.assertNotEqual(_id("Astra for Law 6.2 (Max)", self.models), "gpt-6.2-astra")


def _lands_on(name, model_id, models, variant_hint=None):
    """True when a scraped row named NAME would be applied to MODEL_ID,
    using the same matcher and gate checks as the apply loop."""
    matched = mod.match_model(name, models, variant_hint)
    if not matched or matched.get("ambiguous") or matched["model"]["id"] != model_id:
        return False
    raw = f"{name} {variant_hint or ''}"
    exclude = mod.NAME_EXCLUDES.get(model_id)
    if exclude and re.search(exclude, raw):
        return False
    gate = mod.SNAPSHOT_GATES.get(model_id)
    if gate and not re.search(gate["pattern"], raw):
        return False
    return True


class DeepSeek1214MatcherTest(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        cls.models = mod.parse_models(CATALOG.read_text())

    def test_1214_names_never_land_on_the_1017_row(self):
        for name in (
            "DeepSeek-V4.1-Flash-1214",
            "DeepSeek V4.1 Flash 1214",
            "DeepSeek V4.1 Flash 1214 (Max)",
            "deepseek-v4-1-flash-1214",  # AA-style slug
            "deepseek/deepseek-v4.1-flash-1214",  # Vals-style slug
            "DeepSeek V4.1 Flash (1214)",
        ):
            for hint in (None, "1017 snapshot", "DeepSeek V4.1 Flash 1017"):
                with self.subTest(name=name, hint=hint):
                    self.assertFalse(_lands_on(name, "deepseek-v4.1-flash", self.models, hint))

    def test_1214_names_land_on_the_1214_row(self):
        for name in (
            "DeepSeek V4.1 Flash 1214",  # AA leaderboard name
            "DeepSeek-V4.1-Flash-1214",
        ):
            with self.subTest(name=name):
                self.assertTrue(_lands_on(name, "deepseek-v4.1-flash-1214", self.models, "best effort/variant: max"))

    def test_other_v4_1_flash_names_never_land_on_the_1214_row(self):
        for name in ("DeepSeek V4.1 Flash", "DeepSeek V4.1 Flash 1017", "DeepSeek V4.1 Flash (max)"):
            for hint in (None, "best effort/variant: max", "1017 snapshot"):
                with self.subTest(name=name, hint=hint):
                    self.assertFalse(_lands_on(name, "deepseek-v4.1-flash-1214", self.models, hint))

    def test_1017_names_still_land_on_the_row(self):
        # A bare trailing "1017" with no hint is stripped by match_model as a date
        # before the snapshot gate sees it (pre-existing; the apply loop passes the
        # row note as the hint). Not covered here.

        for name, hint in (
            ("DeepSeek V4.1 Flash 1017 (Max)", None),
            ("DeepSeek V4.1 Flash", "DeepSeek V4.1 Flash 1017"),
        ):
            with self.subTest(name=name, hint=hint):
                self.assertTrue(_lands_on(name, "deepseek-v4.1-flash", self.models, hint))


class NexN3FlashPreviewMatcherTest(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        cls.models = mod.parse_models(CATALOG.read_text())

    def test_flash_preview_names_go_to_the_preview_row(self):
        for name in (
            "Nex N3-Flash-Preview",  # AA leaderboard name
            "Nex N3-Flash-Preview (max)",
            "nex-n3-flash-preview",  # AA model slug
            "Nex N3 Flash Preview",
        ):
            with self.subTest(name=name):
                self.assertEqual(_id(name, self.models), "nex-n3-flash-preview")

    def test_other_nex_names_are_not_the_preview_row(self):
        for name in (
            "Nex N3-266B-Base",
            "nex-agi/Nex-N3-266B-Base",
            "Nex N3-266B-Phase3",
            "Nex-N2-Pro",
            "Nex-N2.6",
            "nex-agi/Nex-N2.6",
            "Gemini 3 Flash Preview",  # SWE-bench row; shares "Flash Preview"
            "Gemini 3 Flash",
        ):
            with self.subTest(name=name):
                self.assertNotEqual(_id(name, self.models), "nex-n3-flash-preview")


class DatedSnapshotMatcherTest(unittest.TestCase):
    """A dated snapshot row (trailing MMDD) must not land on the undated base row.

    Vals Terminal-Bench 4.0 lists "Qwen 3.8 Max 0902" (38.889) beside plain
    "Qwen 3.8 Max" (34.343). match_model strips the trailing date, so the 0902
    row matched the plain row and, scoring higher, overwrote 34.34.
    """

    @classmethod
    def setUpClass(cls):
        cls.models = mod.parse_models(CATALOG.read_text())

    def test_qwen_0902_never_lands_on_plain_qwen_38_max(self):
        for name in (
            "Qwen 3.8 Max 0902",  # Vals Terminal-Bench 4.0 name
            "Qwen3.8-Max-0902",
            "qwen3.8-max-0902",  # Vals slug
            "alibaba/qwen3.8-max-0902",
            "Qwen 3.8 Max (0902)",
        ):
            with self.subTest(name=name):
                self.assertFalse(_lands_on(name, "qwen-3.8-max", self.models))
                self.assertIsNone(_id(name, self.models))

    def test_plain_qwen_38_max_still_lands(self):
        for name in ("Qwen 3.8 Max", "Qwen3.8-Max", "Qwen3.8 Max"):
            with self.subTest(name=name):
                self.assertTrue(_lands_on(name, "qwen-3.8-max", self.models))

    def test_other_dated_suffixes_stay_off_undated_rows(self):
        for name, model_id in (
            ("GPT-6.3 Astra 1110", "gpt-6.3-astra"),
            ("Claude Fable 5.2 1201", "claude-fable-5.2"),
            ("GLM-5.4-0915", "glm-5.4"),
        ):
            with self.subTest(name=name):
                self.assertFalse(_lands_on(name, model_id, self.models))

    def test_known_dated_listings_still_land(self):
        # AA and Vals list DeepSeek V4 Pro as "DeepSeek V4 Pro 0813".
        for name in ("DeepSeek V4 Pro 0813", "Deepseek v4 Pro 0813"):
            with self.subTest(name=name):
                self.assertTrue(_lands_on(name, "deepseek-v4-pro", self.models))
        # Rows that are themselves dated snapshots keep their dated listings.
        self.assertTrue(_lands_on("DeepSeek V4.1 Flash 1017 (Max)", "deepseek-v4.1-flash", self.models))
        # A bare trailing "1019" is stripped before the snapshot gate, same
        # pre-existing quirk as "1017"; with the tag elsewhere in the name it lands.
        self.assertTrue(_lands_on("Ling-3.1-flash-1019 (x)", "ling-3.1-flash-1019", self.models))


class HarveyUngatedCarryTest(unittest.TestCase):
    """Apply keeps an ungated figure already on a Harvey note when the scrape row has none."""

    def test_regex_finds_the_ungated_segment(self):
        note = "variant: max; #44 of 50; 3.94 material hallucinations per task; 13.9% before the hallucination gate"
        m = mod._UNGATED_RE.search(note)
        self.assertIsNotNone(m)
        self.assertEqual(m.group(0), "13.9% before the hallucination gate")
        self.assertIsNone(mod._UNGATED_RE.search("variant: max; #44 of 50; 3.94 material hallucinations per task"))



class RoboticsHistoricalRankTest(unittest.TestCase):
    """Rank refresh keeps a historical dated rank such as "#1 of 10 on 17 November"."""

    NOTE = (
        "#1 of 10 on 17 November, now #2 of 11, behind GPT-6.3 Astra; "
        "AA's post gives whole numbers and its article table is not updated yet"
    )

    def test_historical_rank_stays_when_current_rank_is_refreshed(self):
        self.assertEqual(mod.robotics_rank_note(self.NOTE, 2, 11), self.NOTE)
        moved = mod.robotics_rank_note(self.NOTE, 3, 12)
        self.assertEqual(
            moved,
            "#1 of 10 on 17 November, now #3 of 12, behind GPT-6.3 Astra; "
            "AA's post gives whole numbers and its article table is not updated yet",
        )

    def test_plain_rank_still_refreshes(self):
        self.assertEqual(mod.robotics_rank_note("#3 of 11; AA's post gives whole numbers", 4, 12), "#4 of 12; AA's post gives whole numbers")
        self.assertEqual(mod.robotics_rank_note("high effort; #5 of 11", 5, 11), "high effort; #5 of 11")

    def test_dated_rank_without_now_is_kept(self):
        self.assertEqual(mod.robotics_rank_note("#1 of 10 on 17 November", 2, 11), "#1 of 10 on 17 November; now #2 of 11")

    def test_catalog_gpt_6_2_astra_note_is_intact(self):
        rows = [s for s in mod.parse_scores(CATALOG.read_text()) if s["modelId"] == "gpt-6.2-astra" and s["benchmarkId"] == "aa-robotics"]
        self.assertEqual(len(rows), 1)
        self.assertTrue(rows[0]["note"].startswith("#1 of 10 on 17 November, now #2 of 11"))


class AAIndexVersionGuardTest(unittest.TestCase):
    """AA scores are applied only when AA's live Index version matches Ridge's AA column."""

    CATALOG_SRC = CATALOG.read_text()

    def test_ridge_board_label_is_v5_1(self):
        self.assertEqual(mod.ridge_aa_version(self.CATALOG_SRC), "v5.1")

    def test_same_series_passes(self):
        for live in ("v5.1", "v5.1.1", "v5.1.2"):
            with self.subTest(live=live):
                self.assertIsNone(mod.aa_version_block_reason({"aa_index_version": live}, self.CATALOG_SRC))

    def test_other_versions_are_blocked(self):
        for live in ("v5.0", "v5.2"):
            with self.subTest(live=live):
                reason = mod.aa_version_block_reason({"aa_index_version": live}, self.CATALOG_SRC)
                self.assertIsNotNone(reason)
                self.assertIn(live, reason)

    def test_missing_version_is_blocked(self):
        self.assertIsNotNone(mod.aa_version_block_reason({}, self.CATALOG_SRC))
        self.assertIsNotNone(mod.aa_version_block_reason({"aa_index_version": None}, self.CATALOG_SRC))

    def test_briefing_reads_version_from_aa_page_data(self):
        spec = importlib.util.spec_from_file_location("briefing", Path(__file__).resolve().parent / "briefing.py")
        b = importlib.util.module_from_spec(spec)
        spec.loader.exec_module(b)
        page = 'x{\\"generalEvaluations\\":[{\\"name\\":\\"Artificial Analysis Intelligence Index v5.1\\",\\"shortName\\":\\"x\\"}]}'
        self.assertEqual(b.aa_index_version(page), "v5.1")
        page502 = '{"name":"Artificial Analysis Intelligence Index v5.0.2"} "summary":"Intelligence Index v5.0.2 to v5.1"'
        self.assertEqual(b.aa_index_version(page502), "v5.0.2")
        self.assertIsNone(b.aa_index_version("<html>no version</html>"))

class Xing41FlashMatcherTest(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        cls.models = mod.parse_models(CATALOG.read_text())

    def test_xing_41_flash_names_go_to_the_41_row(self):
        for name in (
            "Xing4.1-flash",
            "Xing4.1-Flash",
            "Xing4.1 Flash",
            "Xing 4.1 Flash",
            "xing4-1-flash",
            "XingChen-AGI/Xing4.1-Flash",
            "China Telecom Xing4.1-Flash",
            "Xing4.1-flash (Reasoning)",
        ):
            with self.subTest(name=name):
                self.assertEqual(_id(name, self.models), "xing4.1-flash")

    def test_other_xing_names_do_not_land_on_41_flash(self):
        for name in (
            "Xing4.1-Preview",
            "Xing4.1-Flash-Preview",
            "Xing4.1-Flash (Preview)",
            "Xing4.1-Flash-Base",
            "Xing4-Flash",
            "Xing4.2-Flash",
            "Xing4.11-Flash",
            "Xing4.1",
            "Ling 3.3 Flash",
        ):
            with self.subTest(name=name):
                self.assertNotEqual(_id(name, self.models), "xing4.1-flash")

    def test_xing_41_not_taken_by_other_rows(self):
        for model in self.models:
            if model["id"] == "xing4.1-flash":
                continue
            with self.subTest(model=model["id"]):
                score, _ = mod.score_confidence("Xing4.1-flash", model, "best listed row")
                self.assertLess(score, 80)


class Grok5MatcherTest(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        cls.models = mod.parse_models(CATALOG.read_text())

    def test_grok_5_names_go_to_the_grok_5_row(self):
        for name in (
            "Grok 5",
            "grok-5",
            "grok5",
            "Grok 5 (High)",
            "Grok 5 (Max)",
            "Grok 5 (medium)",
            "Grok 5 (low)",
            "grok-5-high",
            "grok-5-medium",
            "grok-5-low",
            "Grok 5 Beta",
            "Grok 5 Beta max",
            "xai/grok-5",
            "SpaceXAI Grok 5",
        ):
            with self.subTest(name=name):
                self.assertEqual(_id(name, self.models), "grok-5")

    def test_other_grok_names_do_not_land_on_grok_5(self):
        for name in (
            "Grok 4.7",
            "grok-4-7",
            "Grok 4.8",
            "Grok 5.1",
            "grok-5-1",
            "Grok 50",
            "Grok 5 Mini",
            "grok-5-fast",
            "Grok 5 Heavy",
            "Grok 5 Code",
            "Grok 5 Base",
            "Grok 5 Preview",
            "Grok Code Fast 1",
            "GPT-5",
        ):
            with self.subTest(name=name):
                self.assertNotEqual(_id(name, self.models), "grok-5")
        self.assertEqual(_id("Grok 4.7", self.models), "grok-4.7")

    def test_grok_5_not_taken_by_other_rows(self):
        for model in self.models:
            if model["id"] == "grok-5":
                continue
            with self.subTest(model=model["id"]):
                score, _ = mod.score_confidence("Grok 5 (High)", model, "best effort/variant: high")
                self.assertLess(score, 80)


if __name__ == "__main__":
    unittest.main()
