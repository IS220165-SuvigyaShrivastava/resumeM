# resume_analyzer.py
import os
from pdfminer.high_level import extract_text
from sentence_transformers import SentenceTransformer
from sklearn.metrics.pairwise import cosine_similarity
from groq import Groq
import re
from dotenv import load_dotenv

# Load environment variables from .env
load_dotenv()
api_key = os.getenv("GROQ_API_KEY")

def extract_pdf_text(pdf_file_path):
    try:
        with open(pdf_file_path, 'rb') as file:
            extracted_text = extract_text(file)
        return extracted_text
    except Exception as e:
        print(f"Error extracting text from PDF: {str(e)}")
        return "Could not extract text from the PDF file."

def calculate_similarity_bert(text1, text2):
    ats_model = SentenceTransformer('sentence-transformers/all-mpnet-base-v2')
    embeddings1 = ats_model.encode([text1])
    embeddings2 = ats_model.encode([text2])
    similarity = cosine_similarity(embeddings1, embeddings2)[0][0]
    return float(similarity)

def get_report(resume, job_desc):
    client = Groq(api_key=api_key)
    prompt = (
    f"Analyze the following resume for its suitability for the given job description.\n"
    f"Resume:\n{resume}\n\n"
    f"Job Description:\n{job_desc}\n"
    "Give a detailed analysis, a match score from 1 to 5, and suggestions for improvement."
)
    chat_completion = client.chat.completions.create(
        messages=[{"role": "user", "content": prompt}],
        model="llama-3.3-70b-versatile",
    )
    return chat_completion.choices[0].message.content

def extract_scores(text):
    pattern = r'(\d+(?:\.\d+)?)/5'
    matches = re.findall(pattern, text)
    scores = [float(match) for match in matches]
    return scores

def analyze_resume(pdf_file_path, job_description):
    print("Extracting information from resume...")
    resume_text = extract_pdf_text(pdf_file_path)
    if resume_text == "Could not extract text from the PDF file.":
        return {"error": "Failed to extract text from PDF"}
    print("Generating scores...")
    ats_score = calculate_similarity_bert(resume_text, job_description)
    print("Generating AI report...")
    report = get_report(resume_text, job_description)
    report_scores = extract_scores(report)
    avg_score = sum(report_scores) / len(report_scores) if report_scores else 0
    return {
        "ats_score": ats_score,
        "average_score": avg_score,
        "report": report,
        "resume_text": resume_text
    }
