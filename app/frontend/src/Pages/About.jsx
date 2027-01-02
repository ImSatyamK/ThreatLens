import { Link } from "react-router-dom";

const values = [
  {
    title: "Detect",
    text: "Identify suspicious login activity, such as repeated failed attempts, through clear rule-based checks.",
  },
  {
    title: "Analyze",
    text: "Prioritize every alert by severity, so you know what needs attention first.",
  },
  {
    title: "Respond",
    text: "View your security events in one dashboard and act with confidence.",
  },
];

function About() {
  return (
    <section className="bg-gray-900 px-6 py-20 text-white">
      <div className="mx-auto max-w-3xl text-center">
        <p className="text-sm font-semibold uppercase tracking-widest text-blue-400">
          About ThreatLens
        </p>
        <h1 className="mt-3 text-4xl font-bold leading-tight md:text-5xl">
          Security visibility, made simple
        </h1>
        <p className="mt-6 leading-7 text-gray-400">
          ThreatLens helps developers understand what is happening at their
          application’s front door. It turns raw login logs into clear,
          actionable alerts.
        </p>
      </div>

      <div className="mx-auto mt-14 grid max-w-5xl gap-6 md:grid-cols-3">
        {values.map((item) => (
          <div
            key={item.title}
            className="rounded-2xl border border-gray-800 bg-gray-950 p-8 transition hover:border-blue-500"
          >
            <h2 className="text-lg font-semibold">{item.title}</h2>
            <p className="mt-3 text-sm leading-6 text-gray-400">{item.text}</p>
          </div>
        ))}
      </div>

      <div className="mx-auto mt-14 max-w-5xl rounded-2xl border border-gray-800 bg-gray-950 p-10 text-center">
        <h2 className="text-2xl font-semibold">Our Mission</h2>
        <p className="mx-auto mt-3 max-w-2xl leading-7 text-gray-400">
          To make essential security monitoring accessible to every developer,
          without unnecessary complexity.
        </p>
        <Link
          to="/signup"
          className="mt-8 inline-block rounded-lg bg-blue-600 px-6 py-3 text-sm font-semibold hover:bg-blue-500"
        >
          Get Started
        </Link>
      </div>
    </section>
  );
}

export default About;