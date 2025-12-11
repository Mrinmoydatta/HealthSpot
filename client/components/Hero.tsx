export default function Hero() {
  return (
    <section className="relative bg-gradient-to-br from-white via-blue-50 to-healnet-lighter-bg overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12 items-center">
          {/* Left Content */}
          <div className="space-y-6">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900 leading-tight">
              Your <span className="text-healnet-primary font-extrabold">trusted partner</span> in digital healthcare.
            </h1>

            <p className="text-base md:text-lg text-gray-700 leading-relaxed">
              <span className="font-bold text-healnet-light-blue">
                Empowering Your Health at Every Step.
              </span>{" "}
              Experience personalized medical care from the comfort of your home.
              Connect with{" "}
              <span className="font-bold text-healnet-light-blue">
                certified doctors,
              </span>{" "}
              manage prescriptions, and schedule appointments with ease. Ready to
              take control of your health?{" "}
              <span className="font-bold text-healnet-light-blue">
                Get Started
              </span>{" "}
              or Book an Appointment today.
            </p>

            <button className="inline-flex items-center gap-2 bg-healnet-primary text-white px-6 py-3 rounded-lg font-bold hover:bg-healnet-dark-blue transition shadow-lg">
              Book an appointment
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </button>
          </div>

          {/* Right Image */}
          <div className="relative flex justify-center md:justify-end">
            <div className="relative w-full max-w-md">
              <div className="absolute -top-10 -right-10 w-80 h-80 bg-healnet-light-bg rounded-full blur-3xl opacity-30"></div>
              <img
                src="https://api.builder.io/api/v1/image/assets/TEMP/588636f4856cdd1aceecc70935903bef3cf851ad?width=525"
                alt="Doctor"
                className="relative w-full h-auto rounded-3xl shadow-xl"
              />
              <div className="absolute top-4 right-4 bg-white rounded-2xl shadow-lg p-4 max-w-xs">
                <div className="flex items-center gap-3">
                  <img
                    src="https://api.builder.io/api/v1/image/assets/TEMP/6651f599e22c1fbd1f1f5629c0f62f1051142017?width=83"
                    alt="Patient avatar"
                    className="w-12 h-12 rounded-lg"
                  />
                  <div className="text-sm">
                    <p className="font-semibold text-gray-900">2400+</p>
                    <p className="text-gray-600">Happy Customers</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Trusted By */}
        <div className="mt-16 md:mt-24 pt-12 border-t border-blue-200">
          <p className="text-center text-gray-600 text-sm font-medium mb-8">
            Trusted by millions across the globe:
          </p>
          <div className="flex flex-wrap justify-center items-center gap-8 md:gap-12">
            {[
              "https://api.builder.io/api/v1/image/assets/TEMP/105dda46d63d5691fe709ae3681cd9912d0c0338?width=118",
              "https://api.builder.io/api/v1/image/assets/TEMP/a65c9d40a39a02ddd892bc62c46ea20fbbb37a71?width=118",
            ].map((logo, idx) => (
              <img
                key={idx}
                src={logo}
                alt={`Partner ${idx + 1}`}
                className="h-8 opacity-60 hover:opacity-100 transition"
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
