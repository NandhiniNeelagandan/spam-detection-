from flask import Flask, request, jsonify
from flask_cors import CORS
import re
from urllib.parse import urlparse
import joblib
from langdetect import detect
from deep_translator import GoogleTranslator

app = Flask(__name__)
CORS(app)

# Load model
model = joblib.load("spam_model.pkl")
vectorizer = joblib.load("vectorizer.pkl")

URL_PATTERN = re.compile(r'https?://\S+')

SUSPICIOUS_DOMAINS = [
    "bit.ly",
    "tinyurl.com",
    "goo.gl",
    "t.co",
    "ow.ly"
]

PHISHING_KEYWORDS = [
    "verify your account",
    "urgent action required",
    "update your details",
    "login immediately",
    "suspend your account",
    "reset password",
    "unusual activity"
]

TRUSTED_DOMAINS = [
    "amazon.com",
    "google.com",
    "microsoft.com",
    "flipkart.com",
    "yourservice.com"
]

@app.route("/predict", methods=["POST"])
def predict():

    data = request.get_json()
    email_text = data.get("email", "").strip()

    if not email_text:
        return jsonify({"error": "Email is empty"}), 400

    # Detect language
    try:
        detected_lang = detect(email_text)
    except:
        detected_lang = "en"

    # Translate if not English
    if detected_lang != "en":
        try:
            translated_text = GoogleTranslator(
                source="auto",
                target="en"
            ).translate(email_text)
        except:
            translated_text = email_text
    else:
        translated_text = email_text

    email_lower = translated_text.lower()

    # ML Prediction
    transformed_text = vectorizer.transform([translated_text])
    spam_prob = model.predict_proba(transformed_text)[0][1]

    # URL check
    urls = URL_PATTERN.findall(email_lower)
    suspicious_urls = False
    trusted_found = False

    for url in urls:
        parsed = urlparse(url)
        domain = parsed.netloc

        if any(trusted in domain for trusted in TRUSTED_DOMAINS):
            trusted_found = True

        if any(short in domain for short in SUSPICIOUS_DOMAINS):
            suspicious_urls = True

    phishing_hit = any(keyword in email_lower for keyword in PHISHING_KEYWORDS)

    # FINAL DECISION
    if phishing_hit:
        prediction = "Spam"

    elif suspicious_urls:
        prediction = "Spam"

    elif trusted_found:
        if spam_prob >= 0.75:
            prediction = "Spam"
        else:
            prediction = "Not Spam"

    elif spam_prob >= 0.65:
        prediction = "Spam"

    else:
        prediction = "Not Spam"

    return jsonify({
        "prediction": prediction,
        "spam_probability": round(float(spam_prob), 2),
        "detected_language": detected_lang,
        "urls_found": urls
    })


if __name__ == "__main__":
    app.run(debug=True)
