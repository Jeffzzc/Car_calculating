import pytest
import numpy as np
from model import EVModel
import os

def test_model_initialization():
    model = EVModel()
    assert model.model is not None
    assert os.path.exists(model.model_path)

def test_prediction_structure():
    model = EVModel()
    result = model.predict(50, 250)
    
    assert "predicted_mileage" in result
    assert "confidence_lower" in result
    assert "confidence_upper" in result
    assert "accuracy_score" in result
    
    # Logic check: prediction should be reasonable (e.g. < displayed)
    # Based on our dummy model (y ~ 0.9 * displayed), 50% battery isn't used directly but displayed is
    # If displayed is 250, predicted should be around 225
    assert result['predicted_mileage'] > 0
    assert result['confidence_lower'] < result['predicted_mileage'] < result['confidence_upper']

def test_training_update():
    model = EVModel()
    
    # Capture initial state (e.g., by predicting on a fixed input)
    initial_pred = model.predict(50, 250)['predicted_mileage']
    
    # Train with some new data that might shift the model slightly
    # E.g., driving very efficiently: 100% battery, 500km range -> 500km actual (1:1 ratio)
    new_data = [
        {'battery': 100, 'displayed': 500, 'actual': 500},
        {'battery': 50, 'displayed': 250, 'actual': 250}
    ]
    
    model.train(new_data)
    
    # Predict again
    new_pred = model.predict(50, 250)['predicted_mileage']
    
    # The model should have shifted towards higher efficiency (closer to 250)
    # Previous dummy model was ~0.9 efficiency (225)
    # New data is 1.0 efficiency
    assert new_pred >= initial_pred
