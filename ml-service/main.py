from fastapi import FastAPI
from pydantic import BaseModel

import joblib

# pyrefly: ignore [missing-import]
from sentence_transformers import SentenceTransformer

app = FastAPI()

# =========================
# LOAD ML MODEL
# =========================

model = joblib.load(
    "career_model.pkl"
)

vectorizer = joblib.load(
    "vectorizer.pkl"
)

# =========================
# LOAD EMBEDDING MODEL
# =========================

embedding_model = SentenceTransformer(
    "all-MiniLM-L6-v2"
)

# =========================
# INPUT MODELS
# =========================

class CareerInput(BaseModel):
    skills: str
    interests: str


class EmbeddingInput(BaseModel):
    text: str


# =========================
# HELPER FUNCTION
# =========================

def generate_embedding(text: str):

    embedding = embedding_model.encode(
        text
    )

    return embedding.tolist()


# =========================
# ROUTES
# =========================

@app.get("/")
def home():
    return {
        "message": "ML Service Running"
    }


# =========================
# CAREER PREDICTION API
# =========================

@app.post("/predict-career")
def predict_career(
    data: CareerInput
):

    text = (
        data.skills + " " +
        data.interests
    )

    # Convert text to vector
    vector = vectorizer.transform(
        [text]
    )

    # Predict role
    prediction = model.predict(
        vector
    )[0]

    # Prediction probabilities
    probabilities = model.predict_proba(
        vector
    )[0]

    labels = model.classes_

    scores = {}

    for label, prob in zip(
        labels,
        probabilities
    ):
        scores[label] = round(
            float(prob * 100),
            2
        )

    return {
        "prediction": prediction,
        "scores": scores,
    }


# =========================
# EMBEDDING API
# =========================

@app.post("/generate-embedding")
def embedding_api(
    data: EmbeddingInput
):

    embedding = generate_embedding(
        data.text
    )

    return {
        "embedding": embedding
    }