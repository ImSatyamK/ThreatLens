import { Link } from "react-router-dom";

const plans = [
  {
    name: "Free",
    price: "₹0",
    text: "Seekhne aur chhote projects ke liye",
    features: ["1 project", "CSV log upload", "Basic alerts", "Dashboard"],
  },
  {
    name: "Pro",
    price: "₹499",
    text: "Badhte hue apps ke liye",
    features: ["5 projects", "API key integration", "Email alerts", "Alert filters"],
    popular: true,
  },
  {
    name: "Team",
    price: "₹1499",
    text: "Teams ke liye",
    features: ["Unlimited projects", "Telegram alerts", "Team members", "Priority support"],
  },
];

function Pricing() {
  return (
    <section className="bg-gray-900 px-6 py-16 text-white">
      <h1 className="text-center text-4xl font-bold">Simple Pricing</h1>
      <p className="mt-3 text-center text-gray-400">Apni zaroorat ke hisaab se plan chuno</p>

      <div className="mx-auto mt-12 grid max-w-5xl gap-6 md:grid-cols-3">
        {plans.map((plan) => (
          <div
            key={plan.name}
            className={`flex flex-col rounded-2xl border bg-gray-950 p-8 transition hover:-translate-y-1 ${
              plan.popular ? "border-blue-500" : "border-gray-800"
            }`}
          >
            {plan.popular && (
              <span className="mb-3 self-start rounded-full bg-blue-600 px-3 py-1 text-xs">
                Most Popular
              </span>
            )}
            <h2 className="text-xl font-semibold">{plan.name}</h2>
            <p className="mt-1 text-sm text-gray-400">{plan.text}</p>
            <p className="mt-6 text-4xl font-bold">
              {plan.price}
              <span className="text-sm font-normal text-gray-400"> /month</span>
            </p>

            <ul className="mt-6 mb-8 flex flex-col gap-3 text-sm text-gray-300">
              {plan.features.map((feature) => (
                <li key={feature}>
                  <span className="mr-2 text-blue-400">✓</span>
                  {feature}
                </li>
              ))}
            </ul>

            <Link
              to="/signup"
              className="mt-auto rounded-lg bg-blue-600 py-2 text-center text-sm font-semibold hover:bg-blue-500"
            >
              Get Started
            </Link>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Pricing;