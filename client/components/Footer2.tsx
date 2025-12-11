import { Link } from "react-router-dom";

export default function Footer() {
  return (
    <footer className="w-full bg-[#0092DB] text-white">
      {/* Wave SVG */}
      <div className="w-full h-8">
        <svg className="w-full h-full" viewBox="0 0 1920 33" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M1920 0.222222C1912.02 -0.592593 1903.89 2.88889 1897.04 10.8148C1884.61 -3.48148 1868.05 -3.48148 1855.55 10.8148C1843.12 -3.48148 1826.56 -3.48148 1814.06 10.8148C1807.81 3.62963 1800.58 0.0740741 1793.36 0.0740741C1786.13 0.0740741 1778.82 3.62963 1772.65 10.8148C1766.4 3.62963 1759.17 0.0740741 1751.94 0.0740741H1751.49C1744.19 0 1736.81 3.55556 1730.56 10.8148C1718.14 -3.48148 1701.57 -3.48148 1689.07 10.8148C1676.65 -3.48148 1660.08 -3.48148 1647.66 10.8148C1635.24 -3.48148 1618.67 -3.48148 1606.25 10.8148C1600 3.62963 1592.77 0.0740741 1585.54 0.0740741C1578.32 0.0740741 1571.09 3.62963 1564.84 10.8148C1552.41 -3.48148 1535.85 -3.48148 1523.35 10.8148C1510.93 -3.48148 1494.36 -3.48148 1481.86 10.8148C1469.44 -3.48148 1452.88 -3.48148 1440.45 10.8148C1434.2 3.7037 1426.97 0.0740741 1419.75 0.0740741C1412.52 0.0740741 1405.29 3.62963 1399.04 10.8148C1386.62 -3.48148 1370.05 -3.48148 1357.55 10.8148C1345.13 -3.48148 1328.56 -3.48148 1316.07 10.8148C1303.64 -3.48148 1287.08 -3.48148 1274.58 10.8148C1262.16 -3.48148 1245.59 -3.48148 1233.09 10.8148C1226.84 3.62963 1219.61 0.0740741 1212.39 0.0740741C1205.16 0.0740741 1197.85 3.62963 1191.68 10.8148C1185.43 3.62963 1178.2 0.0740741 1170.97 0.0740741H1169.84C1162.92 0.37037 1156.07 3.92593 1150.12 10.7407C1137.69 -3.55556 1121.13 -3.55556 1108.63 10.7407C1096.21 -3.55556 1079.64 -3.55556 1067.22 10.7407C1054.8 -3.55556 1038.23 -3.55556 1025.81 10.7407C1019.56 3.55556 1012.33 0 1005.1 0C997.873 0 990.645 3.55556 984.395 10.7407C971.972 -3.55556 955.407 -3.55556 942.908 10.7407C930.485 -3.55556 913.92 -3.55556 901.421 10.7407C888.998 -3.55556 872.433 -3.55556 860.009 10.7407C853.76 3.62963 846.532 0 839.304 0C832.075 0 824.847 3.55556 818.598 10.7407C806.174 -3.55556 789.609 -3.55556 777.111 10.7407C764.687 -3.55556 748.122 -3.55556 735.624 10.7407C723.2 -3.55556 706.635 -3.55556 694.136 10.7407C681.713 -3.55556 665.148 -3.55556 652.649 10.7407C645.948 3.62963 638.72 0.0740741 631.492 0.0740741C624.264 0.0740741 616.96 3.62963 610.786 10.8148C604.461 3.62963 597.233 0.0740741 590.005 0.0740741H589.553C582.249 0 574.871 3.55556 568.621 10.8148C556.198 -3.48148 539.633 -3.48148 527.134 10.8148C514.711 -3.48148 498.146 -3.48148 485.722 10.8148C473.299 -3.48148 456.734 -3.48148 444.311 10.8148C437.911 3.62963 430.682 0.0740741 423.454 0.0740741C416.226 0.0740741 408.998 3.62963 402.748 10.8148C390.325 -3.48148 373.76 -3.48148 361.261 10.8148C348.838 -3.48148 332.273 -3.48148 319.774 10.8148C307.351 -3.48148 290.786 -3.48148 278.362 10.8148C272.113 3.7037 264.885 0.0740741 257.656 0.0740741C250.428 0.0740741 243.2 3.62963 236.951 10.8148C224.527 -3.48148 207.962 -3.48148 195.464 10.8148C183.04 -3.48148 166.475 -3.48148 153.976 10.8148C141.553 -3.48148 124.988 -3.48148 112.489 10.8148C100.066 -3.48148 83.5012 -3.48148 71.0024 10.8148C64.7529 3.62963 57.4494 0.0740741 50.2212 0.0740741C42.9929 0.0740741 35.6894 3.62963 29.5153 10.8148C23.2659 3.62963 16.0376 0.0740741 8.73412 0.0740741C1.43059 0.0740741 2.86118 0.740741 0 1.92593V32.1481H1920V0.222222Z" fill="#0092DB"/>
        </svg>
      </div>

      {/* Newsletter Section */}
      <div className="bg-[#0092DB] py-10">
        <div className="max-w-[1360px] mx-auto px-4">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-[26px] font-semibold leading-tight mb-2">Join our newsletter for £10 offs</h3>
              <p className="text-white/70 text-[14px] max-w-md">
                Register now to get latest updates on promotions & coupons. Don't worry, we not spam!
              </p>
            </div>
            <div className="w-[429px]">
              <div className="relative">
                <input
                  type="email"
                  placeholder="Enter your email address"
                  className="w-full h-[50px] px-4 rounded-lg text-gray-900 placeholder:text-gray-light focus:outline-none"
                />
                <button className="absolute right-1 top-1/2 -translate-y-1/2 bg-[#FE8614] text-white px-5 h-[44px] rounded-lg text-[14px] font-semibold hover:bg-[#FE8614]/90">
                  SEND
                </button>
              </div>
              <p className="text-white/70 text-[12px] mt-2">
                By subscribing you agree to our <Link to="/terms" className="underline font-medium">Terms & Conditions and Privacy & Cookies Policy.</Link>
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Main Footer */}
      <div className="border-t border-white/25 py-12">
        <div className="max-w-[1360px] mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8">
            {/* Help Column */}
            <div>
              <h4 className="text-[15px] font-semibold mb-6">Do You Need Help?</h4>
              <p className="text-white/70 text-[14px] mb-6">
                Autoseligen syr. Nek diarask fröbomba. Nör antipol kynoda nynat. Pressa fåmoska.
              </p>
              <div className="mb-4">
                <div className="text-[24px] font-semibold">0 800 300-353</div>
                <p className="text-white/70 text-[14px]">Free from fixed and mobile phones in USA.</p>
              </div>
              <div className="text-[14px] mb-4">
                <span className="text-white/50">Email:</span>{" "}
                <span className="font-semibold">info@example.com</span>
              </div>
              <div className="text-[14px]">
                <span className="text-white/50">Call Center hours</span><br />
                <span className="font-semibold text-white/70">Mon-Sun 09:00-19:00</span>
              </div>
            </div>

            {/* Let Us Help You */}
            <div>
              <h4 className="text-[15px] font-semibold mb-6">Let Us Help You</h4>
              <ul className="space-y-2 text-[14px]">
                <li><Link to="/orders" className="underline hover:opacity-80">Your Orders</Link></li>
                <li><Link to="/returns" className="underline hover:opacity-80">Returns & Replacements</Link></li>
                <li><Link to="/shipping" className="underline hover:opacity-80">Shipping Rates & Policies</Link></li>
                <li><Link to="/refund-policy" className="underline hover:opacity-80">Refund and Returns Policy</Link></li>
                <li><Link to="/privacy" className="underline hover:opacity-80">Privacy Policy</Link></li>
                <li><Link to="/terms" className="underline hover:opacity-80">Terms and Conditions</Link></li>
                <li><Link to="/cookies" className="underline hover:opacity-80">Cookie Settings</Link></li>
                <li><Link to="/help" className="underline hover:opacity-80">Help Center</Link></li>
              </ul>
            </div>

            {/* Make Money */}
            <div>
              <h4 className="text-[15px] font-semibold mb-6">Make Money with Us</h4>
              <ul className="space-y-2 text-[14px]">
                <li><Link to="/sell" className="underline hover:opacity-80">Sell on Bumedi</Link></li>
                <li><Link to="/services" className="underline hover:opacity-80">Sell Your Services on Bumedi</Link></li>
                <li><Link to="/business" className="underline hover:opacity-80">Sell on Bumedi Business</Link></li>
                <li><Link to="/apps" className="underline hover:opacity-80">Sell Your Apps on Bumedi</Link></li>
                <li><Link to="/affiliate" className="underline hover:opacity-80">Become an Affiliate</Link></li>
                <li><Link to="/advertise" className="underline hover:opacity-80">Advertise Your Products</Link></li>
                <li><Link to="/publish" className="underline hover:opacity-80">Sell-Publish with Us</Link></li>
                <li><Link to="/vendor" className="underline hover:opacity-80">Become an Bumedi Vendor</Link></li>
              </ul>
            </div>

            {/* Get to Know Us */}
            <div>
              <h4 className="text-[15px] font-semibold mb-6">Get to Know Us</h4>
              <ul className="space-y-2 text-[14px]">
                <li><Link to="/careers" className="underline hover:opacity-80">Careers for Bumedi</Link></li>
                <li><Link to="/about" className="underline hover:opacity-80">About Bumedi</Link></li>
                <li><Link to="/investors" className="underline hover:opacity-80">Investor Relations</Link></li>
                <li><Link to="/devices" className="underline hover:opacity-80">Bumedi Devices</Link></li>
                <li><Link to="/reviews" className="underline hover:opacity-80">Customer reviews</Link></li>
                <li><Link to="/social" className="underline hover:opacity-80">Social Responsibility</Link></li>
                <li><Link to="/stores" className="underline hover:opacity-80">Store Locations</Link></li>
              </ul>
            </div>

            {/* For Buyers */}
            <div>
              <h4 className="text-[15px] font-semibold mb-6">For Buyers</h4>
              <ul className="space-y-2 text-[14px]">
                <li><Link to="/faq" className="underline hover:opacity-80">FAQ</Link></li>
                <li><Link to="/track" className="underline hover:opacity-80">Track Order</Link></li>
                <li><Link to="/contact" className="underline hover:opacity-80">Contact</Link></li>
                <li><Link to="/about" className="underline hover:opacity-80">About Us</Link></li>
              </ul>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-white/25 py-6">
        <div className="max-w-[1360px] mx-auto px-4">
          <p className="text-[#D1D5DB] text-[13px]">
            Copyright 2025 © pharmoly WooCommerce WordPress Theme. All right reserved. Powered by{" "}
            <Link to="/" className="text-white font-semibold underline">ShawonTheme</Link>
          </p>
        </div>
      </div>
    </footer>
  );
}
