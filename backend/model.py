import numpy as np
from sklearn.linear_model import LinearRegression
import joblib
import os

class EVModel:
    def __init__(self):
        self.model_path = "ev_model.pkl"
        self.model = None
        self.accuracy = 0.92  # Mock initial accuracy
        self._load_or_create_model()

    def _load_or_create_model(self):
        if os.path.exists(self.model_path):
            try:
                self.model = joblib.load(self.model_path)
            except:
                self._create_dummy_model()
        else:
            self._create_dummy_model()

    def _create_dummy_model(self):
        # Create a simple linear regression model for demo
        # X = [battery_percentage, displayed_range]
        # Y = actual_mileage
        
        # Synthetic training data
        X = np.array([
            [100, 500], [90, 450], [80, 400], [50, 250], [20, 100], 
            [10, 50], [0, 0], [95, 480], [85, 420], [75, 380]
        ])
        # Assume actual is roughly 90% of displayed on average for this mock
        y = np.array([
            450, 410, 360, 220, 90, 
            45, 0, 435, 380, 345
        ])
        
        self.model = LinearRegression()
        self.model.fit(X, y)
        joblib.dump(self.model, self.model_path)

    def predict(self, battery_pct, displayed_range):
        if self.model is None:
            self._load_or_create_model()
            
        features = np.array([[battery_pct, displayed_range]])
        prediction = self.model.predict(features)[0]
        
        # Simple confidence interval logic (mock)
        # Assuming standard deviation increases with range
        std_dev = prediction * 0.05
        
        return {
            "predicted_mileage": round(max(0, prediction), 2),
            "confidence_lower": round(max(0, prediction - 1.96 * std_dev), 2),
            "confidence_upper": round(prediction + 1.96 * std_dev, 2),
            "accuracy_score": self.accuracy
        }

    def train(self, data):
        # In a real app, this would retrain the model with new data
        # data is a list of dicts: {battery, displayed, actual}
        if not data:
            return
            
        X_new = []
        y_new = []
        
        for item in data:
            X_new.append([item['battery'], item['displayed']])
            y_new.append(item['actual'])
            
        if len(X_new) > 0:
            # For simplicity, we just partial_fit or re-fit a new model mixed with old data
            # Here we just re-fit strictly on new data for the demo or update the mock file
            # In production, you'd merge datasets.
            self.model.fit(np.array(X_new), np.array(y_new))
            joblib.dump(self.model, self.model_path)
