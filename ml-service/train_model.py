from sklearn.feature_extraction.text import TfidfVectorizer
from sklearn.linear_model import LogisticRegression

import joblib

# Sample training data
data = [
    ("python machine learning ai deep learning", "AI Engineer"),

    ("react nextjs ui frontend javascript", "Frontend Engineer"),

    ("nodejs backend api database express", "Backend Engineer"),

    ("python pandas data analytics statistics", "Data Scientist"),

    ("cloud devops docker kubernetes aws", "DevOps Engineer"),
]

texts = [x[0] for x in data]

labels = [x[1] for x in data]

# Convert text to vectors
vectorizer = TfidfVectorizer()

X = vectorizer.fit_transform(texts)

# Train model
model = LogisticRegression()

model.fit(X, labels)

# Save model + vectorizer
joblib.dump(
    model,
    "career_model.pkl"
)

joblib.dump(
    vectorizer,
    "vectorizer.pkl"
)

print(
    "Model trained successfully!"
)