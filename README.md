# StockPulse Lite

Retail Sales Analysis and Revenue Prediction using Data Science, Machine Learning, FastAPI, React, and RAG-based AI Chatbot.

## Project Overview

StockPulse Lite is a retail sales analytics and prediction application. It provides business insights from historical retail sales data and uses machine learning to predict future product revenue.

## Features

- Sales overview dashboard
- Total revenue, orders, units sold, and active customers
- Monthly sales analysis with interactive line chart
- Top 10 products analysis
- Product search by name or product code
- Country-wise sales analysis with country filter
- Product revenue prediction using Linear Regression
- AI chatbot powered by Ollama and RAG

## Technology Stack

### Frontend
- React
- JavaScript
- CSS
- Vite
- Recharts

### Backend
- Python
- FastAPI
- Pandas
- NumPy
- Scikit-learn
- Joblib

### AI and RAG
- Ollama
- Llama 3.2 (3B)
- TF-IDF Vectorizer
- Cosine Similarity

### Tools
- Git
- GitHub
- VS Code

## Project Structure

```text
StockPulse-Lite/
├── backend/
│   ├── main.py
│   ├── rag_service.py
│   └── routes/
│       ├── analytics.py
│       ├── prediction.py
│       └── chat.py
├── data/
│   └── processed/
├── frontend/
│   └── src/
│       ├── App.jsx
│       ├── App.css
│       └── Chatbot.jsx
├── models/
├── rag/
│   └── documents/
│       └── stockpulse_guide.md
├── notebooks/
├── README.md
└── .gitignore
```

## Backend API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| GET | `/health` | Backend health check |
| GET | `/analytics/overview` | Sales overview |
| GET | `/analytics/monthly` | Monthly sales data |
| GET | `/analytics/countries` | Country-wise sales |
| GET | `/analytics/products` | Top products |
| GET | `/predictions/product/{stock_code}` | Product revenue prediction |
| POST | `/chat/` | AI chatbot |

## Installation and Setup

### 1. Clone the repository

```bash
git clone https://github.com/Munkashay-Tariq/StockPulse-Lite.git
cd StockPulse-Lite
```

### 2. Backend setup

```bash
python -m venv .venv
```

Activate virtual environment on Windows:

```powershell
.venv\Scripts\activate
```

Install dependencies:

```bash
pip install -r backend/requirements.txt
```

Run backend:

```bash
uvicorn main:app --reload --app-dir backend
```

Backend URL: `http://127.0.0.1:8000`

API documentation: `http://127.0.0.1:8000/docs`

### 3. Frontend setup

```bash
cd frontend
npm install
npm run dev
```

Frontend URL: `http://localhost:5173`

### 4. AI Chatbot setup

Install Ollama and download the model:

```bash
ollama pull llama3.2:3b
```

The chatbot uses Ollama locally with the StockPulse project knowledge base.

## Machine Learning

The application uses a trained Linear Regression model to predict product revenue based on product information and time index.

The prediction API accepts a product StockCode and forecast horizon in months.

## AI Chatbot

The RAG chatbot retrieves relevant information from the StockPulse project knowledge base using TF-IDF and cosine similarity. Retrieved context is passed to the Llama 3.2 model through Ollama to generate answers.

## Project Goal

To develop an integrated retail analytics application that combines historical sales analysis, machine learning-based revenue prediction, and AI-powered project assistance.