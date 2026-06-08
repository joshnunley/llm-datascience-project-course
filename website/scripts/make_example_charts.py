"""
Generate the worked-example figures for the AI-Assisted Data Science Project
Studio demo site (the synthetic "bike-share" project).

Run from the website/ folder:
    python3 scripts/make_example_charts.py

Outputs SVGs to src/assets/charts/.

The data here is SYNTHETIC and generated deterministically (fixed seed) — it
stands in for a real public bike-share dataset so the example explainer and
journal have honest-looking figures. The relationships are built so that
temperature and working-day status carry most of the signal, which matches the
worked-example narrative in the content files.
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
weekday = np.array([d.weekday() for d in days])      # 0=Mon .. 6=Sun
working = (weekday < 5).astype(float)                 # weekdays are working days

holiday = np.zeros(n)
holiday[rng.choice(n, size=10, replace=False)] = 1.0

temp = 15 + 12 * np.sin(2 * np.pi * (doy - 110) / 365) + rng.normal(0, 2.5, n)
humidity = 60 + 15 * np.sin(2 * np.pi * (doy - 30) / 365) + rng.normal(0, 8, n)
windspeed = np.clip(12 + rng.normal(0, 4, n), 0, None)

rides = (
    1500
    + 70 * temp           # temperature: dominant driver
    + 600 * working       # working day: strong driver
    - 6 * humidity        # humidity: small negative
    - 15 * windspeed      # wind: small negative
    - 200 * holiday       # holidays: a little quieter
    + 250 * np.sin(2 * np.pi * (doy - 110) / 365)
    + rng.normal(0, 250, n)
)
rides = np.clip(rides, 100, None).round().astype(int)

# ---- time-based split: ~18 months train, ~6 months test ----
split = int(n * 0.75)
features = np.column_stack([temp, humidity, windspeed, working, holiday])
feat_names = ["Temperature", "Humidity", "Windspeed", "Working day", "Holiday"]
Xtr, Xte, ytr, yte = features[:split], features[split:], rides[:split], rides[split:]

try:
    from sklearn.ensemble import GradientBoostingRegressor
    model = GradientBoostingRegressor(random_state=7)
    model.fit(Xtr, ytr)
    pred = model.predict(Xte)
    importances = np.asarray(model.feature_importances_, dtype=float)
except Exception:  # no sklearn: standardized linear regression, |coef| as importance
    mu, sd = Xtr.mean(0), Xtr.std(0)
    sd[sd == 0] = 1.0
    A = np.column_stack([np.ones(len(Xtr)), (Xtr - mu) / sd])
    coef, *_ = np.linalg.lstsq(A, ytr, rcond=None)
    pred = np.column_stack([np.ones(len(Xte)), (Xte - mu) / sd]) @ coef
    importances = np.abs(coef[1:])
importances = importances / importances.sum()


def save(fig, name):
    fig.savefig(os.path.join(OUT, name), format="svg", transparent=True, bbox_inches="tight")
    plt.close(fig)


# 1) seasonal rides over two years (journal wk2 + explainer hero)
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

# 3) predicted vs actual on the held-out period (journal wk4 + explainer validation)
test_days = days[split:]
mae = float(np.mean(np.abs(pred - yte)))
fig, ax = plt.subplots(figsize=(7.2, 3.4))
ax.plot(test_days, yte, color=INK, lw=1.8, label="Actual")
ax.plot(test_days, pred, color=ACCENT2, lw=1.8, ls="--", label="Predicted")
ax.set_title(f"Predicted vs. actual on the held-out period (MAE ≈ {mae:,.0f} rides)")
ax.set_ylabel("Rides per day")
ax.xaxis.set_major_formatter(mdates.DateFormatter("%b %Y"))
ax.grid(True, color=GRID, lw=0.6)
ax.legend(frameon=False, loc="upper left")
save(fig, "predicted-vs-actual.svg")

# 4) feature importance (explainer findings)
order = np.argsort(importances)
fig, ax = plt.subplots(figsize=(5.6, 3.4))
ax.barh(np.array(feat_names)[order], importances[order], color=ACCENT)
ax.set_title("What drives the prediction")
ax.set_xlabel("Relative importance")
ax.grid(True, axis="x", color=GRID, lw=0.6)
save(fig, "feature-importance.svg")

print("wrote:", sorted(os.listdir(OUT)))
