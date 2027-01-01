"""
Train and test a model that reads the skills in a job posting and predicts the job role.

It checks that the skills used in the app really separate the job roles.

    python train_model.py

Needs raw/postings.csv (see README). Writes model_evaluation.json.
"""
import json
import sys
from pathlib import Path

import pandas as pd
from sklearn.dummy import DummyClassifier
from sklearn.linear_model import LogisticRegression
from sklearn.metrics import accuracy_score, classification_report, f1_score
from sklearn.model_selection import GroupKFold, cross_val_predict

ROOT = Path(__file__).resolve().parent
sys.path.insert(0, str(ROOT / "scripts"))
from prepare_data import GENERAL_SKILLS, SKILLS, assign_roles, clean, read_descriptions


def load():
    """One row per cleaned posting: which skills it mentions, its role and its company."""
    columns = ["job_id", "company_name", "title", "description"]
    df, _ = clean(pd.read_csv(ROOT / "raw" / "postings.csv", usecols=columns))
    role = assign_roles(df.title)
    df, role = df[role.notna()].reset_index(drop=True), role[role.notna()].reset_index(drop=True)
    X = read_descriptions(df.description)[[s[0] for s in SKILLS + GENERAL_SKILLS]].astype(float)
    return X, role, df.company_name.fillna("unknown")


def main():
    X, y, company = load()
    # Postings from one company are often copies of each other, so a company is never in both train and test.
    folds = GroupKFold(n_splits=5)
    chance = cross_val_predict(LogisticRegression(max_iter=300), X, y, groups=company, cv=folds, method="predict_proba", n_jobs=5)
    names = sorted(y.unique())
    guess = pd.Series(chance.argmax(1)).map(dict(enumerate(names)))
    best_three = [[names[i] for i in row] for row in chance.argsort(1)[:, -3:]]
    base = cross_val_predict(DummyClassifier(strategy="most_frequent"), X, y, groups=company, cv=folds)
    report = classification_report(y, guess, output_dict=True, zero_division=0)
    result = {
        "task": "Predict the job role from the skills in the posting",
        "postings": len(y), "roles": len(names), "companies": int(company.nunique()),
        "test": "5-fold cross-validation, no company in both train and test",
        "accuracy": round(accuracy_score(y, guess), 3), "topThreeAccuracy": round(sum(a in b for a, b in zip(y, best_three)) / len(y), 3),
        "macroF1": round(f1_score(y, guess, average="macro"), 3), "baselineAccuracy": round(accuracy_score(y, base), 3),
        "perRole": {r: {k: round(report[r][k], 3) for k in ("precision", "recall", "f1-score")} for r in names},
    }
    (ROOT / "model_evaluation.json").write_text(json.dumps(result, indent=2), encoding="utf-8")
    print({k: v for k, v in result.items() if k != "perRole"})


if __name__ == "__main__":
    main()
