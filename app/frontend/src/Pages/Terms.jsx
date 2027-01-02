const terms = [
  ["Acceptance of Terms", "By using ThreatLens, you agree to these terms. If you do not agree, please do not use the service."],
  ["Your Account", "Provide accurate information, keep your credentials confidential and report any unauthorized use."],
  ["Acceptable Use", "Monitor only systems you own or are authorized to monitor. Do not attempt to disrupt, probe or misuse the service."],
  ["Your Data", "You remain responsible for the logs you upload and for having the right to share them. Do not include passwords or secrets."],
  ["API Keys", "Keep API keys private. Replace a key immediately if you believe it has been exposed."],
  ["No Security Guarantee", "Alerts are based on rules and may miss threats or raise false positives. Do not rely on ThreatLens as your only protection."],
  ["Availability", "The service is provided as is. Features may change or be unavailable at times."],
  ["Limitation of Liability", "To the extent permitted by law, ThreatLens is not liable for losses arising from use of the service."],
  ["Changes to Terms", "These terms may be updated. Continued use means you accept the updated version."],
];

function Terms() {
  return (
    <section className="bg-gray-900 px-6 py-20 text-white">
      <div className="mx-auto max-w-3xl">
        <h1 className="text-4xl font-bold">Terms & Conditions</h1>
        <p className="mt-3 text-sm text-gray-500">Last updated: January 2027</p>
        <div className="mt-10 rounded-2xl border border-gray-800 bg-gray-950 p-8">
          {terms.map(([title, text], i) => (
            <div key={title} className="border-b border-gray-800 py-5 last:border-0">
              <h2 className="font-semibold text-blue-400">{i + 1}. {title}</h2>
              <p className="mt-2 text-sm leading-7 text-gray-400">{text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Terms;