
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from routes.analytics import router as analytics_router
from routes.prediction import router as prediction_router
from routes.chat import router as chat_router
app = FastAPI(
    title="StockPulse Lite API",
    description="Retail Sales Analytics and Prediction API",
    version="1.0.0"
)
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)
app.include_router(analytics_router)
app.include_router(prediction_router)
app.include_router(chat_router)
@app.get("/")
def home():
    return {
        "message": "Welcome to StockPulse Lite API",
        "status": "running"
    }

@app.get("/health")
def health_check():
    return {
        "status": "healthy"
    }
