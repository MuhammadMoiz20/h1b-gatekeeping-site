"""Rolling-origin temporal validation: train on year(s) before t, predict t.
No year feature. Same features and LightGBM settings as analysis.py 5d."""
import numpy as np, pandas as pd, lightgbm as lgb
from sklearn.metrics import r2_score, roc_auc_score

df = pd.read_csv("data/analysis_panel.csv")
df = df[df.fy <= 2022].copy()
NUM = ["log_initial", "continuing_share", "log_prev_initial",
       "prev_denial_rate", "years_active", "is_repeat_sponsor"]
CAT = ["sector", "state_grp"]
for c in CAT: df[c] = df[c].astype("category")
X, y, yb = df[NUM + CAT], df.denial_rate.values, df.any_denial.values

def fit(tr, te):
    reg = lgb.LGBMRegressor(n_estimators=400, learning_rate=0.05, num_leaves=48,
                            min_child_samples=40, random_state=45, verbose=-1)
    reg.fit(X[tr], y[tr]); p = reg.predict(X[te])
    return r2_score(y[te], p), roc_auc_score(yb[te], p), y[tr].mean(), y[te].mean(), p.mean()

rows = []
for t in range(2018, 2023):
    te = (df.fy == t).values
    for label, tr in [("prev year", (df.fy == t-1).values), ("all prior", (df.fy < t).values)]:
        r2, auc, mtr, mte, mp = fit(tr, te)
        rows.append(dict(train=label, test=t, R2=round(r2,3), AUC=round(auc,3),
                         train_mean=round(mtr,3), test_mean=round(mte,3), pred_mean=round(mp,3)))
out = pd.DataFrame(rows)
print(out.to_string(index=False))
out.to_csv("rolling_temporal.csv", index=False)
