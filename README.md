# Smart Application

Estimates how well a resume fits a job description and explains what moved the result, in English and Arabic.

Team project for **Applied Machine Learning Fundamentals**, [SDAIA Academy](https://github.com/SDAIAAcademy).

## Results

The task is to separate pairs labelled *No Fit* from pairs labelled *Potential Fit* or *Good Fit*. Every resume and every job in each test was unseen during training.

| Model | Accuracy | Macro F1 | ROC AUC |
|---|---|---|---|
| Always guess one class | 50.0% | 0.33 | 0.50 |
| **Logistic regression (used in the app)** | **65.7%** | **0.66** | **0.71** |
| Random forest | 68.0% | 0.68 | 0.74 |

The 95% interval for the app's accuracy is 63.7% to 67.6%. The random forest scores slightly higher, but logistic regression lets the page show exactly what raised or lowered each result.

![Confusion matrix and calibration chart](results/evaluation.png)

**Where it is wrong:** the app calls a score between 40% and 60% "too close to call". That covers 41% of pairs, where it is right only 56% of the time. On the rest it is right 72% of the time.

## How it works

1. Both texts become eight numbers: text similarity, keyword and title coverage, skills found and missing, years required, experience gap and education gap.
2. Logistic regression turns them into a chance of fit.
3. The same model runs in the browser, so the text never leaves the device.

## How it was tested

- **No overlap.** In the dataset's own split, 99.9% of test rows use a resume that is also in the training file. This project uses 5×5 cross-validation that holds out both the resumes and the jobs.
- **Nothing learned from test text.** Word weights are fitted on the training part of each fold only.
- **Honest interval.** Uncertainty is measured by resampling whole jobs, because rows from one job are related.
- **Same answer in both languages of code.** A test compares the Python and browser models on more than 300 pairs.

## Run it

Open `index.html` in a browser. Nothing needs installing.

To retrain and test:

```bash
pip install -r requirements.txt
python src/train.py
python -m pytest
```

The first run downloads the dataset, about 69 MB. The browser comparison test also needs Node.js.

## Limits

- It reads English text only. Arabic is for the interface.
- Skills are matched from a fixed list, so unlisted skills are missed.
- The dataset does not explain how its labels were decided, and it has only 351 different jobs.
- It has not been tested for fairness between groups of people. Use it to find gaps in a resume, not to accept or reject anyone.

## Data

[resume-job-description-fit](https://huggingface.co/datasets/cnamuangtoun/resume-job-description-fit) on Hugging Face: 7,987 usable pairs, 643 resumes and 351 jobs. The dataset page states no license, so the data is not copied into this repository.

## Team

[mahax9202-droid](https://github.com/mahax9202-droid) · [nouraalmedlej](https://github.com/nouraalmedlej) · [JanaAlharbiii](https://github.com/JanaAlharbiii)
