import { Link } from "react-router-dom";
import { ArrowRight, Star } from "lucide-react";

export default function Products() {
  return (
    <div className="w-full">
      {/* Hero Section */}
      <section className="max-w-[1360px] mx-auto px-4 py-12">
        <div className="flex flex-col lg:flex-row items-center gap-8">
          <div className="flex-1">
            <div className="mb-4">
              <span className="text-[16px] font-medium tracking-tight">Exclusive Discounts</span>
            </div>
            <h1 className="text-[48px] lg:text-[64px] font-semibold leading-tight tracking-tight mb-6">
              Where Little Dreams<br />Take Big Steps
            </h1>
            <p className="text-gray-text text-[18px] leading-relaxed mb-8 max-w-[665px]">
              Quisque venenatis malesuada ipsum. Nulla mollis egesta tellus vitae feugiat. Donec
              mollis vitae urna id pharetra. Cras sit amet mi erat. In at felis sit amet quam tincidunt
              pharetra sed quis risus.
            </p>
            <Link 
              to="/products"
              className="inline-flex items-center justify-center bg-[#FE8614] text-white px-6 h-[44px] rounded-full text-[14px] font-semibold hover:bg-[#FE8614]/90 transition-colors"
            >
              View All Products
            </Link>
          </div>
          <div className="flex-1">
            <img 
              src="https://api.builder.io/api/v1/image/assets/TEMP/ab66bcdd6590a98c198cef7b2212df199bbbd586?width=1360" 
              alt="Kids Fashion"
              className="w-full h-auto rounded-xl"
            />
          </div>
        </div>
      </section>

      <div className="max-w-[1360px] mx-auto px-4">
        <hr className="border-gray-border" />
      </div>

      {/* Features Section */}
      <section className="max-w-[1360px] mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8">
          {[
            {
              icon: (
                <svg width="66" height="66" viewBox="0 0 66 66" fill="none">
                  <path d="M33 65.4C49.5685 65.4 63 51.9685 63 35.4C63 18.8314 49.5685 5.39996 33 5.39996C16.4315 5.39996 3 18.8314 3 35.4C3 51.9685 16.4315 65.4 33 65.4Z" fill="#EDF5F7"/>
                  <path d="M8.3999 18.6V52.2H57.5999V18.6C57.5999 17.28 56.5199 16.2 55.1999 16.2H10.7999C9.4799 16.2 8.3999 17.28 8.3999 18.6Z" fill="#C0E4F2"/>
                  <path d="M54.5998 18.6H11.3998C11.0398 18.6 10.7998 18.84 10.7998 19.2V49.2C10.7998 49.56 11.0398 49.8 11.3998 49.8H54.5998C54.9598 49.8 55.1998 49.56 55.1998 49.2V19.2C55.1998 18.84 54.9598 18.6 54.5998 18.6Z" fill="white"/>
                </svg>
              ),
              title: "Free Delivery",
              description: "Quisque rhoncus orci neque, nec au nisi condimentum sit amet.",
            },
            {
              icon: (
                <svg width="66" height="66" viewBox="0 0 66 66" fill="none">
                  <circle cx="30.6" cy="35.4" r="30" fill="#EDF5F7"/>
                  <path d="M43.1996 13.8V45C43.1996 46.98 41.5796 48.6 39.5996 48.6H3.65961C1.61961 44.52 0.599609 39.96 0.599609 35.4C0.599609 34.38 0.599609 33.42 0.719609 32.4C1.25961 26.94 3.29961 21.78 6.53961 17.4C8.63961 14.58 11.2796 12.12 14.2796 10.2H39.5396C41.5196 10.2 43.1396 11.82 43.1396 13.8H43.1996Z" fill="#007AAA"/>
                </svg>
              ),
              title: "Money Return",
              description: "Quisque rhoncus orci neque, nec au nisi condimentum sit amet.",
            },
            {
              icon: (
                <svg width="66" height="66" viewBox="0 0 66 66" fill="none">
                  <circle cx="30.6" cy="35.4" r="30" fill="#EDF5F7"/>
                  <path d="M52.2 31.8V56.2199C40.68 68.16 21.72 68.52 9.78 57C9.54 56.76 9.24 56.46 9 56.2199V31.8C9 29.82 10.62 28.2 12.6 28.2H48.6C50.58 28.2 52.2 29.82 52.2 31.8Z" fill="#0092DB"/>
                </svg>
              ),
              title: "Member Discount",
              description: "Quisque rhoncus orci neque, nec au nisi condimentum sit amet.",
            },
            {
              icon: (
                <svg width="66" height="66" viewBox="0 0 66 66" fill="none">
                  <circle cx="33" cy="33" r="30" fill="#EDF5F7"/>
                  <path d="M61.8751 33C61.8751 40.6313 58.8845 47.9532 53.4188 53.4188C53.4188 52.6969 53.1095 52.0782 52.5938 51.5625L50.3251 49.2938C57.4407 41.6625 58.7813 30.2156 53.6251 21.2438C47.0251 9.90002 32.5876 5.98127 21.2438 12.5813C19.697 13.5094 18.1501 14.5406 16.9126 15.8813L14.6438 13.6125C14.1282 13.0969 13.5095 12.7875 12.7876 12.7875C24.0282 1.5469 42.3845 1.5469 53.6251 12.7875C58.9876 18.2531 62.0814 25.575 62.0814 33.2063L61.8751 33Z" fill="#C0E4F2"/>
                </svg>
              ),
              title: "Online Support 24/7",
              description: "Quisque rhoncus orci neque, nec au nisi condimentum sit amet.",
            },
          ].map((feature, index) => (
            <div key={index} className="text-center lg:text-left">
              <div className="flex justify-center lg:justify-start mb-4">
                {feature.icon}
              </div>
              <h4 className="text-[15px] font-medium mb-2">{feature.title}</h4>
              <p className="text-gray-text text-[13px] leading-relaxed mb-4">
                {feature.description}
              </p>
              <Link to="#" className="inline-flex items-center gap-2 text-[13px] font-medium hover:opacity-80">
                View More
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          ))}
        </div>
      </section>

      {/* Promotional Banners */}
      <section className="max-w-[1360px] mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {[
            {
              image: "https://api.builder.io/api/v1/image/assets/TEMP/8bd6ba01bc71cd32c98ad3dbac281198e714fe76?width=873",
              title: "Children's fashion at its finest",
              subtitle: "Crafting Memories for Tomorrow's Leaders",
              color: "#723C48",
            },
            {
              image: "https://api.builder.io/api/v1/image/assets/TEMP/dcb4b92d03e63e76a4b8912ab81c613413b8031f?width=873",
              title: "Little fashionistas, big style",
              subtitle: "From Playtime to Bedtime – We've Got You Covered",
              color: "#59466D",
            },
            {
              image: "https://api.builder.io/api/v1/image/assets/TEMP/9d276a9d8569ce281eecc72512a94060d8fde2e1?width=873",
              title: "Cute threads for trendy tots",
              subtitle: "For the Dreamers, the Adventurers, and the Creators",
              color: "#1E5D63",
            },
          ].map((banner, index) => (
            <div key={index} className="relative rounded-xl overflow-hidden h-[260px]">
              <img src={banner.image} alt={banner.title} className="w-full h-full object-cover" />
              <div className="absolute inset-0 p-6 flex flex-col justify-center">
                <p className="text-[13px] font-medium mb-2" style={{ color: banner.color }}>
                  Exclusive Discount
                </p>
                <h3 className="text-[28px] font-semibold leading-tight mb-4" style={{ color: banner.color }}>
                  {banner.title}
                </h3>
                <p className="text-[14px] mb-6" style={{ color: banner.color }}>
                  {banner.subtitle}
                </p>
                <Link 
                  to="#" 
                  className="inline-flex items-center gap-2 text-[13px] font-medium hover:opacity-80"
                  style={{ color: banner.color }}
                >
                  View More
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Best Seller Products */}
      <section className="max-w-[1360px] mx-auto px-4 py-12">
        <div className="flex items-center justify-between mb-8">
          <h2 className="text-[24px] font-medium">Best seller products</h2>
          <Link to="/products" className="inline-flex items-center gap-2 text-[13px] font-medium text-[#0284C7] hover:opacity-80">
            View More
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6">
          {[
            {
              image: "https://api.builder.io/api/v1/image/assets/TEMP/483b4a7c89f667295aeab1bf773af70ff587fa3d?width=450",
              discount: "13%",
              rating: 3.67,
              title: "The Ginger People Ginger Rescue Soft Lozenges",
              oldPrice: "$7.88",
              newPrice: "$6.88",
            },
            {
              image: "https://api.builder.io/api/v1/image/assets/TEMP/01236c7259b2252d9c6f38333444c163cd51dbe5?width=450",
              discount: "46%",
              rating: 2.67,
              title: "First Honey Manuka Ointment Medical Grade Liquid Wound…",
              oldPrice: "$14.90",
              newPrice: "$8.17",
            },
            {
              image: "https://api.builder.io/api/v1/image/assets/TEMP/07cc8f6ebfa603d8e32e13d138c5de4e6c7ada5e?width=450",
              discount: "45%",
              rating: 3.0,
              title: "Upset Stomach & Nausea Support Dietary Supplement Ginger Berry",
              oldPrice: "$18.47",
              newPrice: "$10.16",
            },
            {
              image: "https://api.builder.io/api/v1/image/assets/TEMP/15c7d42ba40e1ac83ab9b8206a31e8cd0014b06a?width=450",
              discount: "19%",
              rating: 4.33,
              title: "Optimum Nutrition, Gold Standard 100% Whey Protein Powder",
              oldPrice: "$34.19",
              newPrice: "$27.99",
            },
            {
              image: "https://api.builder.io/api/v1/image/assets/TEMP/e524c4baa54dd014ff0c1cb4ed21df71227883c9?width=450",
              discount: "20%",
              rating: 5.0,
              title: "Nature Made Vitamin C 1000mg, Dietary Supplement for Immune Support",
              oldPrice: "$15.99",
              newPrice: "$12.79",
            },
          ].map((product, index) => (
            <div key={index} className="border border-gray-border rounded-lg p-4 hover:shadow-lg transition-shadow">
              <div className="relative mb-4">
                <img src={product.image} alt={product.title} className="w-full aspect-square object-contain" />
                <span className="absolute top-2 left-2 bg-[#FE8614] text-white text-[13px] font-semibold px-2.5 py-1 rounded-full">
                  {product.discount}
                </span>
                <button className="absolute top-2 right-2 w-9 h-9 rounded-full border border-[#FFE4E6] bg-white flex items-center justify-center hover:bg-gray-50">
                  <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                    <path d="M9.91984 18.0947C9.6024 18.0947 9.27173 17.9889 8.92784 17.7773C8.29296 17.4995 7.64485 17.149 6.98352 16.7258C6.38832 16.3422 5.74021 15.866 5.0392 15.2973C3.76944 14.2788 2.77082 13.181 2.04336 12.0038C1.06458 10.4563 0.575195 8.82283 0.575195 7.10337C0.575195 6.12459 0.816582 5.22518 1.29936 4.40513C1.78213 3.58507 2.43354 2.93366 3.2536 2.45089C4.07365 1.96811 4.97306 1.72673 5.95184 1.72673C6.63962 1.72673 7.33733 1.87883 8.04496 2.18305C8.75258 2.48726 9.37754 2.89067 9.91984 3.39329C10.4754 2.87745 11.0838 2.47403 11.7451 2.18305C12.4594 1.87883 13.1736 1.72673 13.8878 1.72673C14.8666 1.72673 15.766 1.96811 16.5861 2.45089C17.4061 2.93366 18.0575 3.58507 18.5403 4.40513C19.0231 5.22518 19.2645 6.12459 19.2645 7.10337C19.2645 8.41281 18.9801 9.68257 18.4114 10.9126C17.9484 11.8914 17.3268 12.8173 16.5464 13.6902C15.9909 14.2987 15.4089 14.8344 14.8005 15.2973C13.7159 16.1835 12.4726 16.9837 11.0706 17.6979H11.0309C11.0044 17.7112 10.9912 17.7376 10.9912 17.7773C10.7399 17.9228 10.5216 18.0154 10.3365 18.055C10.2307 18.0815 10.0918 18.0947 9.91984 18.0947Z" fill="#FB7185"/>
                  </svg>
                </button>
              </div>
              <div className="flex items-center gap-2 mb-2">
                <div className="flex">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className={`w-3 h-3 ${i < Math.floor(product.rating) ? 'fill-yellow-400 text-yellow-400' : 'fill-gray-300 text-gray-300'}`} />
                  ))}
                </div>
                <span className="text-gray-text text-[12px]">{product.rating}</span>
              </div>
              <h4 className="text-[15px] font-medium mb-3 line-clamp-2 min-h-[42px]">
                <Link to="#" className="hover:underline">{product.title}</Link>
              </h4>
              <div className="flex items-center gap-2 mb-4">
                <span className="text-[#65A30D] text-[22px] font-semibold">{product.newPrice}</span>
                <span className="text-gray-light text-[18px] line-through">{product.oldPrice}</span>
              </div>
              <button className="w-full h-[40px] border-2 border-[#FE8614] text-[#FE8614] rounded-full text-[14px] font-semibold hover:bg-[#FE8614] hover:text-white transition-colors">
                Add to cart
              </button>
            </div>
          ))}
        </div>
      </section>

      {/* Categories */}
      <section className="max-w-[1360px] mx-auto px-4 py-12">
        <div className="flex items-center justify-between mb-8">
          <h2 className="text-[24px] font-medium">Shop by age</h2>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
          {[
            { image: "https://api.builder.io/api/v1/image/assets/TEMP/91c8e4321c68a5fd56c3e6e42e46e48e91ef5f45?width=240", title: "Baby Girl", color: "text-black" },
            { image: "https://api.builder.io/api/v1/image/assets/TEMP/c8f62236b0f0689662a94fe4005c98fa8cb7f0dd?width=240", title: "Baby Boy", color: "text-black" },
            { image: "https://api.builder.io/api/v1/image/assets/TEMP/6a0827705f3d7efab89fed4b043a6d78d4a6e7aa?width=240", title: "Trending", color: "text-[#E11D48]" },
            { image: "https://api.builder.io/api/v1/image/assets/TEMP/d3bc513b9db6c92a6389fce88ec68a2bc766b652?width=240", title: "Toddler Boy", color: "text-black" },
            { image: "https://api.builder.io/api/v1/image/assets/TEMP/84e0c5bec89bd77820d6461d3c3db02ab28b2b9b?width=240", title: "Kid Boy", color: "text-black" },
          ].map((category, index) => (
            <Link key={index} to="#" className="bg-gray-50 rounded-lg p-5 text-center hover:shadow-lg transition-shadow">
              <img src={category.image} alt={category.title} className="w-[120px] h-[120px] mx-auto mb-4 object-contain" />
              <h4 className={`text-[16px] font-medium mb-1 ${category.color}`}>{category.title}</h4>
              <p className={`text-[12px] ${category.color === 'text-[#E11D48]' ? 'text-[#FB7185]' : 'text-gray-text'}`}>
                3.457 K Products
              </p>
            </Link>
          ))}
        </div>
      </section>

      {/* Testimonials */}
      <section className="max-w-[1360px] mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8">
          {[
            "Jolane Kohen",
            "Jessica Lindström",
            "Teresa Holland",
            "Jessica Lindström",
            "Caroline Boyle",
          ].map((name, index) => (
            <div key={index}>
              <h5 className="text-[15px] font-medium mb-2">{name}</h5>
              <p className="text-gray-dark text-[14px] leading-relaxed mb-2">
                In vel malesuada nisi, vitae porttitor odio. Ut efficitur, lorem a tempus efficitur, nunc massa tempus.
              </p>
              <p className="text-gray-light text-[12px]">2 week ago</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
