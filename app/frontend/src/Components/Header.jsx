import { Link } from "react-router-dom";


function Header() {
  return (
    <header className="sticky top-0 z-50 flex items-center justify-between border-b border-gray-900 bg-gray-950 px-6 py-4 text-white md:px-10">
      <div className="logo">
        <Link to="/">
          <img src="/ThreatLenslogo.png" alt="ThreatLens" className="h-20 w-auto" />
        </Link>
      </div>

      <nav className="hidden gap-8 text-sm font-medium text-gray-300 md:flex">
        <Link to="/" className="transition hover:text-blue-400">Home</Link>
         <Link to="/dashboard" className="transition hover:text-blue-400">Dashboard</Link>
          <Link to="/projects" className="transition hover:text-blue-400">Projects</Link>
        <Link to="/features" className="transition hover:text-blue-400">Features</Link>
        <Link to="/pricing" className="transition hover:text-blue-400">Pricing</Link>
        <Link to="/about" className="transition hover:text-blue-400">About</Link>
      </nav>

      <div className="flex items-center gap-3">
        <Link to="/login" className="cursor-pointer rounded-lg px-4 py-2 text-sm font-medium text-gray-300 transition hover:bg-blue-500">
          Login
        </Link>
        <Link to="/signup" className="cursor-pointer rounded-lg  px-4 py-2 text-sm font-medium text-white transition hover:bg-blue-500">
          Get Started
        </Link>
      </div>
    </header>
  );
}

export default Header;