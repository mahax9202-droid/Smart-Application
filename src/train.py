"""Train and test the resume-to-job fit model.

    python src/train.py

Downloads the public dataset on the first run (about 69 MB, kept in data/).
Writes results/metrics.json, results/evaluation.png and app/model-data.js.
"""
import json
import urllib.request
from concurrent.futures import ThreadPoolExecutor
from pathlib import Path

import matplotlib
matplotlib.use("Agg")
import matplotlib.pyplot as plt
import numpy as np
import pandas as pd
from sklearn.base import BaseEstimator, TransformerMixin
from sklearn.ensemble import RandomForestClassifier
from sklearn.linear_model import LogisticRegression
from sklearn.metrics import accuracy_score, brier_score_loss, confusion_matrix, f1_score, roc_auc_score
from sklearn.pipeline import make_pipeline
from sklearn.preprocessing import StandardScaler

import features as F

ROOT = Path(__file__).resolve().parent.parent
SOURCE = "https://huggingface.co/datasets/cnamuangtoun/resume-job-description-fit/resolve/main/"
FOLDS = 5
SEED = 0


def load():
    frames = []
    for name in ("train.csv", "test.csv"):
        path = ROOT / "data" / name
        if not path.exists():
            path.parent.mkdir(exist_ok=True)
            print("downloading", name)
            urllib.request.urlretrieve(SOURCE + name, path)
        frames.append(pd.read_csv(path).assign(split=name[:-4]))
    data = pd.concat(frames, ignore_index=True)
    # A few pairs appear twice, some with different labels. Drop every copy of those.
    key = ["resume_text", "job_description_text"]
    conflicting = data.groupby(key).label.transform("nunique") > 1
    return data[~conflicting].drop_duplicates(key).reset_index(drop=True)


class Clip(TransformerMixin, BaseEstimator):
    """Keep every input inside the range seen in training (5th to 95th percentile).

    Without this, unusual text such as a very short resume gets an
    overconfident score.
    """

    def fit(self, X, y=None):
        self.low_, self.high_ = np.percentile(X, [5, 95], axis=0)
        return self

    def transform(self, X):
        return np.clip(X, self.low_, self.high_)


def logistic():
    return make_pipeline(Clip(), StandardScaler(), LogisticRegression(max_iter=1000))


class Pairs:
    """Describes each unique document once, then builds features for any rows."""

    def __init__(self, data):
        resumes, self.ri = np.unique(data.resume_text, return_inverse=True)
        jobs, self.ji = np.unique(data.job_description_text, return_inverse=True)
        self.R, self.J = [F.describe(t) for t in resumes], [F.describe(t) for t in jobs]

    def matrix(self, fit_rows, rows):
        """Word weights come from fit_rows only, so test documents never leak in."""
        idf = F.fit_idf([self.R[i] for i in np.unique(self.ri[fit_rows])] + [self.J[i] for i in np.unique(self.ji[fit_rows])])
        rv = {i: F.vector(self.R[i], idf) for i in np.unique(self.ri[rows])}
        jv = {i: F.vector(self.J[i], idf) for i in np.unique(self.ji[rows])}
        X = [F.pair_features(self.R[r], self.J[j], rv[r], jv[j], idf) for r, j in zip(self.ri[rows], self.ji[rows])]
        return np.array(X), idf


def strict_cv(pairs, y):
    """Score each pair with a model that saw neither its resume nor its job."""
    rng = np.random.default_rng(SEED)
    resume_fold = (rng.permutation(len(pairs.R)) % FOLDS)[pairs.ri]
    job_fold = (rng.permutation(len(pairs.J)) % FOLDS)[pairs.ji]
    probability = {"logistic": np.zeros(len(y)), "forest": np.zeros(len(y))}

    def one(fold):
        a, b = fold
        train = np.where((resume_fold != a) & (job_fold != b))[0]
        test = np.where((resume_fold == a) & (job_fold == b))[0]
        X, _ = pairs.matrix(train, np.concatenate([train, test]))
        Xtr, Xte = X[:len(train)], X[len(train):]
        forest = RandomForestClassifier(200, min_samples_leaf=15, random_state=SEED)
        return test, {"logistic": logistic().fit(Xtr, y[train]).predict_proba(Xte)[:, 1],
                      "forest": forest.fit(Xtr, y[train]).predict_proba(Xte)[:, 1]}

    with ThreadPoolExecutor(6) as pool:
        for test, out in pool.map(one, [(a, b) for a in range(FOLDS) for b in range(FOLDS)]):
            for name in out:
                probability[name][test] = out[name]
    return probability


def scores(y, p):
    guess = p >= 0.5
    return {"accuracy": accuracy_score(y, guess), "macro_f1": f1_score(y, guess, average="macro"),
            "roc_auc": roc_auc_score(y, p), "brier": brier_score_loss(y, p)}


def error_analysis(labels, y, p):
    """Where the model is right and wrong."""
    right = (p >= 0.5) == y
    clear = (p < 0.4) | (p >= 0.6)
    return {"correct_by_original_label": {name: right[labels == name].mean() for name in ("No Fit", "Potential Fit", "Good Fit")},
            "clear_results": {"share_of_pairs": clear.mean(), "accuracy": right[clear].mean()},
            "too_close_to_call": {"share_of_pairs": 1 - clear.mean(), "accuracy": right[~clear].mean()}}


def job_bootstrap(y, p, jobs, rounds=500):
    """95% interval, resampling whole jobs because rows of one job are related."""
    rng = np.random.default_rng(SEED)
    rows = [np.where(jobs == j)[0] for j in np.unique(jobs)]
    acc, auc = [], []
    for _ in range(rounds):
        pick = np.concatenate([rows[i] for i in rng.integers(0, len(rows), len(rows))])
        acc.append(accuracy_score(y[pick], p[pick] >= 0.5))
        auc.append(roc_auc_score(y[pick], p[pick]))
    return {"accuracy": np.percentile(acc, [2.5, 97.5]).tolist(), "roc_auc": np.percentile(auc, [2.5, 97.5]).tolist()}


def chart(y, p, path):
    cm = confusion_matrix(y, p >= 0.5)
    fig, (left, right) = plt.subplots(1, 2, figsize=(10, 4.2))
    left.imshow(cm, cmap="RdPu", vmin=0, vmax=cm.max() * 1.3)
    for (i, k), n in np.ndenumerate(cm):
        left.text(k, i, f"{n:,}", ha="center", va="center", fontsize=15, color="white" if i == k else "black")
    left.set(xticks=[0, 1], yticks=[0, 1], xticklabels=["No fit", "Fit"], yticklabels=["No fit", "Fit"],
             xlabel="Predicted", ylabel="Actual", title="Unseen resumes and jobs")
    edges = np.quantile(p, np.linspace(0, 1, 11))
    bins = np.clip(np.searchsorted(edges, p, side="right") - 1, 0, 9)
    right.plot([0, 1], [0, 1], "--", color="#999", label="Perfect")
    right.plot([p[bins == b].mean() for b in range(10)], [y[bins == b].mean() for b in range(10)], "o-", color="#C2407E", label="Model")
    right.set(xlim=(0, 1), ylim=(0, 1), xlabel="Predicted chance of fit", ylabel="Actual share that fit", title="Can the percentage be trusted?")
    right.legend()
    fig.tight_layout()
    fig.savefig(path, dpi=130)


def main():
    data = load()
    y = (data.label != "No Fit").astype(int).values
    pairs = Pairs(data)
    print(f"{len(data):,} pairs, {len(pairs.R)} resumes, {len(pairs.J)} jobs, {y.mean():.1%} fit")

    p = strict_cv(pairs, y)
    metrics = {"task": "Fit (Potential or Good) vs No Fit", "pairs": len(data), "resumes": len(pairs.R), "jobs": len(pairs.J),
               "test": "5x5 cross-validation: every test resume and every test job is unseen",
               "baseline_accuracy": float(max(y.mean(), 1 - y.mean())), "logistic": scores(y, p["logistic"]),
               "random_forest": scores(y, p["forest"]), "logistic_95_interval": job_bootstrap(y, p["logistic"], pairs.ji),
               "error_analysis": error_analysis(data.label.values, y, p["logistic"]),
               "confusion_matrix": confusion_matrix(y, p["logistic"] >= 0.5).tolist()}

    everything = np.arange(len(y))
    X, idf = pairs.matrix(everything, everything)
    model = logistic().fit(X, y)
    clip, scale, clf = model
    metrics["weights"] = dict(zip(F.FEATURES, clf.coef_[0].round(4).tolist()))

    (ROOT / "results").mkdir(exist_ok=True)
    chart(y, p["logistic"], ROOT / "results" / "evaluation.png")
    (ROOT / "results" / "metrics.json").write_text(json.dumps(metrics, indent=2, default=lambda v: float(v)), encoding="utf-8")
    exported = {"features": F.FEATURES, "low": clip.low_.tolist(), "high": clip.high_.tolist(), "mean": scale.mean_.tolist(), "scale": scale.scale_.tolist(), "coef": clf.coef_[0].tolist(),
                "intercept": float(clf.intercept_[0]), "idf": {t: round(w, 5) for t, w in idf.items()}, "skills": F.SKILLS,
                "stop": sorted(F.STOP), "accuracy": metrics["logistic"]["accuracy"], "baseline": metrics["baseline_accuracy"]}
    (ROOT / "app" / "model-data.js").write_text("var MODEL = " + json.dumps(exported, separators=(",", ":")) + ";\n", encoding="utf-8")
    print(json.dumps(metrics, indent=2, default=lambda v: float(v)))


if __name__ == "__main__":
    main()
