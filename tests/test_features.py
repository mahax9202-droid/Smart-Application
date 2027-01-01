import sys
from pathlib import Path

import numpy as np

sys.path.insert(0, str(Path(__file__).resolve().parent.parent / "src"))
import features as F


def test_overlapping_jobs_are_counted_once():
    assert F.years_worked("Analyst 2015 - 2019. Consultant 01/2017 to 2020.") == 5


def test_present_means_the_year_of_the_data():
    assert F.years_worked("Engineer, 2020 - present") == 4


def test_years_required_reads_common_forms():
    assert F.years_required("5+ years of SQL") == 5
    assert F.years_required("3-5 years experience") == 3
    assert F.years_required("no number here") == 0


def test_skills_match_whole_words_only():
    assert F.find_skills("JavaScript developer") == ["JavaScript"]
    assert "Excel" not in F.find_skills("I excelled at school")


def test_education_takes_the_highest_level():
    assert F.education("Bachelor's in CS, Master's in AI") == 3


def test_idf_uses_only_the_documents_given():
    idf = F.fit_idf([F.describe("python sql")] * 3, min_df=3)
    assert set(idf) == {"python", "sql"}


def test_empty_text_gives_finite_numbers():
    d = F.describe("")
    assert np.isfinite(F.pair_features(d, d, {}, {}, {})).all()
