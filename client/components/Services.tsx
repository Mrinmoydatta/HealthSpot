export default function Services() {
  const services = [
    {
      title: "Online Consultations",
      description:
        "Consult with top doctors across various specialties via video or chat communication. It's totally secure, private, and convenient. Choose the best time for an in-person visit with our easy-to-use scheduling system, or proceed with our online consultation.",
      icon: "👨‍⚕️",
    },
    {
      title: "Medical Notes",
      description:
        "Obtain necessary medical notes for work or school with only a few clicks of hassle.",
      icon: "📋",
    },
    {
      title: "Prescriptions",
      description:
        "Receive and renew prescriptions digitally after your consultation with our specialists.",
      icon: "💊",
    },
    {
      title: "Medicine Refills",
      description:
        "Skip the pharmacy queues and save time + energy by ordering medicine refills online.",
      icon: "🔄",
    },
    {
      title: "Booking Appointments",
      description:
        "Choose the best time for an in-person visit with our easy-to-use scheduling system, or proceed with our online consultation features.",
      icon: "📅",
    },
  ];

  return (
    <section className="bg-white py-16 md:py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12 md:mb-20">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Top <span className="text-healnet-primary">services</span> we offer
          </h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            In today's fast-paced world, your health deserves the utmost attention
            and convenience. That's why HealNet offers a suite of integrated services
            designed to cater to your healthcare needs digitally:
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service, idx) => (
            <div
              key={idx}
              className="bg-gradient-to-br from-blue-50 to-white rounded-2xl border border-blue-200 p-6 md:p-8 hover:shadow-lg transition"
            >
              <div className="flex items-start gap-4 mb-4">
                <div className="w-12 h-12 flex-shrink-0 bg-blue-100 rounded-lg flex items-center justify-center">
                  <svg className="w-6 h-6 text-healnet-primary" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M3 4a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm0 4a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm0 4a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm0 4a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1z" clipRule="evenodd" />
                  </svg>
                </div>
                <div>
                  <h3 className="text-lg font-bold text-healnet-dark-blue">
                    {service.title}
                  </h3>
                </div>
              </div>
              <p className="text-gray-700 text-sm leading-relaxed">
                {service.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
