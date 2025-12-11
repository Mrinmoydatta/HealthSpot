export default function Testimonials() {
  const stats = [
    {
      number: "10,000+",
      label: "Successful Consultations",
    },
    {
      number: "2,500+",
      label: "Healthcare Professionals",
    },
    {
      number: "98%",
      label: "Patient Satisfaction Rate",
    },
    {
      number: "200+",
      label: "Top Specialists",
    },
  ];

  const testimonials = [
    {
      quote:
        '"After my knee surgery, the convenience of online consultations made my recovery smoother than I could have imagined."',
      author: "Linda A.",
      image: "https://api.builder.io/api/v1/image/assets/TEMP/6651f599e22c1fbd1f1f5629c0f62f1051142017?width=83",
    },
    {
      quote:
        '"Managing chronic conditions like diabetes requires a lot of vigilance, but the medicine refill system has simplified my life."',
      author: "Henry B.",
      image: "https://api.builder.io/api/v1/image/assets/TEMP/4b3e7f328e7eccc6d5d02dee5f57d04286131146?width=83",
    },
    {
      quote:
        '"The prescription refill system is a game-changer for managing my diabetes. It\'s really efficient and completely hassle-free."',
      author: "Joshua T.",
      image: "https://api.builder.io/api/v1/image/assets/TEMP/34b04ff8d53fa7ccda02aa79dd0e0a7040b2c604?width=83",
    },
    {
      quote:
        '"Finding a doctor who really understands all of my health needs has never been easier. This platform has changed my life."',
      author: "Samantha K.",
      image: "https://api.builder.io/api/v1/image/assets/TEMP/a73f6472a299da0a7f73ef9ed3c530e3752fafae?width=83",
    },
  ];

  return (
    <section className="bg-white py-16 md:py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12 md:mb-20">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Patient Testimonials: Hear from Those We've Cared For
          </h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Discover the difference we make through the voices of those we've served:
          </p>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6 mb-16 md:mb-24">
          {stats.map((stat, idx) => (
            <div
              key={idx}
              className="bg-gradient-to-br from-blue-50 to-healnet-lighter-bg rounded-2xl border border-blue-200 p-6 text-center"
            >
              <p className="text-2xl md:text-3xl font-bold text-healnet-dark-blue mb-2">
                {stat.number}
              </p>
              <p className="text-xs md:text-sm text-gray-700">{stat.label}</p>
            </div>
          ))}
        </div>

        {/* Testimonials Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {testimonials.map((testimonial, idx) => (
            <div
              key={idx}
              className="bg-gradient-to-br from-blue-50 to-white rounded-2xl border border-blue-300 p-6 flex gap-4"
            >
              <img
                src={testimonial.image}
                alt={testimonial.author}
                className="w-12 h-12 rounded-lg flex-shrink-0"
              />
              <div>
                <p className="text-sm text-gray-700 font-medium leading-relaxed mb-2">
                  {testimonial.quote}
                </p>
                <p className="text-sm font-bold text-gray-800">
                  {testimonial.author}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
