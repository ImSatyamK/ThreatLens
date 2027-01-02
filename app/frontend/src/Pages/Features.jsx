import { Link } from "react-router-dom";

const features = [
  { icon: "📄", title: "CSV Log Upload", text: "Upload your login logs and get a clear summary of what happened." },
  { icon: "🚨", title: "Rule-based Alerts", text: "Catch repeated failed logins and other suspicious patterns." },
  { icon: "📊", title: "Security Dashboard", text: "See key numbers, trends and recent alerts in one place." },
  { icon: "🔑", title: "API Key Projects", text: "Connect your application with a unique key for each project." },
  { icon: "🎯", title: "Severity Levels", text: "Know what to check first with High, Medium and Low labels." },
  { icon: "🔔", title: "Notifications", text: "Get important alerts by email or Telegram." },
];

const moveSpotlight = (e) => {
  const box = e.currentTarget.getBoundingClientRect();
  e.currentTarget.style.setProperty("--x", `${e.clientX - box.left}px`);
  e.currentTarget.style.setProperty("--y", `${e.clientY - box.top}px`);
};

function Features() {
  return (
    <section className="bg-gray-900 px-6 py-20 text-white">
      <div className="text-center">
        <p className="text-sm font-semibold uppercase tracking-widest text-blue-400">Features</p>
        <h1 className="mt-3 bg-linear-to-r from-white to-blue-400 bg-clip-text text-4xl font-bold text-transparent md:text-5xl">
          Everything you need to stay alert
        </h1>
      </div>

      <div className="mx-auto mt-14 grid max-w-5xl gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {features.map((f) => (
          <div
            key={f.title}
            onMouseMove={moveSpotlight}
            className="group relative overflow-hidden rounded-2xl border border-gray-800 bg-gray-950 p-7 transition duration-300 hover:-translate-y-2 hover:border-blue-500"
          >
            <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(250px_circle_at_var(--x)_var(--y),rgba(59,130,246,0.25),transparent)] opacity-0 transition group-hover:opacity-100" />

            <div className="relative">
              <span className="inline-block text-3xl transition group-hover:scale-125">{f.icon}</span>
              <h2 className="mt-4 text-lg font-semibold">{f.title}</h2>
              <p className="mt-2 text-sm leading-6 text-gray-400">{f.text}</p>
            </div>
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

export default Features;