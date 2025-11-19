export default function About() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-white to-blue-50 pt-12 md:pt-16">
      {/* Hero */}
      <section className="max-w-7xl mx-auto px-6 md:px-10 animate-fadeIn">
        <div className="text-center">
          <h1 className="text-4xl md:text-5xl font-extrabold text-gray-900">
            About <span className="text-blue-600">Resume Matcher</span>
          </h1>
          <p className="mt-5 text-lg md:text-xl text-gray-600 max-w-3xl mx-auto">
            Resume Matcher helps you tailor your resume to specific job descriptions, 
            improve ATS compatibility, and highlight the skills that matter—so you get more interviews.
          </p>
          <div className="mt-8">
            <a
              href="/upload"
              className="inline-flex items-center gap-2 rounded-lg bg-blue-600 px-6 py-3 text-white font-semibold shadow hover:bg-blue-700 transition"
            >
              Get Started
              <span aria-hidden>→</span>
            </a>
          </div>
        </div>
      </section>

      {/* Value Props */}
      <section className="max-w-7xl mx-auto px-6 md:px-10 mt-16">
        <div className="grid md:grid-cols-3 gap-6">
          <ValueCard
            icon="🤖"
            title="AI-Guided Matching"
            desc="Analyze your resume against a job description and receive prioritized, actionable suggestions."
          />
          <ValueCard
            icon="📊"
            title="ATS-Ready Output"
            desc="Make your resume parseable by ATS with clean structure, relevant keywords, and consistent formatting."
          />
          <ValueCard
            icon="⚡"
            title="Faster Iteration"
            desc="Identify gaps in minutes, not hours. Focus on the highest-impact improvements first."
          />
        </div>
      </section>

      {/* How it works */}
      <section className="max-w-7xl mx-auto px-6 md:px-10 mt-20">
        <h2 className="text-2xl md:text-3xl font-bold text-gray-900 text-center">
          How It Works
        </h2>
        <div className="grid md:grid-cols-3 gap-6 mt-8">
          <StepCard step="1" title="Upload & Paste">
            Upload your resume (PDF/DOCX) and paste the target job description.
          </StepCard>
          <StepCard step="2" title="Get Insights">
            View match score, missing keywords, skills, and section-level feedback.
          </StepCard>
          <StepCard step="3" title="Revise & Re-scan">
            Apply suggestions, re-scan instantly, and iterate until you’re confident.
          </StepCard>
        </div>
      </section>

      {/* Resume Best Practices */}
      <section className="max-w-7xl mx-auto px-6 md:px-10 mt-20">
        <h2 className="text-2xl md:text-3xl font-bold text-gray-900 text-center">
          Resume Best Practices
        </h2>
        <div className="grid md:grid-cols-2 gap-6 mt-8">
          <Card title="Do This">
            <ul className="space-y-3 text-gray-700">
              <li>• Use a clear structure: Summary, Experience, Skills, Education, Projects.</li>
              <li>• Quantify results: “Improved performance by 28%”, “Saved 6 hours/week”.</li>
              <li>• Use job-relevant keywords naturally in bullets and section headings.</li>
              <li>• Keep formatting simple (no tables for ATS), consistent font sizes, and clear headings.</li>
              <li>• Prioritize recency and impact; 1–2 pages is ideal for most roles.</li>
            </ul>
          </Card>
          <Card title="Avoid This">
            <ul className="space-y-3 text-gray-700">
              <li>• Dense paragraphs without clear bullets or verbs.</li>
              <li>• Generic statements: “Hard-working team player”. Be specific.</li>
              <li>• Uncommon fonts, heavy graphics, or complicated layouts that break ATS parsing.</li>
              <li>• Irrelevant experience above high-impact recent work.</li>
              <li>• Inconsistent dates, punctuation, or tense across bullets.</li>
            </ul>
          </Card>
        </div>
      </section>

      {/* Skills to Highlight */}
      <section className="max-w-7xl mx-auto px-6 md:px-10 mt-20">
        <h2 className="text-2xl md:text-3xl font-bold text-gray-900 text-center">
          Skills Recruiters Expect to See
        </h2>
        <div className="grid md:grid-cols-3 gap-6 mt-8">
          <TagCard
            title="Core Technical"
            items={[
              "JavaScript / TypeScript",
              "React or Angular",
              "Node.js / Express",
              "SQL & NoSQL Basics",
              "Git & CI/CD",
            ]}
          />
          <TagCard
            title="Product & Delivery"
            items={[
              "Requirements Breakdown",
              "System Design Basics",
              "Test Strategy & Quality",
              "Metrics & Observability",
              "Agile Collaboration",
            ]}
          />
          <TagCard
            title="Communication"
            items={[
              "Clear Written Docs",
              "Stakeholder Updates",
              "Well-structured PRs",
              "User-centric narratives",
              "Presentation Skills",
            ]}
          />
        </div>
      </section>

      {/* ATS Checklist */}
      <section className="max-w-7xl mx-auto px-6 md:px-10 mt-20">
        <h2 className="text-2xl md:text-3xl font-bold text-gray-900 text-center">
          ATS-Friendly Checklist
        </h2>
        <div className="grid md:grid-cols-2 gap-6 mt-8">
          <Checklist
            items={[
              "Use standard headings (Experience, Skills, Education, Projects)",
              "Avoid text inside images, tables, or columns",
              "Consistent punctuation, bullet style, and date format",
              "Use a single, readable font family with 10.5–12.5pt body text",
              "Export to PDF from Word/Docs (not printer scans)",
            ]}
          />
          <Checklist
            items={[
              "Match title synonyms (e.g., “Frontend Engineer” vs “UI Engineer”)",
              "Mirror keywords from the job description naturally",
              "Keep file name professional: firstname_lastname_resume.pdf",
              "Proofread for grammar; keep tense consistent within roles",
              "Include location (or Remote), email, and LinkedIn/GitHub",
            ]}
          />
        </div>
      </section>

      {/* Future-Relevant Skills */}
      <section className="max-w-7xl mx-auto px-6 md:px-10 mt-20">
        <h2 className="text-2xl md:text-3xl font-bold text-gray-900 text-center">
          Future-Relevant Skills (Stay Competitive)
        </h2>
        <div className="grid md:grid-cols-3 gap-6 mt-8">
          <TagCard
            title="AI & Data"
            items={["Prompt Engineering", "LLM APIs", "Vector Databases", "Data Pipelines", "Experimentation"]}
          />
          <TagCard
            title="Cloud & Reliability"
            items={["AWS / GCP Basics", "Docker", "Kubernetes (intro)", "Monitoring & SLOs", "Cost Awareness"]}
          />
          <TagCard
            title="Security & Privacy"
            items={["AuthN/AuthZ", "OWASP basics", "Secrets Management", "Compliance Awareness", "Secure SDLC"]}
          />
        </div>
      </section>

      {/* References / Alternatives */}
      <section className="max-w-7xl mx-auto px-6 md:px-10 mt-20">
        <h2 className="text-2xl md:text-3xl font-bold text-gray-900 text-center">
          Useful References
        </h2>
        <div className="grid md:grid-cols-3 gap-6 mt-8">
          <RefCard
            title="LinkedIn Resume Builder"
            note="Simple export with LinkedIn profile data. Good for a quick baseline."
          />
          <RefCard
            title="Google Docs ATS Templates"
            note="Clean layouts that parse well. Use as a starting point and customize."
          />
          <RefCard
            title="Company Job Pages"
            note="Study 2–3 open roles at your target companies and mirror language responsibly."
          />
        </div>
        <p className="text-center text-gray-500 text-sm mt-6">
          These are neutral references for inspiration. We’re not affiliated with these providers.
        </p>
      </section>

      {/* CTA */}
      <section className="max-w-7xl mx-auto px-6 md:px-10 mt-20 mb-24 text-center">
        <div className="inline-flex flex-col items-center gap-4 bg-white/70 backdrop-blur rounded-2xl p-8 shadow border border-blue-100">
          <h3 className="text-2xl md:text-3xl font-bold text-gray-900">
            Ready to improve your resume?
          </h3>
          <p className="text-gray-600 max-w-2xl">
            Upload your resume, paste a job description, and get a prioritized action plan in minutes.
          </p>
          <div>
            <a
              href="/upload"
              className="inline-flex items-center gap-2 rounded-lg bg-blue-600 px-6 py-3 text-white font-semibold shadow hover:bg-blue-700 transition"
            >
              Optimize Now
              <span aria-hidden>→</span>
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}

/* ---------- Reusable UI ---------- */

function ValueCard({ icon, title, desc }) {
  return (
    <div className="bg-white border border-gray-100 shadow-sm rounded-2xl p-6 hover:shadow-md transition">
      <div className="text-3xl mb-3">{icon}</div>
      <h3 className="text-lg font-semibold text-gray-900">{title}</h3>
      <p className="mt-2 text-gray-600">{desc}</p>
    </div>
  );
}

function StepCard({ step, title, children }) {
  return (
    <div className="bg-white border border-gray-100 shadow-sm rounded-2xl p-6">
      <div className="flex items-center gap-3">
        <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-blue-600 text-white font-bold">
          {step}
        </span>
        <h3 className="text-lg font-semibold text-gray-900">{title}</h3>
      </div>
      <p className="mt-3 text-gray-600">{children}</p>
    </div>
  );
}

function Card({ title, children }) {
  return (
    <div className="bg-white border border-gray-100 shadow-sm rounded-2xl p-6">
      <h3 className="text-lg font-semibold text-gray-900">{title}</h3>
      <div className="mt-3">{children}</div>
    </div>
  );
}

function TagCard({ title, items = [] }) {
  return (
    <div className="bg-white border border-gray-100 shadow-sm rounded-2xl p-6">
      <h3 className="text-lg font-semibold text-gray-900">{title}</h3>
      <div className="mt-4 flex flex-wrap gap-2">
        {items.map((t) => (
          <span
            key={t}
            className="rounded-full border border-blue-100 bg-blue-50 px-3 py-1 text-sm text-blue-700"
          >
            {t}
          </span>
        ))}
      </div>
    </div>
  );
}

function Checklist({ items = [] }) {
  return (
    <div className="bg-white border border-gray-100 shadow-sm rounded-2xl p-6">
      <ul className="space-y-3 text-gray-700">
        {items.map((it, idx) => (
          <li key={idx} className="flex items-start gap-3">
            <span className="mt-1 inline-flex h-5 w-5 items-center justify-center rounded-full bg-green-100 text-green-700 text-xs font-bold">
              ✓
            </span>
            <span>{it}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

function RefCard({ title, note }) {
  return (
    <div className="bg-white border border-gray-100 shadow-sm rounded-2xl p-6">
      <h3 className="text-lg font-semibold text-gray-900">{title}</h3>
      <p className="mt-2 text-gray-600">{note}</p>
    </div>
  );
}
