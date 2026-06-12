"""
NexCareX — Synthetic Training Data Generator
Generates realistic elderly care behavioral data for training all ML models.
"""

import numpy as np
import pandas as pd
from datetime import datetime, timedelta
import random


def set_seed(seed: int = 42):
    np.random.seed(seed)
    random.seed(seed)


# ---------------------------------------------------------------------------
# Routine / Activity Data  (used by LSTM + Isolation Forest)
# ---------------------------------------------------------------------------

def generate_routine_data(n_users: int = 50, days: int = 90) -> pd.DataFrame:
    """
    Generates daily routine log: wake time, breakfast, medicine, exercise,
    lunch, dinner, sleep time — plus a label for anomalous days.
    """
    set_seed(42)
    records = []

    for user_id in range(n_users):
        # Each user has their own baseline routine with slight variance
        base_wake   = 6.0 + np.random.uniform(0, 2.5)    # 6:00 – 8:30 AM
        base_sleep  = 21.0 + np.random.uniform(0, 2.0)   # 9:00 – 11:00 PM
        base_bp     = 120 + np.random.uniform(-15, 25)    # systolic baseline

        for day in range(days):
            date = datetime(2025, 1, 1) + timedelta(days=day)
            weekday = date.weekday()

            # ~10% chance of an anomalous day (illness, hospital, disruption)
            is_anomaly = np.random.random() < 0.10

            if is_anomaly:
                wake_hr   = base_wake + np.random.uniform(1.5, 4.0)  # very late
                sleep_hr  = base_sleep + np.random.uniform(-3, 3)
                med_taken = int(np.random.random() < 0.30)            # likely skipped
                meals     = np.random.randint(0, 2)                   # few meals
                exercise  = 0
                bp_sys    = base_bp + np.random.uniform(15, 40)       # elevated
            else:
                wake_hr   = base_wake + np.random.normal(0, 0.5)
                sleep_hr  = base_sleep + np.random.normal(0, 0.5)
                med_taken = int(np.random.random() < 0.88)
                meals     = np.random.choice([2, 3], p=[0.15, 0.85])
                exercise  = int(np.random.random() < (0.5 if weekday >= 5 else 0.7))
                bp_sys    = base_bp + np.random.normal(0, 8)

            records.append({
                "user_id":          user_id,
                "date":             date.strftime("%Y-%m-%d"),
                "day_of_week":      weekday,                     # 0=Mon…6=Sun
                "wake_hour":        round(np.clip(wake_hr, 4, 12), 2),
                "sleep_hour":       round(np.clip(sleep_hr, 18, 25), 2),
                "medicine_taken":   med_taken,
                "meals_count":      meals,
                "exercise_done":    exercise,
                "bp_systolic":      round(np.clip(bp_sys, 90, 200), 1),
                "is_anomaly":       int(is_anomaly),
            })

    df = pd.DataFrame(records)
    return df


# ---------------------------------------------------------------------------
# Medicine Adherence Data  (used by XGBoost classifier)
# ---------------------------------------------------------------------------

def generate_medicine_data(n_samples: int = 5000) -> pd.DataFrame:
    """
    Per-dose records: features → whether the dose was skipped (binary label).
    """
    set_seed(42)
    records = []

    for _ in range(n_samples):
        hour_of_day    = np.random.choice([8, 12, 18, 22])
        day_of_week    = np.random.randint(0, 7)
        doses_missed_7d = np.random.randint(0, 6)  # past-week misses
        mood_score     = np.random.uniform(1, 5)
        sleep_hours    = np.random.uniform(4, 9)
        reminder_sent  = int(np.random.random() < 0.7)
        caregiver_home = int(np.random.random() < 0.4)
        days_on_med    = np.random.randint(1, 365)  # habit strength

        # Logistic rule to decide skip probability
        skip_logit = (
            -2.0
            + 0.05 * hour_of_day
            + 0.4  * doses_missed_7d
            - 0.3  * mood_score
            - 0.2  * sleep_hours
            - 0.8  * reminder_sent
            - 0.5  * caregiver_home
            - 0.003 * days_on_med
            + 0.1  * (1 if day_of_week >= 5 else 0)   # weekends slightly worse
        )
        skip_prob = 1 / (1 + np.exp(-skip_logit))
        dose_skipped = int(np.random.random() < skip_prob)

        records.append({
            "hour_of_day":      hour_of_day,
            "day_of_week":      day_of_week,
            "doses_missed_7d":  doses_missed_7d,
            "mood_score":       round(mood_score, 2),
            "sleep_hours":      round(sleep_hours, 2),
            "reminder_sent":    reminder_sent,
            "caregiver_home":   caregiver_home,
            "days_on_medication": days_on_med,
            "dose_skipped":     dose_skipped,   # ← target
        })

    return pd.DataFrame(records)


# ---------------------------------------------------------------------------
# Health Score Data  (used by Random Forest regressor)
# ---------------------------------------------------------------------------

def generate_health_score_data(n_samples: int = 4000) -> pd.DataFrame:
    """
    Daily health metrics → overall health score 0-100.
    """
    set_seed(42)
    records = []

    for _ in range(n_samples):
        med_adherence   = np.random.uniform(0, 100)   # % this week
        meal_compliance = np.random.uniform(0, 100)
        exercise_days   = np.random.randint(0, 8)     # 0-7 per week
        sleep_quality   = np.random.uniform(0, 100)   # 0-100 score
        appt_compliance = np.random.uniform(0, 100)
        mood_avg        = np.random.uniform(1, 5)     # 1-5 scale
        anomaly_days    = np.random.randint(0, 5)

        # Weighted composite — ground truth for the regressor
        raw_score = (
            0.25 * med_adherence
            + 0.20 * meal_compliance
            + 0.20 * (exercise_days / 7 * 100)
            + 0.15 * sleep_quality
            + 0.10 * appt_compliance
            + 0.10 * ((mood_avg - 1) / 4 * 100)
            - 3.0  * anomaly_days
            + np.random.normal(0, 3)   # noise
        )
        health_score = float(np.clip(raw_score, 0, 100))

        records.append({
            "medicine_adherence_pct": round(med_adherence, 1),
            "meal_compliance_pct":    round(meal_compliance, 1),
            "exercise_days_week":     exercise_days,
            "sleep_quality_score":    round(sleep_quality, 1),
            "appointment_compliance": round(appt_compliance, 1),
            "mood_avg":               round(mood_avg, 2),
            "anomaly_days_week":      anomaly_days,
            "health_score":           round(health_score, 1),  # ← target
        })

    return pd.DataFrame(records)


# ---------------------------------------------------------------------------
# Mood Data  (used by Sentiment / mood classifier)
# ---------------------------------------------------------------------------

def generate_mood_data(n_samples: int = 3000) -> pd.DataFrame:
    """
    Daily lifestyle signals → predicted mood category.
    Mood labels: 0=angry, 1=sad, 2=normal, 3=happy
    """
    set_seed(42)
    records = []

    for _ in range(n_samples):
        sleep_hours    = np.random.uniform(3, 10)
        exercise_done  = int(np.random.random() < 0.5)
        medicine_taken = int(np.random.random() < 0.8)
        social_contact = np.random.randint(0, 5)        # interactions today
        meal_quality   = np.random.uniform(0, 10)
        pain_level     = np.random.uniform(0, 10)       # self-reported pain
        outdoor_time   = np.random.uniform(0, 6)        # hours outside

        # Rule-based mood assignment with noise
        mood_score = (
            sleep_hours * 0.5
            + exercise_done * 2.0
            + medicine_taken * 1.5
            + social_contact * 0.8
            + meal_quality * 0.3
            - pain_level * 0.7
            + outdoor_time * 0.4
            + np.random.normal(0, 1.5)
        )

        if mood_score < 3:
            mood = 0   # angry
        elif mood_score < 5:
            mood = 1   # sad
        elif mood_score < 8:
            mood = 2   # normal
        else:
            mood = 3   # happy

        records.append({
            "sleep_hours":    round(sleep_hours, 1),
            "exercise_done":  exercise_done,
            "medicine_taken": medicine_taken,
            "social_contacts": social_contact,
            "meal_quality":   round(meal_quality, 1),
            "pain_level":     round(pain_level, 1),
            "outdoor_time":   round(outdoor_time, 1),
            "mood":           mood,   # ← target
        })

    return pd.DataFrame(records)


# ---------------------------------------------------------------------------
# Sleep Analysis Data  (used by GRU / regression)
# ---------------------------------------------------------------------------

def generate_sleep_data(n_users: int = 30, days: int = 60) -> pd.DataFrame:
    """
    Rolling sleep time-series per user for GRU sequence model.
    """
    set_seed(42)
    records = []

    for user_id in range(n_users):
        base_sleep_hrs = 7.0 + np.random.uniform(-1.5, 1.5)
        trend = np.random.choice([-0.02, 0, 0.01])  # gradual drift

        for day in range(days):
            sleep_hrs = base_sleep_hrs + trend * day + np.random.normal(0, 0.7)
            sleep_hrs = float(np.clip(sleep_hrs, 2, 12))
            quality   = float(np.clip(sleep_hrs / 9 * 100 + np.random.normal(0, 8), 0, 100))

            records.append({
                "user_id":      user_id,
                "day":          day,
                "sleep_hours":  round(sleep_hrs, 2),
                "sleep_quality": round(quality, 1),
            })

    return pd.DataFrame(records)


# ---------------------------------------------------------------------------
# Convenience: save all datasets to disk
# ---------------------------------------------------------------------------

def save_all_datasets(output_dir: str = "data"):
    import os
    os.makedirs(output_dir, exist_ok=True)

    print("Generating datasets...")
    datasets = {
        "routine_data.csv":      generate_routine_data(),
        "medicine_data.csv":     generate_medicine_data(),
        "health_score_data.csv": generate_health_score_data(),
        "mood_data.csv":         generate_mood_data(),
        "sleep_data.csv":        generate_sleep_data(),
    }
    for fname, df in datasets.items():
        path = os.path.join(output_dir, fname)
        df.to_csv(path, index=False)
        print(f"  Saved {path}  ({len(df)} rows, {df.shape[1]} cols)")

    print("All datasets saved.")
    return datasets


if __name__ == "__main__":
    save_all_datasets()
