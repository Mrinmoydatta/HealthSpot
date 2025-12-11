import { Link } from "react-router-dom";

export default function Header() {
  return (
    <header className="bg-white border-b border-blue-100 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <div className="flex items-center gap-2">
            <div className="w-10 h-10 rounded-full bg-gradient-to-br from-healnet-light-blue to-healnet-primary flex items-center justify-center">
              <svg
                className="w-6 h-6 text-white"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M12 6v6m0 0v6m0-6h6m0 0h6M6 12a6 6 0 1112 0 6 6 0 01-12 0z"
                />
              </svg>
            </div>
            <span className="text-xl font-bold text-healnet-dark-blue">
              HealNet
            </span>
          </div>

          {/* Navigation Links */}
          <nav className="hidden md:flex items-center gap-8">
            <Link
              to="/products"
              className="text-sm font-semibold text-healnet-dark-blue hover:text-healnet-primary transition"
            >
              Medicine
            </Link>

            <Link
              to="/find-blood"
              className="text-sm font-medium text-gray-700 hover:text-healnet-primary transition"
            >
              Blood
            </Link>

            <a
              href="#"
              className="text-sm font-medium text-gray-700 hover:text-healnet-primary transition"
            >
              Find Doctors
            </a>
            <a
              href="#"
              className="text-sm font-medium text-gray-700 hover:text-healnet-primary transition"
            >
              About us
            </a>
            <a
              href="#"
              className="text-sm font-medium text-gray-700 hover:text-healnet-primary transition"
            >
              Blog
            </a>
            <a
              href="#"
              className="text-sm font-medium text-gray-700 hover:text-healnet-primary transition"
            >
              Contact us
            </a>
          </nav>

          {/* Join Button */}
          <button className="hidden md:block bg-healnet-light-blue text-white px-6 py-2 rounded-lg font-bold text-sm hover:bg-healnet-dark-blue transition shadow-lg">
            Join us
          </button>

          {/* Mobile Menu Button */}
          <button className="md:hidden text-healnet-primary">
            <svg
              className="w-6 h-6"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M4 6h16M4 12h16M4 18h16"
              />
            </svg>
          </button>
        </div>
      </div>
    </header>
  );
}
