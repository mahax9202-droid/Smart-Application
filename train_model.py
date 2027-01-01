"""
Train and test a model that reads the skills in a job posting and predicts the job role.

It checks that the skills used in the app really separate the 14 roles.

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
from prepare_data import ROLES, SKILLS, clean


def load():
    """One row per cleaned posting: which skills it mentions, its role and its company."""
    columns = ["job_id", "company_name", "title", "description"]
    df, _ = clean(pd.read_csv(ROOT / "raw" / "postings.csv", usecols=columns))
    title, role = df.title.str.lower(), pd.Series(index=df.index, dtype=object)
    for rid, *_, yes, no in ROLES:
        role[title.str.contains(yes, regex=True) & ~title.str.contains(no, regex=True) & role.isna()] = rid
    df, role = df[role.notna()], role[role.notna()]
    text = df.description.str.lower()
    X = pd.DataFrame({name: text.str.contains(pattern, regex=True).astype(int) for name, _, pattern, _ in SKILLS})
    return X, role, df.company_name.fillna("unknown")


def main():
    X, y, company = load()
    # Postings from one company are often copies of each other, so a company is never in both train and test.
    folds = GroupKFold(n_splits=5)
    model = LogisticRegression(max_iter=2000, class_weight="balanced")
    guess = cross_val_predict(model, X, y, groups=company, cv=folds)
    base = cross_val_predict(DummyClassifier(strategy="most_frequent"), X, y, groups=company, cv=folds)
    report = classification_report(y, guess, output_dict=True, zero_division=0)
    result = {
        "task": "Predict the job role from the skills in the posting",
        "postings": len(y), "roles": int(y.nunique()), "companies": int(company.nunique()),
        "test": "5-fold cross-validation, no company in both train and test",
        "accuracy": round(accuracy_score(y, guess), 3), "macroF1": round(f1_score(y, guess, average="macro"), 3),
        "baselineAccuracy": round(accuracy_score(y, base), 3),
        "perRole": {r: {k: round(report[r][k], 3) for k in ("precision", "recall", "f1-score")} for r in sorted(y.unique())},
    }
    (ROOT / "model_evaluation.json").write_text(json.dumps(result, indent=2), encoding="utf-8")
    print(json.dumps(result, indent=1))


if __name__ == "__main__":
    main()
