
from fastapi import APIRouter
import pandas as pd
from pathlib import Path

router = APIRouter(prefix="/analytics", tags=["Analytics"])

DATA_DIR = Path(__file__).resolve().parents[2] / "data" / "processed"


def load_csv(filename):
    return pd.read_csv(DATA_DIR / filename)


@router.get("/overview")
def get_overview():
    df = load_csv("monthly_analysis.csv")

    return {
        "total_revenue": round(float(df["Revenue"].sum()), 2),
        "total_orders": int(df["Total_Orders"].sum()),
        "total_units_sold": int(df["Total_Units_Sold"].sum()),
        "active_customers": int(df["Active_Customers"].max()),
        "average_order_value": round(float(df["AOV"].mean()), 2)
    }


@router.get("/monthly")
def get_monthly():
    df = load_csv("monthly_analysis.csv")
    return df.to_dict(orient="records")


@router.get("/countries")
def get_countries():
    df = load_csv("country_summary.csv")
    return df.to_dict(orient="records")


@router.get("/products")
def get_products(limit: int = 10):
    df = load_csv("product_summary.csv")
    df = df.sort_values("Total_Revenue", ascending=False)
    return df.head(limit).to_dict(orient="records")
