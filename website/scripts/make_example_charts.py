"""
Generate the worked-example figures for the AI-Assisted Data Science Project
Studio demo site (the synthetic "bike-share" project).

Run from the website/ folder:
    python3 scripts/make_example_charts.py

Outputs SVGs to src/assets/charts/.

The data here is SYNTHETIC and generated deterministically (fixed seed) — it
stands in for a real public bike-share dataset so the example explainer and
journal have honest-looking figures. The relationships are built so that
temperature and working-day status carry most of the signal, and the
temperature response is deliberately nonlinear (rides peak in comfortable
weather and drop off on cold and very hot days) so the gradient-boosted tree
genuinely beats the linear baseline, which matches the worked-example
narrative in the content files.

Two models are fit on the same chronological split:
  * a linear regression baseline (plain numpy least squares), and
  * a gradient-boosted tree (scikit-learn if installed, otherwise a small
    deterministic numpy implementation).
The committed SVGs in the repo were generated with the numpy fallback; the
journal and explainer copy quotes those MAE numbers, so if you regenerate the
charts with scikit-learn installed, re-check the numbers in the content files.
"""
import os
from datetime import date, timedelta

import numpy as np
import matplotlib
matplotlib.use("Agg")
import matplotlib.pyplot as plt
import matplotlib.dates as mdates

rng = np.random.default_rng(7)

OUT = os.path.join(os.path.dirname(__file__), "..", "src", "assets", "charts")
os.makedirs(OUT, exist_ok=True)

INK = "#1f2933"
ACCENT = "#2f6f8f"
ACCENT2 = "#c1666b"
GRID = "#d9d6cc"

plt.rcParams.update({
    "font.size": 12,
    "text.color": INK,
    "axes.edgecolor": INK,
    "axes.labelcolor": INK,
    "xtick.color": INK,
    "ytick.color": INK,
    "axes.titlecolor": INK,
    "axes.spines.top": False,
    "axes.spines.right": False,
})

# ---- synthetic data: two years of daily rides ----
n = 731
start = date(2024, 1, 1)
days = np.array([start + timedelta(days=i) for i in range(n)])
doy = np.array([d.timetuple().tm_yday for d in days])
month = np.array([d.month for d in days])
weekday = np.array([d.weekday() for d in days])      # 0=Mon .. 6=Sun
working = (weekday < 5).astype(float)                 # weekdays are working days

holiday = np.zeros(n)
holiday[rng.choice(n, size=10, replace=False)] = 1.0

season = np.sin(2 * np.pi * (doy - 110) / 365)
temp = 15 + 12 * season + rng.normal(0, 2.5, n)
humidity = 60 + 15 * np.sin(2 * np.pi * (doy - 30) / 365) + rng.normal(0, 8, n)
windspeed = np.clip(12 + rng.normal(0, 4, n), 0, None)

# Nonlinear comfort response: ridership peaks near 24°C and falls away on
# cold days and on the hottest days. A straight line in temperature cannot
# capture this, which is the gap the tree model closes.
comfort = -3.2 * (temp - 24.0) ** 2

rides = (
    2750
    + comfort             # temperature: dominant, nonlinear driver
    + 620 * working       # working day: strong driver
    - 7 * humidity        # humidity: small negative
    - 14 * windspeed      # wind: small negative
    - 300 * holiday       # holidays: a little quieter
    + 180 * season
    + rng.normal(0, 210, n)
)
rides = np.clip(rides, 100, None).round().astype(int)

# ---- time-based split: ~18 months train, ~6 months test ----
split = int(n * 0.75)
features = np.column_stack([temp, humidity, windspeed, working, holiday])
feat_names = ["Temperature", "Humidity", "Windspeed", "Working day", "Holiday"]
Xtr, Xte, ytr, yte = features[:split], features[split:], rides[:split], rides[split:]

# ---- linear regression baseline (numpy least squares, no sklearn needed) ----
A_tr = np.column_stack([np.ones(len(Xtr)), Xtr])
coef, *_ = np.linalg.lstsq(A_tr, ytr, rcond=None)
pred_linear = np.column_stack([np.ones(len(Xte)), Xte]) @ coef


# ---- gradient-boosted tree: sklearn if available, numpy fallback if not ----
def _fit_tree(X, y, depth, min_leaf, gains):
    """Small exact regression tree on quantile thresholds. Deterministic.
    Accumulates squared-error reduction per feature into `gains`."""
    node_mean = float(y.mean())
    if depth == 0 or len(y) < 2 * min_leaf:
        return lambda Z: np.full(len(Z), node_mean)
    base = float(((y - node_mean) ** 2).sum())
    best = None
    for j in range(X.shape[1]):
        values = np.unique(X[:, j])
        if len(values) < 2:
            continue
        if len(values) <= 12:
            thresholds = (values[:-1] + values[1:]) / 2
        else:
            thresholds = np.unique(np.quantile(X[:, j], np.linspace(0.05, 0.95, 19)))
        for t in thresholds:
            left = X[:, j] <= t
            n_left = int(left.sum())
            if n_left < min_leaf or len(y) - n_left < min_leaf:
                continue
            yl, yr = y[left], y[~left]
            sse = float(((yl - yl.mean()) ** 2).sum() + ((yr - yr.mean()) ** 2).sum())
            if best is None or sse < best[0]:
                best = (sse, j, t, left)
    if best is None or best[0] >= base:
        return lambda Z: np.full(len(Z), node_mean)
    sse, j, t, left = best
    gains[j] += base - sse
    predict_left = _fit_tree(X[left], y[left], depth - 1, min_leaf, gains)
    predict_right = _fit_tree(X[~left], y[~left], depth - 1, min_leaf, gains)

    def predict(Z):
        mask = Z[:, j] <= t
        out = np.empty(len(Z))
        if mask.any():
            out[mask] = predict_left(Z[mask])
        if (~mask).any():
            out[~mask] = predict_right(Z[~mask])
        return out

    return predict


def _fit_gbm(X, y, n_rounds=200, learning_rate=0.1, depth=3, min_leaf=8):
    """Deterministic numpy gradient boosting for squared error."""
    gains = np.zeros(X.shape[1])
    f0 = float(y.mean())
    trees = []
    current = np.full(len(y), f0)
    for _ in range(n_rounds):
        tree = _fit_tree(X, y - current, depth, min_leaf, gains)
        current = current + learning_rate * tree(X)
        trees.append(tree)

    def predict(Z):
        out = np.full(len(Z), f0)
        for tree in trees:
            out += learning_rate * tree(Z)
        return out

    return predict, gains / gains.sum()


try:
    from sklearn.ensemble import GradientBoostingRegressor
    model = GradientBoostingRegressor(random_state=7)
    model.fit(Xtr, ytr)
    pred_tree = model.predict(Xte)
    importances = np.asarray(model.feature_importances_, dtype=float)
    importances = importances / importances.sum()
except Exception:  # no sklearn: small deterministic numpy gradient boosting
    predict_tree, importances = _fit_gbm(Xtr, ytr.astype(float))
    pred_tree = predict_tree(Xte)

# ---- sanity numbers (also quoted in the journal/explainer copy) ----
mae_linear = float(np.mean(np.abs(pred_linear - yte)))
mae_tree = float(np.mean(np.abs(pred_tree - yte)))
monthly_mean = {m: float(ytr[month[:split] == m].mean()) for m in np.unique(month[:split])}
pred_seasonal = np.array([monthly_mean[m] for m in month[split:]])
mae_seasonal = float(np.mean(np.abs(pred_seasonal - yte)))
mean_rides = float(rides.mean())


def save(fig, name):
    fig.savefig(os.path.join(OUT, name), format="svg", transparent=True, bbox_inches="tight")
    plt.close(fig)


# 1) seasonal rides over two years (journal wk4 + explainer hero)
fig, ax = plt.subplots(figsize=(7.2, 3.4))
ax.plot(days, rides, color=ACCENT, lw=0.8, alpha=0.5)
roll = np.convolve(rides, np.ones(14) / 14, mode="same")
ax.plot(days, roll, color=INK, lw=2.0, label="14-day average")
ax.set_title("Daily bike-share rides over two years")
ax.set_ylabel("Rides per day")
ax.xaxis.set_major_formatter(mdates.DateFormatter("%b %Y"))
ax.grid(True, color=GRID, lw=0.6)
ax.legend(frameon=False, loc="upper left")
save(fig, "seasonal-rides.svg")

# 2) distribution of daily rides (explainer data)
fig, ax = plt.subplots(figsize=(5.6, 3.4))
ax.hist(rides, bins=30, color=ACCENT, alpha=0.85, edgecolor="white")
ax.set_title("Distribution of daily rides")
ax.set_xlabel("Rides per day")
ax.set_ylabel("Number of days")
ax.grid(True, axis="y", color=GRID, lw=0.6)
save(fig, "rides-distribution.svg")

# 3) linear baseline, predicted vs actual on the held-out period (journal wk6)
test_days = days[split:]
fig, ax = plt.subplots(figsize=(7.2, 3.4))
ax.plot(test_days, yte, color=INK, lw=1.8, label="Actual")
ax.plot(test_days, pred_linear, color=ACCENT2, lw=1.8, ls="--", label="Predicted")
ax.set_title(f"Linear model on the held-out period (MAE ≈ {mae_linear:,.0f} rides)")
ax.set_ylabel("Rides per day")
ax.xaxis.set_major_formatter(mdates.DateFormatter("%b %Y"))
ax.grid(True, color=GRID, lw=0.6)
ax.legend(frameon=False, loc="upper left")
save(fig, "predicted-vs-actual.svg")

# 4) gradient-boosted tree, same split (journal wk8 + explainer validation)
fig, ax = plt.subplots(figsize=(7.2, 3.4))
ax.plot(test_days, yte, color=INK, lw=1.8, label="Actual")
ax.plot(test_days, pred_tree, color=ACCENT2, lw=1.8, ls="--", label="Predicted")
ax.set_title(f"Gradient-boosted tree on the held-out period (MAE ≈ {mae_tree:,.0f} rides)")
ax.set_ylabel("Rides per day")
ax.xaxis.set_major_formatter(mdates.DateFormatter("%b %Y"))
ax.grid(True, color=GRID, lw=0.6)
ax.legend(frameon=False, loc="upper left")
save(fig, "predicted-vs-actual-tree.svg")

# 5) feature importance from the tree (explainer findings + journal wk8)
order = np.argsort(importances)
fig, ax = plt.subplots(figsize=(5.6, 3.4))
ax.barh(np.array(feat_names)[order], importances[order], color=ACCENT)
ax.set_title("What drives the prediction")
ax.set_xlabel("Relative importance")
ax.grid(True, axis="x", color=GRID, lw=0.6)
save(fig, "feature-importance.svg")

print("wrote:", sorted(os.listdir(OUT)))
print(f"mean daily rides:      {mean_rides:,.0f}")
print(f"seasonal-baseline MAE: {mae_seasonal:,.0f}")
print(f"linear MAE:            {mae_linear:,.0f}")
print(f"tree MAE:              {mae_tree:,.0f}")
print("importances:", {name: round(float(v), 3) for name, v in zip(feat_names, importances)})
