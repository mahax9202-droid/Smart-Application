"""The browser model must give the same answer as Python."""
import json
import math
import shutil
import subprocess
import sys
from pathlib import Path

import pytest

ROOT = Path(__file__).resolve().parent.parent
sys.path.insert(0, str(ROOT / "src"))
import features as F

MODEL = json.loads((ROOT / "app" / "model-data.js").read_text(encoding="utf-8")[len("var MODEL = "):].rstrip().rstrip(";"))
STRONG = "Data Engineer 2015 - present. Python, SQL, Spark, Airflow, AWS, ETL pipelines. Bachelor's degree."
WEAK = "Cashier 2021 - 2022. Customer service and sales. Diploma."
JOB = "Data Engineer with 5+ years building ETL pipelines in Python, SQL, Spark and AWS. Bachelor's degree required."
EDGE = ["", "constructor toString __proto__ hasOwnProperty", "C# / C++ – ASP.NET, 06/2012 – 03/2018; PhD", "مهندس بيانات Python SQL 3 yrs"]


def python_probability(resume, job):
    r, j = F.describe(resume), F.describe(job)
    x = F.pair_features(r, j, F.vector(r, MODEL["idf"]), F.vector(j, MODEL["idf"]), MODEL["idf"])
    z = sum((min(max(v, lo), hi) - m) / s * c for v, lo, hi, m, s, c in zip(x, MODEL["low"], MODEL["high"], MODEL["mean"], MODEL["scale"], MODEL["coef"]))
    return 1 / (1 + math.exp(-(z + MODEL["intercept"])))


@pytest.mark.skipif(not shutil.which("node"), reason="needs Node.js")
def test_browser_matches_python():
    pairs = [(a, b) for a in [STRONG, WEAK, *EDGE] for b in [JOB, *EDGE]]
    path = ROOT / "data" / "train.csv"
    if path.exists():
        import pandas as pd
        sample = pd.read_csv(path).sample(300, random_state=1)
        pairs += list(zip(sample.resume_text, sample.job_description_text))
    script = """const fs=require('fs');const M=new Function(fs.readFileSync('app/model-data.js','utf8')+';return MODEL')();
      const m=require('./app/model.js')(M);const p=JSON.parse(fs.readFileSync(0,'utf8'));
      console.log(JSON.stringify(p.map(([a,b])=>m.predict(a,b).probability)))"""
    out = subprocess.run(["node", "-e", script], input=json.dumps(pairs), capture_output=True, text=True, cwd=ROOT, check=True, encoding="utf-8")
    for (r, j), got in zip(pairs, json.loads(out.stdout)):
        assert got == pytest.approx(python_probability(r, j), abs=1e-9)


def test_relevant_resume_beats_unrelated_one():
    assert python_probability(STRONG, JOB) > python_probability(WEAK, JOB) + 0.1


def test_extreme_text_is_never_certain():
    for resume in [JOB, JOB * 50, "x", *EDGE]:
        assert 0.02 < python_probability(resume, JOB) < 0.98


def test_more_experience_never_hurts():
    less = STRONG.replace("2015 - present", "2022 - present")
    assert python_probability(STRONG, JOB) >= python_probability(less, JOB)


def test_model_learned_more_than_guessing():
    m = json.loads((ROOT / "results" / "metrics.json").read_text())
    assert m["logistic_95_interval"]["accuracy"][0] > m["baseline_accuracy"]
