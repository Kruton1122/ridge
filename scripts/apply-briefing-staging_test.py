#!/usr/bin/env python3
"""Step 5 vs Step 5 Preview matcher gates.

AA's plain "Step 5" must land on the GA row. "Step 5 Preview" and Arena+'s
hyphenated "Step-5" must stay on the preview.

Run: python3 scripts/apply-briefing-staging_test.py
"""
import importlib.util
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


if __name__ == "__main__":
    unittest.main()
