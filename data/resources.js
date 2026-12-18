/*
 * Resources page. Only add links that you have checked.
 * kind: "official" (KAUST Academy / course), "docs" (library documentation),
 *       "site" (made by Study Question Bank), "dataset"
 */
window.SQB_RESOURCES = [
  {
    stage: "stage-2", title: "Stage 2 — Introduction to AI",
    groups: [
      {
        title: "Course material (official)",
        items: [
          { kind: "official", title: "KAUST Academy — Introduction to AI (GitHub)", url: "https://github.com/KAUST-Academy/KAUST_Academy_2026_Introduction_To_AI",
            note: "Official repository: Slides, Labs, Exercises and summaries. The slides are shared there by the academy, so they are linked, not copied." }
        ]
      },
      {
        title: "Practical exam (2024 lab exam)",
        items: [
          { kind: "site", title: "2024 practical exam — study it step by step", href: "#/stage/stage-2/practical" },
          { kind: "site", title: "Code toolkit from the labs", href: "#/subject/practical-exam/toolkit" },
          { kind: "dataset", title: "Q1 dataset (football matches) — kagglehub id", code: "alihabibullah/question-1-dataset-for-exam",
            note: "Loaded in the exam notebook with kagglehub.dataset_download(...); file data.csv" },
          { kind: "dataset", title: "Q2 dataset (WiFi activity recognition) — kagglehub id", code: "alihabibullah/question-2-data",
            note: "File WiFiSensingDataset.pt (PyTorch tensors X_train, y_train, X_test, y_test)" },
          { kind: "dataset", title: "Q3 dataset (carbon emissions) — kagglehub id", code: "mohammad2012191/q3-data",
            note: "Loaded in the exam notebook with kagglehub.dataset_download(...); file train.csv" }
        ]
      },
      {
        title: "Library documentation (official)",
        items: [
          { kind: "docs", title: "NumPy documentation", url: "https://numpy.org/doc/stable/" },
          { kind: "docs", title: "pandas documentation", url: "https://pandas.pydata.org/docs/" },
          { kind: "docs", title: "scikit-learn user guide", url: "https://scikit-learn.org/stable/user_guide.html" },
          { kind: "docs", title: "PyTorch documentation", url: "https://pytorch.org/docs/stable/index.html" },
          { kind: "docs", title: "LightGBM documentation", url: "https://lightgbm.readthedocs.io/en/stable/" },
          { kind: "docs", title: "CatBoost documentation", url: "https://catboost.ai/docs/" },
          { kind: "docs", title: "Matplotlib documentation", url: "https://matplotlib.org/stable/" },
          { kind: "docs", title: "seaborn documentation", url: "https://seaborn.pydata.org/" },
          { kind: "docs", title: "Google Colab", url: "https://colab.research.google.com/" }
        ]
      }
    ]
  },
  {
    stage: "all", title: "Downloads made by Study Question Bank",
    groups: [
      {
        title: "Study documents",
        items: [
          { kind: "site", title: "PDF of any subject, lesson or topic — use “Download PDF” on its page", href: "#/stage/stage-1" },
          { kind: "site", title: "Complete Stage 2 theory question bank (PDF)", href: "#/stage/stage-2/theory" },
          { kind: "site", title: "Practical exam notebooks (.ipynb, practice and solution)", href: "#/stage/stage-2/practical" }
        ]
      }
    ]
  }
];
