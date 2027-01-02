const features = ["CSV Log Upload", "Rule-based Alerts", "Security Dashboard", "API Key Projects"];

function AuthLayout({ children }) {
  return (
    <div className="grid min-h-[80vh] bg-gray-950 text-white md:grid-cols-2">
      <div className="hidden flex-col justify-center border-r border-gray-800 px-16 md:flex">
        <img src="/ThreatLenslogo.png" alt="ThreatLens" className="h-16 w-auto self-start" />

        <h1 className="mt-8 text-4xl font-bold leading-tight">
          See Every Threat, <span className="text-blue-400 italic">Before It Hurts.</span>
        </h1>

        <p className="mt-4 max-w-md text-sm text-gray-400">
          Monitor login activity and detect suspicious behaviour in your application.
        </p>

        <div className="mt-8 grid max-w-md grid-cols-2 gap-4">
          {features.map((item) => (
            <div key={item} className="rounded-xl border border-gray-800 bg-gray-900 p-4 text-sm">
              <span className="mr-2 text-blue-400">✓</span>
              {item}
            </div>
          ))}
        </div>
      </div>

      <div className="flex items-center justify-center px-4 py-10">{children}</div>
    </div>
  );
}

export default AuthLayout;