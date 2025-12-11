import { Link } from "react-router-dom";
import { Facebook, Twitter, Instagram, Droplet } from "lucide-react";

export function Footer() {
  return (
    <footer className="bg-[#1a1d29] text-white py-12">
      <div className="max-w-[1440px] mx-auto px-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          <div>
            <div className="flex items-center gap-2 mb-6">
              <Droplet className="w-12 h-12 text-white fill-white" />
            </div>
            <div>
              <h3 className="font-roboto text-lg mb-4">Subscribe to our newsletter</h3>
              <div className="flex gap-2">
                <input
                  type="email"
                  placeholder="Email address"
                  className="flex-1 px-4 py-2 rounded bg-gray-800 text-white placeholder-gray-400"
                />
                <button className="bg-blood-primary hover:bg-blood-secondary transition-colors px-4 py-2 rounded text-white">
                  →
                </button>
              </div>
            </div>
          </div>

          <div>
            <h3 className="font-roboto text-lg font-bold mb-4">Services</h3>
            <ul className="space-y-2">
              <li>
                <Link to="/find-blood" className="hover:text-blood-primary transition-colors">
                  Email Marketing
                </Link>
              </li>
              <li>
                <Link to="/register/donor" className="hover:text-blood-primary transition-colors">
                  Campaigns
                </Link>
              </li>
              <li>
                <Link to="/about" className="hover:text-blood-primary transition-colors">
                  Branding
                </Link>
              </li>
              <li>
                <Link to="/" className="hover:text-blood-primary transition-colors">
                  Offline
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="font-roboto text-lg font-bold mb-4">About</h3>
            <ul className="space-y-2">
              <li>
                <Link to="/about" className="hover:text-blood-primary transition-colors">
                  Our Story
                </Link>
              </li>
              <li>
                <Link to="/about" className="hover:text-blood-primary transition-colors">
                  Benefits
                </Link>
              </li>
              <li>
                <Link to="/about" className="hover:text-blood-primary transition-colors">
                  Team
                </Link>
              </li>
              <li>
                <Link to="/about" className="hover:text-blood-primary transition-colors">
                  Careers
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="font-roboto text-lg font-bold mb-4">Help</h3>
            <ul className="space-y-2">
              <li>
                <Link to="/faq" className="hover:text-blood-primary transition-colors">
                  FAQs
                </Link>
              </li>
              <li>
                <Link to="/contact" className="hover:text-blood-primary transition-colors">
                  Contact Us
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-700 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <div className="flex items-center gap-8">
            <p className="text-sm">Ready to get started?</p>
            <button className="bg-white text-black px-6 py-2 rounded font-roboto hover:bg-gray-100 transition-colors">
              Donate
            </button>
          </div>

          <div className="flex gap-4">
            <a href="#" className="hover:text-blood-primary transition-colors">
              <Facebook className="w-6 h-6" />
            </a>
            <a href="#" className="hover:text-blood-primary transition-colors">
              <Twitter className="w-6 h-6" />
            </a>
            <a href="#" className="hover:text-blood-primary transition-colors">
              <Instagram className="w-6 h-6" />
            </a>
          </div>
        </div>

        <div className="mt-8 text-center text-sm text-gray-400 flex justify-between">
          <p>Terms & Conditions</p>
          <p>Privacy Policy</p>
        </div>
      </div>
    </footer>
  );
}
