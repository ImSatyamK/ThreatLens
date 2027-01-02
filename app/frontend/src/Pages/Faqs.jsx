const faqs = [
  ["What is ThreatLens?", "A security monitoring tool that helps you spot suspicious login activity."],
  ["Which files can I upload?", "CSV log files with a header row."],
  ["How are alerts generated?", "By predefined rules, for example repeated failed logins from one source."],
  ["What do severity levels mean?", "They show priority: review High first, then Medium and Low."],
  ["Will it catch every attack?", "No. No tool can. Use it alongside good security practices."],
  ["Should my logs contain passwords?", "No. Remove passwords, tokens and other secrets before uploading."],
];

function Faqs() {
  return (
    <section className="bg-gray-900 px-6 py-20 text-white">
      <div className="mx-auto max-w-3xl">
        <h1 className="text-center text-4xl font-bold">Frequently Asked Questions</h1>
        <div className="mt-12 flex flex-col gap-4">
          {faqs.map(([q, a]) => (
            <details key={q} className="rounded-xl border border-gray-800 bg-gray-950 p-5 open:border-blue-500">
              <summary className="cursor-pointer font-medium">{q}</summary>
              <p className="mt-3 text-sm leading-6 text-gray-400">{a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Faqs;