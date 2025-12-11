export default function HowItWorks() {
  const steps = [
    {
      number: "1",
      title: "Create Your Profile",
      description:
        "Sign up and fill in your medical history securely. Setting up your profile this way would ensure that you stay up-to-date with your medical processes.",
    },
    {
      number: "2",
      title: "Choose Your Service",
      description:
        "Select from our range of services and book a consultation. Booking a consultation with HealNet is fairly simple and straight-forward.",
    },
    {
      number: "3",
      title: "Meet Your Doctor",
      description:
        "Have a virtual consultation with one of our certified specialists, or go for a physical visit to the doctor in case you opted for a physical check-up.",
    },
  ];

  return (
    <section className="bg-white py-16 md:py-24">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12 md:mb-20">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            How <span className="text-healnet-primary">our platform</span> works
          </h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Navigating your healthcare journey with HealNet is seamless. Just follow
            these steps mentioned below to proceed with your selected services. You can
            also see our FAQ section for more guidance:
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {steps.map((step, idx) => (
            <div key={idx} className="flex flex-col">
              {/* Step Number Circle */}
              <div className="flex items-start gap-4 mb-6">
                <div className="w-12 h-12 flex-shrink-0 rounded-full bg-healnet-primary text-white font-bold text-lg flex items-center justify-center">
                  {step.number}
                </div>
                <div className="flex-1">
                  <h3 className="text-xl font-bold text-gray-900 mb-3">
                    {step.title}
                  </h3>
                  <p className="text-gray-700 text-sm leading-relaxed">
                    {step.description}
                  </p>
                </div>
              </div>

              {/* Connector Line (hidden on last item) */}
              {idx < steps.length - 1 && (
                <div className="hidden md:block absolute left-1/3 top-20 w-1 h-24 border-l-2 border-dashed border-healnet-light-bg"></div>
              )}
            </div>
          ))}
        </div>

        {/* Additional Info Box */}
        <div className="mt-16 bg-gradient-to-br from-healnet-lighter-bg to-blue-50 rounded-2xl border border-blue-200 p-8 md:p-12">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
            {/* Left Image */}
            <div className="flex justify-center">
              <img
                src="https://api.builder.io/api/v1/image/assets/TEMP/d0485efcdd23c883947e83d0f07720d9f76c4f30?width=488"
                alt="HealNet Story"
                className="w-full h-auto rounded-2xl border border-blue-200 shadow-lg"
              />
            </div>

            {/* Right Content */}
            <div>
              <h3 className="text-2xl md:text-3xl font-bold text-gray-900 mb-4">
                HealNet's Story: Get to know us
              </h3>
              <p className="text-gray-700 mb-6 leading-relaxed">
                HealNet is more than just an online medical service; it's a movement
                towards accessible, efficient, and compassionate healthcare for all.
                Founded by a team of visionary doctors, healthcare professionals, and
                technology experts, we are driven by the mission to deliver exceptional
                medical care directly to you, no matter where you are. Our platform is
                built on the pillars of trust, innovation, and patient-centricity,
                ensuring that every interaction is personalized and every treatment plan
                is tailored to your unique needs. With a network of licensed practitioners
                from diverse medical fields, we guarantee comprehensive care that's just a
                click away.
              </p>
              <button className="inline-flex items-center gap-2 bg-healnet-primary text-white px-6 py-3 rounded-lg font-bold hover:bg-healnet-dark-blue transition">
                Learn more about us
                <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M10.293 3.293a1 1 0 011.414 0l6 6a1 1 0 010 1.414l-6 6a1 1 0 01-1.414-1.414L14.586 10l-4.293-4.293a1 1 0 010-1.414z" clipRule="evenodd" />
                </svg>
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
