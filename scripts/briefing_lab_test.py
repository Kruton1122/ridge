#!/usr/bin/env python3
"""Harvey table rows must not duplicate an effort the data object already has.

The chart object says "Claude Sonnet 5.5 (max)". The HTML table says
"Claude Sonnet 5.5 (Max, Default Fallback)". Those are one setting. If both
are kept, apply prefers the table copy: its decimal is the rounded percent,
which is higher than the unrounded object when the value rounds up, and the
note then loses the pre-gate figure.

Run: python3 scripts/briefing_lab_test.py
"""
import sys
import unittest
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent))

import importlib.util
import json

from briefing import _lab_setting_key, _lab_variant, parse_aa_lab, parse_aa_cyber


FIXTURE = """
<p>See all 3 models</p>
<table>
<tr><td>1</td><td>Anthropic</td><td>Claude Sonnet 5.5 (Max, Default Fallback)</td><td>2.8%</td><td>90.0%</td><td>1.03</td></tr>
<tr><td>2</td><td>Anthropic</td><td>Claude Haiku 5.5 (Xhigh)</td><td>2.8%</td><td>88.0%</td><td>1.61</td></tr>
<tr><td>3</td><td>Anthropic</td><td>Claude Haiku 5.5 (Max)</td><td>0.6%</td><td>87.7%</td><td>1.61</td></tr>
<tr><td>4</td><td>Anthropic</td><td>Claude Fable 5.2 (Max, Default Fallback)</td><td>7.2%</td><td>91.0%</td><td>0.75</td></tr>
<tr><td>5</td><td>Anthropic</td><td>Claude Fable 5.2 (Medium, Default Fallback)</td><td>6.4%</td><td>90.0%</td><td>0.56</td></tr>
</table>
<script type="application/json">
{"slug":"claude-sonnet-5-5","name":"Claude Sonnet 5.5 (Max)","shortName":"Claude Sonnet 5.5 (max)","harveyLab":0.027777777777777776,"harveyLabBreakdown":{"hallucinationsPerTask":1.027,"ungatedAverageAllPass":0.117}}
{"slug":"claude-haiku-5-5","name":"Claude Haiku 5.5 (Max)","shortName":"Claude Haiku 5.5 (max)","harveyLab":0.005555555555555555,"harveyLabBreakdown":{"hallucinationsPerTask":1.6134453781512605,"ungatedAverageAllPass":0.04444444444444444}}
{"slug":"claude-fable-5-2","name":"Claude Fable 5.2 (Max)","shortName":"Claude Fable 5.2 (max)","harveyLab":0.07222222222222222,"harveyLabBreakdown":{"hallucinationsPerTask":0.75,"ungatedAverageAllPass":0.10833333333333334}}
</script>
"""


def _best(rows, name):
    mine = [r for r in rows if r["name"] == name]
    return max(mine, key=lambda r: (r["score"], r["scoreDecimal"]))


class LabSettingKeyTest(unittest.TestCase):
    def test_fallback_suffix_is_the_same_effort(self):
        a = _lab_setting_key("Claude Sonnet 5.5 (max)")
        b = _lab_setting_key("Claude Sonnet 5.5 (Max, Default Fallback)")
        self.assertEqual(a, b)
        self.assertEqual(a, ("claude sonnet 5.5", "max"))

    def test_a_different_effort_stays_different(self):
        self.assertNotEqual(
            _lab_setting_key("Claude Haiku 5.5 (max)"),
            _lab_setting_key("Claude Haiku 5.5 (Xhigh)"),
        )


class ParseAaLabTest(unittest.TestCase):
    def setUp(self):
        self.rows = parse_aa_lab(FIXTURE)

    def test_sonnet_max_is_not_ingested_twice(self):
        sonnet = [r for r in self.rows if r["name"] == "Claude Sonnet 5.5"]
        self.assertEqual(len(sonnet), 1)
        note = sonnet[0]["note"]
        self.assertTrue(note.startswith("variant: max;"))
        self.assertNotIn("with fallback", note)
        self.assertIn("before the hallucination gate", note)
        # The kept row is the unrounded object, not the table's 2.8.
        self.assertLess(sonnet[0]["scoreDecimal"], 2.8)

    def test_haiku_xhigh_is_added_and_wins(self):
        haiku = [r for r in self.rows if r["name"] == "Claude Haiku 5.5"]
        efforts = {r["fullName"] for r in haiku}
        self.assertIn("Claude Haiku 5.5 (Xhigh)", efforts)
        self.assertEqual(
            sum(1 for name in efforts if name.casefold() == "claude haiku 5.5 (max)"),
            1,
        )
        best = _best(self.rows, "Claude Haiku 5.5")
        self.assertEqual(best["fullName"], "Claude Haiku 5.5 (Xhigh)")
        self.assertEqual(best["score"], 2.8)
        self.assertNotIn("before the hallucination gate", best["note"])

    def test_lower_missing_effort_does_not_beat_the_object(self):
        fable = [r for r in self.rows if r["name"] == "Claude Fable 5.2"]
        self.assertEqual(len(fable), 2)
        best = _best(self.rows, "Claude Fable 5.2")
        self.assertEqual(best["fullName"], "Claude Fable 5.2 (max)")
        self.assertIn("before the hallucination gate", best["note"])
        self.assertNotIn("with fallback", best["note"])


# AA's page data since about mid December 2026: flat chart objects with the gated
# rate in "score" and ungatedAverageAllPass beside it, no "harveyLab" key. The
# Anthropic objects carry "Max, Default Fallback" in name and suffix, and plain
# "max" in shortName. GLM-5.3 is only in the HTML table.
FLAT_FIXTURE = """
<p>See all 5 models</p>
<table>
<tr><td>1</td><td>Anthropic</td><td>Claude Sonnet 5.5 (Max, Default Fallback)</td><td>2.8%</td><td>92.1%</td><td>1.03</td></tr>
<tr><td>2</td><td>Anthropic</td><td>Claude Fable 5.2 (Max, Default Fallback)</td><td>7.2%</td><td>91.0%</td><td>0.75</td></tr>
<tr><td>3</td><td>Anthropic</td><td>Claude Fable 5.2 (Medium, Default Fallback)</td><td>6.4%</td><td>89.3%</td><td>0.56</td></tr>
<tr><td>4</td><td>Z AI</td><td>GLM-5.3 (Max)</td><td>0.3%</td><td>93.0%</td><td>3.94</td></tr>
<tr><td>5</td><td>Google</td><td>Gemini 3.1 Pro Preview</td><td>0.0%</td><td>54.7%</td><td>1.07</td></tr>
</table>
<script>self.__next_f.push([1,"{\"id\":\"a\",\"slug\":\"claude-sonnet-5-5\",\"name\":\"Claude Sonnet 5.5 (Max, Default Fallback)\",\"shortName\":\"Claude Sonnet 5.5 (max)\",\"suffix\":\"Max, Default Fallback\",\"score\":0.027777777777777776,\"criteriaPass\":0.92,\"ungatedAverageAllPass\":0.11666666666666667,\"hallucinationsPerTask\":1.0333333333333334}"])</script>
<script>self.__next_f.push([1,"{\"id\":\"b\",\"slug\":\"claude-fable-5-2\",\"name\":\"Claude Fable 5.2 (Max, Default Fallback)\",\"shortName\":\"Claude Fable 5.2 (max)\",\"suffix\":\"Max, Default Fallback\",\"score\":0.07222222222222222,\"criteriaPass\":0.91,\"ungatedAverageAllPass\":0.10833333333333334,\"hallucinationsPerTask\":0.75}"])</script>
"""


class FlatHarveyPageTest(unittest.TestCase):
    def setUp(self):
        self.rows = parse_aa_lab(FLAT_FIXTURE)

    def test_flat_objects_keep_the_ungated_figure(self):
        sonnet = [r for r in self.rows if r["name"] == "Claude Sonnet 5.5"]
        self.assertEqual(len(sonnet), 1)
        self.assertIn("11.7% before the hallucination gate", sonnet[0]["note"])
        fable = _best(self.rows, "Claude Fable 5.2")
        self.assertEqual(fable["score"], 7.2)
        self.assertIn("10.8% before the hallucination gate", fable["note"])

    def test_default_fallback_is_not_written_as_with_fallback(self):
        for r in self.rows:
            with self.subTest(row=r["fullName"]):
                self.assertNotIn("with fallback", r["note"])
        sonnet = [r for r in self.rows if r["name"] == "Claude Sonnet 5.5"][0]
        self.assertTrue(sonnet["note"].startswith("variant: max;"))
        medium = [r for r in self.rows if r["fullName"] == "Claude Fable 5.2 (Medium, Default Fallback)"]
        self.assertEqual(len(medium), 1)
        self.assertTrue(medium[0]["note"].startswith("variant: medium;"))

    def test_table_only_row_has_no_ungated_figure(self):
        glm = [r for r in self.rows if r["name"] == "GLM-5.3"]
        self.assertEqual(len(glm), 1)
        self.assertNotIn("before the hallucination gate", glm[0]["note"])

    def test_variant_labels(self):
        self.assertEqual(_lab_variant("Max, Default Fallback"), "max")
        self.assertEqual(_lab_variant("Max"), "max")
        self.assertEqual(_lab_variant("Xhigh, Default Fallback"), "xhigh")



def _flight(payload: str) -> str:
    """Wrap page data the way AA embeds it: a JSON-encoded next_f push."""
    return "<html><script>self.__next_f.push(" + json.dumps([1, payload]) + ")</script></html>"


def _cyber_row(slug, name, short, score, refusals, deprecated=False):
    return {
        "id": "00000000-0000-0000-0000-%012d" % (abs(hash(slug)) % 10**12),
        "slug": slug, "name": name, "shortName": short, "suffix": "",
        "release": {"slug": slug, "name": name}, "deprecated": deprecated,
        "creator": {"id": "00000000-0000-0000-0000-000000000001", "slug": "lab", "name": "Lab"},
        "score": score,
        "refusalRate": sum(refusals) / 3,
        "scoreByEvaluation": {"cwe-bench-aa": 0.5, "deepsecbench-aa": 0.5, "cybergym-e2e-aa": 0.5},
        "refusalRateByEvaluation": dict(zip(("cwe-bench-aa", "deepsecbench-aa", "cybergym-e2e-aa"), refusals)),
    }


class CyberNewSchemaTest(unittest.TestCase):
    """Since 18 December 2026 AA's Cyber Index page data has no "cyberIndex"
    field; the Index is "score" beside "scoreByEvaluation", with refusal rates
    in "refusalRateByEvaluation". The parser read 0 models every morning."""

    def setUp(self):
        rows = [
            _cyber_row("mistral-5-0-flash", "Mistral 5 Flash (Max)", "Mistral 5 Flash (max)", 65.0407167235517, [0, 0, 0]),
            _cyber_row("kimi-k3-1-pro", "Kimi K3.1 Pro (Max)", "Kimi K3.1 Pro (max)", 64.0651080825665, [0, 0, 0]),
            _cyber_row("grok-4-7", "Grok 4.7 (Xhigh)", "Grok 4.7 (xhigh)", 56.432341352642, [0, 0, 0]),
            _cyber_row("gpt-6-2-astra-medium", "GPT-6.2 Astra (Medium)", "GPT-6.2 Astra (medium)", 40.7560650645453, [0, 0.0303, 1], True),
            _cyber_row("gpt-6-sol", "GPT-6 Sol (Max)", "GPT-6 Sol (max)", 36.8274946268674, [0.0917, 0, 1], True),
            _cyber_row("gpt-6-sol-daybreak-blue", "GPT-6 Sol (Daybreak Blue, max)", "GPT-6 Sol (Daybreak Blue, max)", 68.6586024559712, [0, 0, 0]),
        ]
        payload = "x:" + json.dumps([{"rows": rows}, {"rows": rows}], separators=(",", ":"))
        self.rows = parse_aa_cyber(_flight(payload))
        self.by = {r["slug"]: r for r in self.rows}

    def test_reads_new_schema(self):
        self.assertEqual(len(self.rows), 5)  # Daybreak Blue is trusted access, kept off the board
        self.assertEqual(self.by["mistral-5-0-flash"]["score"], 65.0)
        self.assertEqual(self.by["gpt-6-2-astra-medium"]["score"], 41.0)
        self.assertEqual(self.by["grok-4-7"]["variant"], "xhigh")

    def test_refusal_notes_from_new_fields(self):
        self.assertEqual(self.by["mistral-5-0-flash"]["note"], "variant: max. No tasks declined.")
        self.assertIn("refuses every CyberGym task", self.by["gpt-6-sol"]["note"])

    def test_trusted_access_note_kept(self):
        self.assertIn("GPT-6 Sol (Daybreak Blue, max)", self.by["gpt-6-sol"]["note"])
        self.assertIn("at 69 with no tasks declined", self.by["gpt-6-sol"]["note"])

    def test_old_schema_still_reads(self):
        old = [
            {"slug": "a", "shortName": "Model A (max)", "cyberIndex": 50.4, "cweBenchRefusalRate": 0, "deepsecBenchRefusalRate": 0, "cybergymE2eRefusalRate": 0},
            {"slug": "b", "shortName": "Model B (max)", "cyberIndex": 40.5, "cweBenchRefusalRate": 0, "deepsecBenchRefusalRate": 0, "cybergymE2eRefusalRate": 0},
            {"slug": "c", "shortName": "Model C", "cyberIndex": 30.0, "cweBenchRefusalRate": 0, "deepsecBenchRefusalRate": 0, "cybergymE2eRefusalRate": 0},
            {"slug": "d", "shortName": "Model D", "cyberIndex": 20.0, "cweBenchRefusalRate": 0, "deepsecBenchRefusalRate": 0, "cybergymE2eRefusalRate": 0},
            {"slug": "e", "shortName": "Model E", "cyberIndex": 10.0, "cweBenchRefusalRate": 0, "deepsecBenchRefusalRate": 0, "cybergymE2eRefusalRate": 0},
        ]
        rows = parse_aa_cyber(_flight(json.dumps(old, separators=(",", ":"))))
        self.assertEqual([r["score"] for r in rows], [50.0, 41.0, 30.0, 20.0, 10.0])


class CyberLowerEffortTest(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        spec = importlib.util.spec_from_file_location("apply_briefing_staging", Path(__file__).resolve().parent / "apply-briefing-staging.py")
        cls.mod = importlib.util.module_from_spec(spec)
        spec.loader.exec_module(cls.mod)

    def test_medium_does_not_replace_stored_max(self):
        self.assertTrue(self.mod.cyber_lower_effort("variant: max. Declines about half of tasks on safety grounds", "medium variant: medium. Declines"))

    def test_same_or_higher_effort_applies(self):
        self.assertFalse(self.mod.cyber_lower_effort("variant: max. No tasks declined.", "max variant: max. No tasks declined."))
        self.assertFalse(self.mod.cyber_lower_effort("variant: high. No tasks declined.", "max variant: max. No tasks declined."))

    def test_no_stored_variant_applies(self):
        self.assertFalse(self.mod.cyber_lower_effort("No tasks declined.", "medium"))

    def test_headline_has_no_em_dash(self):
        lines = self.mod.build_headline(
            [{"modelId": "m", "value": 65, "note": "best effort/variant: max"}], {"m": {"name": "Model M"}}
        )
        self.assertEqual(lines, ["1. Model M: 65 (max)"])

class HeadlineRoundedTest(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        spec = importlib.util.spec_from_file_location("apply_briefing_staging", Path(__file__).resolve().parent / "apply-briefing-staging.py")
        cls.mod = importlib.util.module_from_spec(spec)
        spec.loader.exec_module(cls.mod)

    def test_unrounded_note_stays_in_catalog_only(self):
        row = {"modelId": "hydrogen", "value": 51, "note": "best effort/variant: xhigh; 50.89 unrounded; AA v5.1.1"}
        original = dict(row)
        lines = self.mod.build_headline([row], {"hydrogen": {"name": "Gemini 4 Hydrogen"}})
        self.assertEqual(lines, ["1. Gemini 4 Hydrogen: 51 (xhigh)"])
        self.assertEqual(row, original)

    def test_headline_keeps_access_and_other_qualifiers(self):
        rows = [
            {"modelId": "a", "value": 40, "note": "best effort/variant: max; 39.57 unrounded; 1214 snapshot; AA v5.1.1"},
            {"modelId": "b", "value": 39, "note": ""},
        ]
        models = {"a": {"name": "Model A", "status": "partner"}, "b": {"name": "Model B"}}
        self.assertEqual(self.mod.build_headline(rows, models), [
            "1. Model A: 40 (max; 1214 snapshot; partner access only, not generally available)",
            "2. Model B: 39",
        ])

    def test_current_catalog_generates_rounded_headline(self):
        root = Path(__file__).resolve().parent.parent
        catalog = (root / "src/lib/data/catalog.ts").read_text()
        scores = sorted(
            [s for s in self.mod.parse_scores(catalog) if s["benchmarkId"] == "aa-intelligence"],
            key=lambda s: -s["value"],
        )
        models = {m["id"]: m for m in self.mod.parse_models(catalog)}
        lines = self.mod.build_headline(scores, models)
        self.assertTrue(lines)
        for line in lines:
            self.assertNotIn("unrounded", line.lower())


if __name__ == "__main__":
    unittest.main()
