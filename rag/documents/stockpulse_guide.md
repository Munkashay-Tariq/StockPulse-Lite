# StockPulse Lite – Project Knowledge Base

## 1. Project Overview

StockPulse Lite is a retail sales analytics and revenue prediction application.

It provides business insights from historical retail sales data and uses machine learning to predict future product revenue.

## 2. Dataset Information

The project uses historical retail transaction data.

Processed dataset files:

- cleaned_sales_data.csv.gz
- country_summary.csv
- monthly_analysis.csv
- product_summary.csv

Important dataset columns:

- Invoice
- StockCode
- Description
- Quantity
- InvoiceDate
- Price
- Customer ID
- Country
- Revenue
- Year
- Month
- YearMonth

## 3. Analytics Features

The dashboard provides:

- Total revenue
- Total orders
- Total units sold
- Active customers
- Monthly sales analysis
- Top 10 products
- Country-wise sales

## 4. Machine Learning

The project uses a trained Linear Regression model for product revenue prediction.

Model files:

- linear_regression_model.joblib
- product_preprocessor.joblib
- naive_baseline_data.joblib

The prediction API accepts a product StockCode and a forecast horizon in months.

## 5. Backend API

The backend is developed using FastAPI.

Available endpoints:

- GET /health
- GET /analytics/overview
- GET /analytics/monthly
- GET /analytics/countries
- GET /analytics/products
- GET /predictions/product/{stock_code}

## 6. Frontend

The frontend is developed using React and Vite.

It displays analytics information and product revenue predictions.

## 7. Technology Stack

- Python
- FastAPI
- Pandas
- NumPy
- Scikit-learn
- Joblib
- React
- JavaScript
- CSS
- Git and GitHub