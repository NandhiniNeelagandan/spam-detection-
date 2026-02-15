import pandas as pd
import joblib
from sklearn.feature_extraction.text import TfidfVectorizer
from sklearn.naive_bayes import MultinomialNB

# Load dataset
data = pd.read_csv("email_dataset.csv")
data = data[["raw_text", "label"]]
data.dropna(inplace=True)
data["label"] = data["label"].astype(int)

X = data["raw_text"]
y = data["label"]

vectorizer = TfidfVectorizer(
    stop_words="english",
    max_features=7000,
    ngram_range=(1, 2)
)

X_vec = vectorizer.fit_transform(X)

model = MultinomialNB(alpha=1.0)
model.fit(X_vec, y)

joblib.dump(model, "spam_model.pkl")
joblib.dump(vectorizer, "vectorizer.pkl")

print("✅ Model trained & saved")
