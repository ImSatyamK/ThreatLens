import { Link } from "react-router-dom";

function Footer() {
  return (
    <footer className="border-t border-gray-800 bg-gray-950 px-6 pt-10 pb-6 text-gray-400 md:px-10">
      <div className="flex flex-col gap-10 md:flex-row md:justify-between">
        <div className="max-w-sm">
          <img src="/ThreatLenslogo.png" alt="ThreatLens" className="h-12 w-auto" />
          <p className="mt-3 text-sm leading-6">
            Monitor your applications, detect suspicious activities, and stay
            ahead of security threats.
          </p>
        </div>

        <div className="flex gap-16">
          <div className="flex flex-col gap-2 text-sm">
            <h3 className="mb-1 font-semibold text-white">Product</h3>
            <Link to="/features" className="hover:text-blue-400">Features</Link>
            <Link to="/howitworks" className="hover:text-blue-400">How It Works</Link>
            <Link to="/pricing" className="hover:text-blue-400">Pricing</Link>
            <Link to="/dashboard" className="hover:text-blue-400">Dashboard</Link>
            <Link to="/projects" className="hover:text-blue-400">Projects</Link>
          </div>

          <div className="flex flex-col gap-2 text-sm">
            <h3 className="mb-1 font-semibold text-white">Help</h3>
            <Link to="/support" className="hover:text-blue-400">Support</Link>
            <Link to ="/faqs" className="hover:text-blue-400">FAQs</Link>
            <Link to="/terms" className="hover:text-blue-400">Terms & Conditions</Link>
          </div>
        </div>
      </div>

      <p className="mt-8 border-t border-gray-800 pt-4 text-center text-xs">
        © 2027 ThreatLens
      </p>
    </footer>
  );
}

export default Footer;