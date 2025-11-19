import React from "react";
import { useLocation, Link } from "react-router-dom";
import Markdown from 'react-markdown'


export default function Result() {
  const location = useLocation();
  const result = location.state?.result;

  if (!result) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-300 via-sky-200 to-white px-6">
        <div className="bg-white p-10 rounded shadow">No analysis data. Please analyze a resume first!</div>
      </div>
    );
  }

  // Calculate percent score, default to 0 if undefined
  const percentScore = result.ats_score
    ? Math.round(result.ats_score * 100)
    : 0;

  return (
    <div className="min-h-screen -mt-4 flex justify-center items-center bg-gradient-to-br from-blue-300 via-sky-200 to-white animate-fadeIn px-6">
      <div className="w-full max-w-5xl bg-white/80 backdrop-blur-lg p-10 shadow-2xl rounded-2xl animate-slideUp border border-blue-300 flex flex-col md:flex-row gap-10 items-center md:items-start">
        {/* LEFT - Score Section */}
        <div className="flex flex-col items-center md:w-1/3">
          <h2 className="text-2xl font-bold text-blue-700 mb-4">Match Score</h2>
          <div className="w-48 h-48 rounded-full border-[12px] border-blue-400 flex items-center justify-center shadow-lg">
            <p className="text-5xl font-extrabold text-blue-700">{percentScore + "%"}</p>
          </div>
          <p className="mt-4 text-lg text-gray-700">Average AI Score: {result.average_score}/5</p>
        </div>

        {/* RIGHT - Details Section */}
        <div className="md:w-2/3 space-y-8">
          <div>
            <h3 className="text-xl font-bold text-gray-800">AI Analysis Report</h3>
            <pre className="bg-gray-100 p-4 text-sm whitespace-pre-wrap rounded"> <Markdown>{result.report}</Markdown> </pre>
          </div>

          <Link
            to="/"
            className="block w-full md:w-fit text-center px-8 py-3 bg-blue-600 text-white rounded-lg text-lg font-semibold shadow-md hover:scale-105 hover:bg-blue-700 transition-all duration-300"
          >
            Analyze Again
          </Link>
        </div>
      </div>
    </div>
  );
}
