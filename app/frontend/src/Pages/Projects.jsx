import { useState } from "react";

function Projects() {
  const [name, setName] = useState("");
  const [apiKey, setApiKey] = useState("");
  const [projects, setProjects] = useState([]);
  const [error, setError] = useState("");
  const [copied, setCopied] = useState(false);

  const handleDelete = (id) => {
  if (!window.confirm("Delete this project?")) return;
  setProjects(projects.filter((p) => p.id !== id));
};

  const handleCreate = (e) => {
    e.preventDefault();
    if (!name.trim()) {
      setError("Project Name is required");
      return;
    }

    setProjects([...projects, { id: Date.now(), name }]);
    setApiKey("tl_demo_" + Date.now()); // baad mein backend se
    setName("");
    setError("");
    setCopied(false);
  };

  const handleCopy = async () => {
    await navigator.clipboard.writeText(apiKey);
    setCopied(true);
  };

  return (
    <div className="min-h-[70vh] bg-gray-900 px-4 py-12 text-white">
      <div className="mx-auto max-w-3xl">
        <h1 className="text-3xl font-bold md:text-4xl">Your Projects</h1>
        <p className="mt-2 text-gray-400">
          Create a project to get an API key and start monitoring.
        </p>

        <form
          onSubmit={handleCreate}
          className="mt-8 rounded-2xl border border-gray-800 bg-gray-950 p-6"
        >
          <label
            htmlFor="project"
            className="text-sm font-medium text-gray-300"
          >
            Project Name
          </label>
          <div className="mt-2 flex flex-col gap-3 sm:flex-row">
            <input
              id="project"
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Enter your project name"
              required
              className="flex-1 rounded-lg border border-gray-700 bg-gray-900 px-4 py-2.5 focus:border-blue-500 focus:outline-none"
            />
            <button
              type="submit"
              className="cursor-pointer rounded-lg bg-blue-600 px-6 py-2.5 font-semibold transition hover:bg-blue-500"
            >
              + Create
            </button>
          </div>
          {error && <p className="mt-3 text-sm text-red-400">{error}</p>}
        </form>

        {apiKey && (
          <div className="mt-6 rounded-2xl border border-blue-500/50 bg-blue-950/40 p-6">
            <p className="font-semibold">Your API Key</p>
            <p className="mt-1 text-sm text-gray-400">
              Copy it now and keep it private.
            </p>
            <div className="mt-4 flex items-center gap-3">
              <code className="flex-1 break-all rounded-lg bg-gray-950 px-4 py-2.5 text-blue-300">
                {apiKey}
              </code>
              <button
                onClick={handleCopy}
                className="cursor-pointer rounded-lg border border-gray-700 px-4 py-2.5 text-sm transition hover:border-blue-500"
              >
                {copied ? "Copied!" : "Copy"}
              </button>
            </div>
          </div>
        )}

        <div className="mt-10">
          <h2 className="text-xl font-semibold">
            All Projects ({projects.length})
          </h2>

          {projects.length === 0 ? (
            <div className="mt-4 rounded-2xl border border-dashed border-gray-700 p-10 text-center text-gray-500">
              No projects yet. Create your first one above.
            </div>
          ) : (
            <ul className="mt-4 grid gap-4 sm:grid-cols-2">
              {projects.map((p) => (
                <li
                  key={p.id}
                  className="flex items-center gap-4 rounded-2xl border border-gray-800 bg-gray-950 p-5 transition hover:-translate-y-1 hover:border-blue-500"
                >
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-blue-600 text-lg font-bold uppercase">
                    {p.name.trim()[0]}
                  </span>
                  <span className="truncate font-medium">{p.name}</span>

                  <button
                    type="button"
                    onClick={() => handleDelete(p.id)}
                    aria-label={`Delete ${p.name}`}
                    className="ml-auto cursor-pointer rounded-lg p-2 transition hover:bg-red-500/20"
                  >
                    🗑️
                  </button>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </div>
  );
}

export default Projects;
