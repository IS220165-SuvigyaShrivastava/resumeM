from flask import Flask, request, jsonify
from flask_cors import CORS
from resumeanalyzer import analyze_resume
import os

app = Flask(__name__)
CORS(app)

# In-memory user store (for demo/testing only; use DB for production)
users = {}  # {email: {"name": name, "password": password}}

@app.route('/api/signup', methods=['POST'])
def signup():
    data = request.get_json()
    email = data.get("email")
    name = data.get("name")
    password = data.get("password")
    if not email or not name or not password:
        return jsonify({"error": "Missing fields"}), 400
    if email in users:
        return jsonify({"error": "Email already registered"}), 409
    users[email] = {"name": name, "password": password}

    return jsonify({"message": "Signup successful!"}), 200

@app.route('/api/login', methods=['POST'])
def login():
    data = request.get_json()
    email = data.get("email")
    password = data.get("password")
    user = users.get(email)
    if not user or user["password"] != password:
        return jsonify({"error": "Invalid credentials"}), 401
    return jsonify({"message": "Login successful!", "name": user["name"]}), 200

@app.route('/api/analyze', methods=['POST'])
def analyze():
    pdf_file = request.files.get('resume')
    print("pdf_file ::::::::::",pdf_file)
    job_desc = request.form.get('job_description', '')
    if not pdf_file or not job_desc:
        return jsonify({"error": "Missing resume or job description."}), 400
    os.makedirs('uploads', exist_ok=True)
    pdf_path = os.path.join('uploads', pdf_file.filename)
    pdf_file.save(pdf_path)
    results = analyze_resume(pdf_path, job_desc)
    os.remove(pdf_path)  # Clean up uploaded file
    return jsonify(results)

if __name__ == "__main__":
    app.run(debug=True)
