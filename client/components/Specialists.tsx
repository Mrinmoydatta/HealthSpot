export default function Specialists() {
  const specialists = [
    {
      name: "Dr. Sarah Johnson (Cardiologist)",
      description:
        "Heart health is Dr. Wong's passion, and her approach to cardiology integrates cutting-edge technology with compassionate care. She's a respected voice in the prevention of heart disease and a trusted partner to her patients on their journey to wellness.",
      image: "https://api.builder.io/api/v1/image/assets/TEMP/352463d597146b7f06480d25d88f59a290351886?width=314",
      badge: "https://api.builder.io/api/v1/image/assets/TEMP/f14066faab17fa6f98094b25501d103fa88b9665?width=314",
      bgColor: "bg-blue-600",
    },
    {
      name: "Dr. Mark Lee (Dermatologist)",
      description:
        "Dr. Lee is a visionary in dermatology, advancing treatments for skin health with a gentle, holistic approach. His dedication to clinical excellence and patient education has made him a leader in dermatological care. He's known for his precision and commitment to patient-centered care.",
      image: "https://api.builder.io/api/v1/image/assets/TEMP/d315fa24904f4a5cf18b849654432fe056a635ec?width=329",
      badge: "https://api.builder.io/api/v1/image/assets/TEMP/946917053c33d693f544debb766904ca15e01a76?width=147",
      bgColor: "bg-blue-500",
    },
  ];

  return (
    <section className="bg-white py-16 md:py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12 md:mb-20">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Masters of Medicine: Meet our team of specialists
          </h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Our team of specialists is at the forefront of medical innovation. Each
            specialist brings a unique blend of expertise, empathy, and experience to
            ensure that your health is in the best hands:
          </p>
        </div>

        {/* Specialists Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12">
          {specialists.map((specialist, idx) => (
            <div
              key={idx}
              className={`${specialist.bgColor} rounded-3xl p-8 md:p-12 text-white relative overflow-hidden group hover:shadow-2xl transition`}
            >
              {/* Background Blur */}
              <div className="absolute inset-0 bg-gradient-to-br from-blue-600 to-blue-700 opacity-90"></div>

              {/* Content */}
              <div className="relative z-10 space-y-4">
                <h3 className="text-2xl md:text-3xl font-bold">{specialist.name}</h3>
                <p className="text-blue-100 text-sm leading-relaxed">
                  {specialist.description}
                </p>
                <button className="inline-flex items-center gap-2 text-white font-bold text-sm hover:underline mt-4">
                  <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M2 3a1 1 0 011-1h2.153a1 1 0 01.986.836l.74 4.435a1 1 0 01-.54 1.06l-1.548.773c.058.3.233.609.521.917 1.5 1.5 4.546 4.546 6.046 6.046.308.288.617.463.917.521l.773-1.548a1 1 0 011.06-.54l4.435.74a1 1 0 01.836.986v2.153a1 1 0 01-1 1h-2C7.82 19 2 13.18 2 6V3z" />
                  </svg>
                  Book appointment
                </button>
              </div>

              {/* Doctor Image */}
              <div className="absolute bottom-0 right-0 w-1/2 h-full">
                <img
                  src={specialist.image}
                  alt={specialist.name}
                  className="w-full h-full object-cover"
                />
                {specialist.badge && (
                  <img
                    src={specialist.badge}
                    alt="Badge"
                    className="absolute bottom-0 left-0 w-1/3 h-auto"
                  />
                )}
              </div>
            </div>
          ))}
        </div>

        {/* Feature Banner */}
        <div className="mt-16 md:mt-24 flex items-center gap-4 justify-center md:justify-start bg-gradient-to-r from-blue-50 to-white rounded-2xl border border-blue-200 p-6">
          <svg className="w-6 h-6 text-healnet-primary flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
            <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
          </svg>
          <span className="text-sm font-bold text-healnet-dark-blue">
            Best Certified Team of Specialists
          </span>
        </div>
      </div>
    </section>
  );
}
