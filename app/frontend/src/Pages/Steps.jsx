import { Link } from "react-router-dom";

const steps = [
  {
    title: "Create your account",
    text: "Sign up and log in to open your personal security dashboard.",
    points: ["Name, email and password", "Password strength checks"],
  },
  {
    title: "Send your login data",
    text: "Choose the method that suits your application.",
    points: ["Upload a CSV log file", "Or connect your app using a project API key"],
  },
  {
    title: "Rules analyze the events",
    text: "Each event is checked against predefined security rules.",
    points: ["Repeated failed logins", "Logins at unusual hours"],
  },
  {
    title: "Alerts are prioritized",
    text: "Suspicious events become alerts with a severity level.",
    points: ["High, Medium and Low", "Source IP, type and time"],
  },
  {
    title: "Review and respond",
    text: "Use the dashboard to understand what happened and decide your next step.",
    points: ["Summary cards and charts", "Filterable alert table"],
  },
];

const levels = [
  { name: "High", color: "text-red-400", text: "Investigate immediately." },
  { name: "Medium", color: "text-yellow-400", text: "Review soon." },
  { name: "Low", color: "text-blue-400", text: "Keep an eye on it." },
];

function HowItWorks() {
  return (
    <section className="bg-gray-900 px-6 py-20 text-white">
      <div className="mx-auto max-w-3xl text-center">
        <p className="text-sm font-semibold uppercase tracking-widest text-blue-400">
          How It Works
        </p>
        <h1 className="mt-3 text-4xl font-bold md:text-5xl">
          From raw logs to clear alerts
        </h1>
        <p className="mt-4 text-gray-400">
          Five simple steps to see what is happening in your application.
        </p>
      </div>

      <ol className="mx-auto mt-14 flex max-w-3xl flex-col gap-6">
        {steps.map((step, i) => (
          <li
            key={step.title}
            className="flex gap-5 rounded-2xl border border-gray-800 bg-gray-950 p-6 hover:border-blue-500"
          >
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-blue-600 font-bold">
              {i + 1}
            </span>
            <div>
              <h2 className="text-lg font-semibold">{step.title}</h2>
              <p className="mt-1 text-sm text-gray-400">{step.text}</p>
              <ul className="mt-3 list-disc pl-5 text-sm text-gray-300">
                {step.points.map((point) => (
                  <li key={point}>{point}</li>
                ))}
              </ul>
            </div>
          </li>
        ))}
      </ol>

      <div className="mx-auto mt-14 grid max-w-3xl gap-4 sm:grid-cols-3">
        {levels.map((level) => (
          <div key={level.name} className="rounded-xl border border-gray-800 bg-gray-950 p-5 text-center">
            <h3 className={`font-semibold ${level.color}`}>{level.name}</h3>
            <p className="mt-1 text-sm text-gray-400">{level.text}</p>
          </div>
        ))}
      </div>

      <div className="mt-14 text-center">
        <Link to="/signup" className="rounded-lg bg-blue-600 px-6 py-3 text-sm font-semibold hover:bg-blue-500">
          Get Started
        </Link>
      </div>
    </section>
  );
}

export default HowItWorks;