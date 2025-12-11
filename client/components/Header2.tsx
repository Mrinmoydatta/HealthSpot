import { Link } from "react-router-dom";
import { Search, Heart, Repeat, ShoppingCart, User, ChevronDown } from "lucide-react";

export default function Header() {
  return (
    <header className="w-full">
      {/* Top Banner */}
      {/* <div className="bg-[#FE8614] h-[42px] flex items-center justify-center relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="w-full h-full" style={{ backgroundImage: "url('https://api.builder.io/api/v1/image/assets/TEMP/40c53abb7e580eb0b38a407e78162e95f2f013ef?width=3840')", backgroundSize: 'cover' }}></div>
        </div>
        <div className="relative flex items-center gap-2">
          <button className="text-white">
            <svg width="17" height="17" viewBox="0 0 17 17" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M11.6602 15.1853L4.60986 8.135L11.6602 1.08467" stroke="white" strokeWidth="1.69479" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </button>
          <p className="text-white text-center text-[16px] font-medium leading-6 tracking-[-0.16px]" style={{ textShadow: '1px 1px 0 rgba(0, 0, 0, 0.10)' }}>
            Free shipping all orders on over $60.
          </p>
          <button className="text-white">
            <svg width="17" height="17" viewBox="0 0 17 17" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M4.60986 15.1853L11.6602 8.135L4.60986 1.08467" stroke="white" strokeWidth="1.69479" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </button>
        </div>
      </div> */}

      {/* Top Header Bar */}
      {/* <div className="bg-[#0092DB] border-b border-white/30">
        <div className="max-w-[1360px] mx-auto px-4 h-[38px] flex items-center justify-between text-white text-[12px]">
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-2">
              <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                <path d="M6.01016 0.504028L7.71416 3.94803L11.5062 4.50003L8.75816 7.20003L9.40616 11.004L6.01016 9.20403L2.61416 11.004L3.26216 7.20003L0.51416 4.50003L4.30616 3.94803L6.01016 0.504028Z" fill="white"/>
              </svg>
              <span>+375 25 522 18 48</span>
            </div>
            <div className="flex items-center gap-2">
              <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                <path d="M11.3872 1.87279H2.28298C2.00047 1.87279 1.73618 1.94114 1.49012 2.07784C1.24406 2.21454 1.04813 2.40137 0.902314 2.63831C0.7565 2.87526 0.683594 3.13499 0.683594 3.4175V10.2525C0.683594 10.535 0.754222 10.7993 0.895479 11.0454C1.03674 11.2914 1.22812 11.4874 1.46962 11.6332C1.71112 11.779 1.98224 11.8519 2.28298 11.8519H11.3872C11.6697 11.8519 11.934 11.7813 12.1801 11.64C12.4261 11.4988 12.6221 11.3074 12.7679 11.0659C12.9137 10.8244 12.9866 10.5532 12.9866 10.2525V3.4175C12.9866 3.13499 12.9137 2.87526 12.7679 2.63831C12.6221 2.40137 12.4261 2.21454 12.1801 2.07784C11.934 1.94114 11.6697 1.87279 11.3872 1.87279Z" fill="white"/>
              </svg>
              <span>hello@bumedi.com</span>
            </div>
            <Link to="/about" className="hover:underline">About Us</Link>
            <Link to="/contact" className="hover:underline">Contact</Link>
          </div>
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-1">
              <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                <path d="M5.12602 10.1431C5.07134 10.1431 5.01666 10.1295 4.96198 10.1021C4.9073 10.0748 4.86629 10.0474 4.83895 10.0201L1.99559 7.17675C1.90445 7.08561 1.85889 6.98081 1.85889 6.86234C1.85889 6.74386 1.90445 6.63906 1.99559 6.54793C2.08672 6.45679 2.19152 6.41351 2.31 6.41806C2.42847 6.42262 2.53327 6.46591 2.62441 6.54793L5.12602 9.04954L11.1135 3.13043C11.1955 3.04841 11.298 3.0074 11.4211 3.0074C11.5441 3.0074 11.6466 3.04841 11.7286 3.13043C11.8106 3.21245 11.8539 3.31497 11.8585 3.438C11.863 3.56103 11.8198 3.66811 11.7286 3.75925L5.46777 10.0201L5.44043 10.0338C5.29461 10.1067 5.18981 10.1431 5.12602 10.1431Z" fill="white"/>
              </svg>
              <span>Safe Payment</span>
            </div>
            <div className="flex items-center gap-1">
              <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                <path d="M5.12602 10.1431C5.07134 10.1431 5.01666 10.1295 4.96198 10.1021C4.9073 10.0748 4.86629 10.0474 4.83895 10.0201L1.99559 7.17675C1.90445 7.08561 1.85889 6.98081 1.85889 6.86234C1.85889 6.74386 1.90445 6.63906 1.99559 6.54793C2.08672 6.45679 2.19152 6.41351 2.31 6.41806C2.42847 6.42262 2.53327 6.46591 2.62441 6.54793L5.12602 9.04954L11.1135 3.13043C11.1955 3.04841 11.298 3.0074 11.4211 3.0074C11.5441 3.0074 11.6466 3.04841 11.7286 3.13043C11.8106 3.21245 11.8539 3.31497 11.8585 3.438C11.863 3.56103 11.8198 3.66811 11.7286 3.75925L5.46777 10.0201L5.44043 10.0338C5.29461 10.1067 5.18981 10.1431 5.12602 10.1431Z" fill="white"/>
              </svg>
              <span>Free Shipping</span>
            </div>
            <button className="flex items-center gap-1">
              <span>English</span>
              <ChevronDown className="w-3 h-3" />
            </button>
            <button className="flex items-center gap-1">
              <span>USD</span>
              <ChevronDown className="w-3 h-3" />
            </button>
          </div>
        </div>
      </div> */}

      {/* Main Header */}
      <div className="bg-white border-b border-gray-border">
        <div className="max-w-[1360px] mx-auto px-4 py-4">
          <div className="flex items-center justify-between gap-8">
            {/* Logo */}
            <Link to="/" className="flex-shrink-0">
              <img src="https://api.builder.io/api/v1/image/assets/TEMP/137751f4e8e71545fbf331ec6e6d5df82b719f64?width=306" alt="Bumedi Logo" className="h-20 w-auto" />
            </Link>

            {/* Search Bar */}
            <div className="flex-1 max-w-[843px]">
              <div className="relative">
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-6 h-6 text-[#0092DB]" />
                <input
                  type="search"
                  placeholder="Search everything at bumedi store..."
                  className="w-full h-[50px] pl-14 pr-32 rounded-full border border-gray-border shadow-sm text-[15px] placeholder:text-gray-light focus:outline-none focus:ring-2 focus:ring-blue"
                />
                <button className="absolute right-1 top-1/2 -translate-y-1/2 bg-[#0092DB] text-white px-6 h-[42px] rounded-full text-[14px] font-semibold hover:bg-[#0092DB]/90">
                  Search
                </button>
              </div>
            </div>

            {/* Icons */}
            <div className="flex items-center gap-3">
              <button className="w-[42px] h-[42px] rounded-full border border-white/50 flex items-center justify-center hover:bg-white/10">
                <Heart className="w-6 h-6 text-gray-600" />
              </button>
              <button className="w-[42px] h-[42px] rounded-full border border-white/50 flex items-center justify-center hover:bg-white/10">
                <Repeat className="w-6 h-6 text-gray-600" />
              </button>
              <Link to="/account" className="flex items-center gap-3 hover:opacity-80">
                <div className="w-[42px] h-[42px] rounded-full border border-white/50 flex items-center justify-center">
                  <User className="w-6 h-6 text-gray-600" />
                </div>
                <div className="text-left hidden lg:block">
                  <div className="text-[16px] font-medium text-gray-900 leading-tight">Sign In</div>
                  <div className="text-[10px] text-gray-900 opacity-70">Account</div>
                </div>
              </Link>
              <Link to="/cart" className="flex items-center gap-3 hover:opacity-80">
                <div className="w-[42px] h-[42px] rounded-full border border-gray-border flex items-center justify-center relative">
                  <ShoppingCart className="w-6 h-6 text-gray-600" />
                </div>
                <div className="text-left hidden lg:block">
                  <div className="text-[16px] font-medium text-gray-900 leading-tight">$0.00</div>
                  <div className="text-[10px] text-gray-900 opacity-70">Cart Total</div>
                </div>
              </Link>
            </div>
          </div>
        </div>

        {/* Navigation */}
        {/* <div className="max-w-[1360px] mx-auto px-4 border-t border-gray-border">
          <div className="flex items-center justify-between h-[58px]">
            <div className="flex items-center gap-6">
              <button className="flex items-center gap-2 text-[17px] font-medium hover:text-blue">
                <span>Categories</span>
                <ChevronDown className="w-4 h-4" />
              </button>
              <Link to="/" className="flex items-center gap-2 text-[17px] font-medium hover:text-blue">
                <span>Home</span>
                <ChevronDown className="w-4 h-4" />
              </Link>
              <Link to="/shop" className="flex items-center gap-2 text-[17px] font-medium hover:text-blue">
                <span>Shop</span>
                <ChevronDown className="w-4 h-4" />
              </Link>
              <Link to="/medication" className="text-[17px] font-medium hover:text-blue">Medication</Link>
              <Link to="/allergies" className="text-[17px] font-medium hover:text-blue">Allergies</Link>
              <Link to="/contact" className="text-[17px] font-medium hover:text-blue">Contact</Link>
              <Link to="/blog" className="text-[17px] font-medium hover:text-blue">Blog</Link>
            </div>
            <div className="flex items-center gap-6">
              <Link to="/products" className="text-[17px] font-medium text-[#0092DB] flex items-center gap-2 hover:opacity-80">
                <span>Exclusive Products</span>
                <ChevronDown className="w-4 h-4" />
              </Link>
              <Link to="/campaigns" className="text-[17px] font-medium text-[#FE8614] flex items-center gap-2 hover:opacity-80">
                <span>Campaigns</span>
                <ChevronDown className="w-4 h-4" />
              </Link>
            </div>
          </div> */}
        {/* </div> */}
      </div>
    </header>
  );
}
