import { Link, useLocation } from "react-router-dom";
import { ChevronDown, Droplet } from "lucide-react";
import { useState } from "react";

export  default function Navbar() {
  const location = useLocation();
  const [registerOpen, setRegisterOpen] = useState(false);

  const isActive = (path: string) => location.pathname === path;

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-white shadow-sm">
      <div className="max-w-[1440px] mx-auto px-16 py-4">
        <div className="flex items-center justify-between">
          <Link to="/" className="flex items-center gap-2">
            <div className="w-16 h-16 rounded-full bg-white shadow-lg flex items-center justify-center">
              <Droplet className="w-8 h-8 text-blood-primary fill-blood-primary" />
            </div>
          </Link>

          <div className="flex items-center gap-12">
            <Link
              to="/"
              className={`font-poppins text-2xl ${
                isActive("/") ? "font-semibold" : ""
              }`}
            >
              Home
            </Link>
            {isActive("/") && (
              <div className="absolute bottom-0 left-0 w-full h-1 bg-black" />
            )}

            <Link to="/about" className="font-poppins text-2xl">
              About Us
            </Link>

            <Link
              to="/find-blood"
              className={`font-poppins text-2xl ${
                isActive("/find-blood") ? "font-semibold border-b-4 border-black pb-1" : ""
              }`}
            >
              Find Blood
            </Link>

            <div className="relative">
              <button
                onClick={() => setRegisterOpen(!registerOpen)}
                className="font-poppins text-2xl flex items-center gap-2"
              >
                Register Now
                <ChevronDown className="w-6 h-6" />
              </button>
              {registerOpen && (
                <div className="absolute top-full mt-2 bg-white shadow-lg rounded-lg py-2 min-w-[200px]">
                  <Link
                    to="/register/donor"
                    className="block px-4 py-2 hover:bg-gray-100 font-poppins text-lg"
                    onClick={() => setRegisterOpen(false)}
                  >
                    Blood Donor
                  </Link>
                  <Link
                    to="/register/organization"
                    className="block px-4 py-2 hover:bg-gray-100 font-poppins text-lg"
                    onClick={() => setRegisterOpen(false)}
                  >
                    Blood Banks
                  </Link>
                  <Link
                    to="/register/organization"
                    className="block px-4 py-2 hover:bg-gray-100 font-poppins text-lg"
                    onClick={() => setRegisterOpen(false)}
                  >
                    Organization
                  </Link>
                </div>
              )}
            </div>

            <Link
              to="/login"
              className="border-2 border-black rounded-lg px-8 py-4 font-roboto text-2xl hover:bg-black hover:text-white transition-colors"
            >
              Log In
            </Link>
          </div>
        </div>
      </div>
    </nav>
  );
}
