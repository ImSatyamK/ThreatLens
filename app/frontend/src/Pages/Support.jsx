import { Link } from "react-router-dom";

const topics = [
  { title: "Getting Started", text: "Create an account, set up your first project and read your dashboard." },
  { title: "Log Uploads", text: "Check that your file is a .csv with a header row and consistent timestamps." },
  { title: "Alerts", text: "Understand severity levels and why a particular event was flagged." },
];

function Support() {
  return (
    <section className="bg-gray-900 px-6 py-20 text-white">
      <div className="mx-auto max-w-5xl">
        <div className="text-center">
          <p className="text-sm font-semibold uppercase tracking-widest text-blue-400">Support Center</p>
          <h1 className="mt-3 text-4xl font-bold">How can we help?</h1>
          <p className="mt-4 text-gray-400">Find guidance on common topics or get in touch with us.</p>
        </div>

        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {topics.map((t) => (
            <div key={t.title} className="rounded-2xl border border-gray-800 bg-gray-950 p-6 hover:border-blue-500">
              <h2 className="font-semibold">{t.title}</h2>
              <p className="mt-2 text-sm leading-6 text-gray-400">{t.text}</p>
            </div>
          ))}
        </div>

        <div className="mt-12 rounded-2xl border border-gray-800 bg-gray-950 p-10 text-center">
          <h2 className="text-2xl font-semibold">Still need help?</h2>
          <p className="mt-2 text-gray-400">
            Tell us what happened, what you expected, and include a screenshot. Never send passwords or API keys.
          </p>
          <div className="mt-6 flex flex-wrap justify-center gap-4">
            <a href="mailto:support@example.com" className="rounded-lg bg-blue-600 px-6 py-3 text-sm font-semibold hover:bg-blue-500">
              Email Support
            </a>
            <Link to="/faqs" className="rounded-lg border border-gray-700 px-6 py-3 text-sm font-semibold hover:border-blue-500">
              Read FAQs
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Support;