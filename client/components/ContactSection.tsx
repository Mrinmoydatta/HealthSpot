import { useState } from "react";

export default function ContactSection() {
  const [contactData, setContactData] = useState({
    email: "",
    firstName: "",
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setContactData({
      ...contactData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log("Contact form submitted:", contactData);
  };

  return (
    <section className="bg-white py-16 md:py-24">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12 md:mb-20">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Reach our <span className="text-healnet-primary">Help Desk</span> for support
          </h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Questions? Need assistance? Our dedicated support team is here to help you
            every step of the way:
          </p>
        </div>

        {/* Contact Form & Logo */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-center">
          {/* Form */}
          <div className="md:col-span-2 space-y-4">
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <input
                  type="email"
                  name="email"
                  placeholder="Enter Your Email Address"
                  value={contactData.email}
                  onChange={handleChange}
                  className="px-4 py-3 rounded-lg border border-blue-200 placeholder-blue-300 focus:outline-none focus:border-healnet-primary text-sm"
                />
                <input
                  type="text"
                  name="firstName"
                  placeholder="Enter Your First Name"
                  value={contactData.firstName}
                  onChange={handleChange}
                  className="px-4 py-3 rounded-lg border border-blue-200 placeholder-blue-300 focus:outline-none focus:border-healnet-primary text-sm"
                />
              </div>
              <button
                type="submit"
                className="w-full md:w-auto inline-flex items-center justify-center gap-2 bg-healnet-primary text-white px-8 py-3 rounded-lg font-bold hover:bg-healnet-dark-blue transition"
              >
                Contact us
                <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                  <path d="M2 3a1 1 0 011-1h2.153a1 1 0 01.986.836l.74 4.435a1 1 0 01-.54 1.06l-1.548.773c.058.3.233.609.521.917 1.5 1.5 4.546 4.546 6.046 6.046.308.288.617.463.917.521l.773-1.548a1 1 0 011.06-.54l4.435.74a1 1 0 01.836.986v2.153a1 1 0 01-1 1h-2C7.82 19 2 13.18 2 6V3z" />
                </svg>
              </button>
            </form>
          </div>

          {/* Logo Section */}
          <div className="text-center">
            <svg className="w-20 h-20 mx-auto mb-4" viewBox="0 0 97 84" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M1.86029 36.0018C1.71196 33.5764 2.04054 31.1455 2.82736 28.8483C3.61417 26.5508 4.84372 24.4319 6.44588 22.6125C8.04804 20.793 9.99131 19.3086 12.1649 18.244C14.3386 17.1795 16.6998 16.5555 19.1139 16.4078L20.2435 34.8775L1.86029 36.0018Z" fill="#00A4F4"/>
              <path d="M1.86035 36.0018C2.01742 38.57 2.64842 41.0839 3.71739 43.4002C4.78636 45.7163 6.27228 47.7893 8.09039 49.5008C9.9085 51.2124 12.0231 52.529 14.3135 53.3754C16.6041 54.2217 19.0254 54.5813 21.4396 54.4337L20.2436 34.8776L1.86035 36.0018Z" fill="#2CBEFF"/>
              <path d="M38.6266 33.7535C38.7837 36.3217 38.4641 38.8937 37.6854 41.323C36.9067 43.7521 35.6845 45.9907 34.0882 47.9111C32.4922 49.8315 30.5537 51.3959 28.3833 52.5151C26.2132 53.6343 23.8535 54.2863 21.4394 54.4339L20.2434 34.8778L38.6266 33.7535Z" fill="#75D4FF"/>
              <path d="M49.5247 16.7295C50.0018 24.5298 44.0944 31.2383 36.3307 31.7131L22.273 32.5728L21.4092 18.449C20.9321 10.6486 26.8393 3.94016 34.6031 3.46534C42.3668 2.99052 49.0477 8.92908 49.5247 16.7295Z" fill="#0084D4"/>
            </svg>
            <p className="text-gray-600 text-sm">
              Experience personalized medical care from the comfort of your home.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
