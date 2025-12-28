from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
import numpy as np
from model import EVModel

app = FastAPI(title="EV Range Calculator API")

# CORS setup
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],  # Allow all origins for dev
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Initialize model
ev_model = EVModel()

class PredictionRequest(BaseModel):
    battery_percentage: float
    displayed_range: float
    date_timestamp: float # Optional: for seasonality if needed

class PredictionResponse(BaseModel):
    predicted_mileage: float
    confidence_lower: float
    confidence_upper: float
    accuracy_score: float

@app.get("/")
def read_root():
    return {"message": "EV Range Calculator API is running"}

@app.post("/predict", response_model=PredictionResponse)
def predict_range(request: PredictionRequest):
    try:
        result = ev_model.predict(
            request.battery_percentage, 
            request.displayed_range
        )
        return result
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

@app.post("/train")
def train_model(data: list[dict]):
    """Endpoint to update model with new user data"""
    try:
        ev_model.train(data)
        return {"message": "Model updated successfully"}
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))
