import { Link } from "react-router-dom";
import { useEffect } from "react";
import AOS from "aos";
import "aos/dist/aos.css";

import resume_log from "../../public/resume_log.svg"

export default function Home() {
  useEffect(() => {
    AOS.init({ duration: 1000, once: true });
  }, []);

  return (
    <div className="space-y-24">
      {/* Hero Section */}
      <section className="min-h-[90vh] bg-gradient-to-br from-purple-600 to-blue-500 text-white grid md:grid-cols-2 items-center px-8 md:px-20 py-16 gap-10">
        {/* Text Content */}
        <div data-aos="fade-right">
          <h1 className="text-5xl md:text-6xl font-extrabold leading-tight mb-6">
            Boost Your Resume
            <br />
            <span className="text-yellow-300">to Match Any Job</span>
          </h1>
          <p className="text-lg md:text-xl max-w-xl mb-8">
            Upload your resume and job description and let AI help you get the
            match score, missing skills, and improvement points.
          </p>
          <Link
            to="/upload"
            className="bg-white text-purple-600 font-bold px-8 py-3 rounded-full shadow-lg hover:bg-gray-100 transition-all duration-300 transform hover:scale-105"
          >
            Get Started → It's Free
          </Link>
        </div>

        {/* 3D Mockup Laptop */}
        <div
          className="hidden md:flex justify-center"
          data-aos="zoom-in"
          data-aos-delay="300"
        >
          <img
            src={resume_log}
            alt="Resume Matcher UI Mockup"
            className="w-full max-w-lg rounded-xl shadow-2xl transform hover:scale-105 transition-all duration-300"
          />
        </div>
      </section>

      {/* How It Works */}
      <section className="px-8 md:px-20" data-aos="fade-up">
        <h2 className="text-3xl font-bold text-center mb-10">How It Works</h2>
        <div className="grid md:grid-cols-3 gap-8">
          {[
            { title: "Upload Resume", desc: "Upload your resume in PDF format" },
            {
              title: "Paste Job Description",
              desc: "Add job description you're applying for",
            },
            {
              title: "Get Match Score",
              desc: "AI gives match %, missing skills, suggestions",
            },
          ].map((item, index) => (
            <div
              key={index}
              className="bg-white shadow-lg border rounded-lg p-6 text-center hover:shadow-2xl transition-all"
              data-aos="fade-up"
              data-aos-delay={`${index * 200}`}
            >
              <h3 className="font-semibold text-xl mb-3 text-purple-600">
                {item.title}
              </h3>
              <p className="text-gray-600">{item.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Upload CTA */}
      <section className="flex justify-center" data-aos="fade-up">
        <div className="bg-white rounded-2xl shadow-xl border p-10 w-full max-w-md text-center backdrop-blur-lg">
          <h3 className="text-2xl font-bold text-gray-800 mb-6">
            Start Analyzing Now
          </h3>
          <Link
            to="/upload"
            className="bg-purple-600 text-white px-6 py-3 rounded-lg font-semibold shadow hover:scale-105 transform transition-all"
          >
            Upload Your Resume
          </Link>
        </div>
      </section>
    </div>
  );
}
