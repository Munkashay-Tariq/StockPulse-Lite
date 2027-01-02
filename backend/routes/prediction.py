from fastapi import APIRouter, HTTPException
import pandas as pd
import joblib
from pathlib import Path

router = APIRouter(prefix="/predictions", tags=["Predictions"])

# Project paths
ROOT_DIR = Path(__file__).resolve().parents[2]
MODEL_DIR = ROOT_DIR / "models"

# Load trained files once
model = joblib.load(MODEL_DIR / "linear_regression_model.joblib")
preprocessor = joblib.load(MODEL_DIR / "product_preprocessor.joblib")
baseline_data = joblib.load(MODEL_DIR / "naive_baseline_data.joblib")


@router.get("/product/{stock_code}")
def predict_product(stock_code: str, months_ahead: int = 1):

    if months_ahead < 1 or months_ahead > 12:
        raise HTTPException(
            status_code=400,
            detail="months_ahead must be between 1 and 12"
        )

    product_data = baseline_data[
        baseline_data["StockCode"].astype(str) == stock_code
    ]

    if product_data.empty:
        raise HTTPException(
            status_code=404,
            detail="Product not found"
        )

    latest_row = product_data.sort_values("YearMonth").iloc[-1]

    last_date = pd.to_datetime(latest_row["YearMonth"])
    prediction_date = last_date + pd.DateOffset(months=months_ahead)

    time_index = (
        (prediction_date.year - 2009) * 12
        + prediction_date.month
    )

    input_data = pd.DataFrame({
        "StockCode": [stock_code],
        "Time_Index": [time_index]
    })

    transformed_data = preprocessor.transform(input_data)
    predicted_revenue = float(model.predict(transformed_data)[0])

    return {
        "stock_code": stock_code,
        "last_actual_month": last_date.strftime("%Y-%m"),
        "prediction_month": prediction_date.strftime("%Y-%m"),
        "last_actual_revenue": round(float(latest_row["Revenue"]), 2),
        "predicted_revenue": round(max(0, predicted_revenue), 2),
        "months_ahead": months_ahead
    }