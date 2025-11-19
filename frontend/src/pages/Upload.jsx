import React, { useRef, useState } from "react";
import { useNavigate } from "react-router-dom";

export default function Upload() {
  const resumeRef = useRef();
  const jdRef = useRef();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    
    const formData = new FormData();
    formData.append("resume", resumeRef.current.files[0]);
    formData.append("job_description", jdRef.current.value);

    try {
      const response = await fetch("http://127.0.0.1:5000/api/analyze", {
        method: "POST",
        body: formData,
      });

      console.log(response);
      if (!response.ok) {
        throw new Error(await response.text());
      }
      const result = await response.json();
      navigate("/result", { state: { result } });
    } catch (error) {
      alert("Analysis failed: " + error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center px-6 py-20">
      <div className="bg-white shadow-xl rounded-xl p-8 w-full max-w-lg" data-aos="zoom-in">
        <h2 className="text-2xl font-bold text-center text-gray-800 mb-6">
          Upload Resume & Job Description
        </h2>
        <form className="space-y-6" onSubmit={handleSubmit}>
          <div>
            <label className="block font-medium text-gray-700 mb-1">Upload Resume (PDF):</label>
            <input
              ref={resumeRef}
              type="file"
              className="w-full border rounded px-4 py-2"
              name="resume"
              accept=".pdf"
              required
              disabled={loading}
            />
          </div>
          <div>
            <label className="block font-medium text-gray-700 mb-1">Job Description:</label>
            <textarea
              ref={jdRef}
              name="job_description"
              rows="4"
              className="w-full border rounded px-4 py-2"
              required
              disabled={loading}
            ></textarea>
          </div>
          <button
            type="submit"
            disabled={loading}
            className="w-full bg-purple-600 text-white py-2 rounded font-semibold hover:bg-purple-700 transition-all disabled:bg-purple-400 disabled:cursor-not-allowed flex items-center justify-center gap-2"
          >
            {loading ? (
              <>
                <svg className="animate-spin h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                </svg>
                Analyzing...
              </>
            ) : (
              "Analyze Resume"
            )}
          </button>
        </form>
      </div>
    </div>
  );
}