export default function About() {
  return (
    <div className="min-h-screen py-24">
      <div className="max-w-[1440px] mx-auto px-16">
        <div className="space-y-12">
          <h1 className="font-roboto text-5xl font-bold">About Us</h1>

          <div className="bg-white rounded-lg shadow-xl p-12">
            <h2 className="font-roboto text-3xl font-bold mb-6">Our Mission</h2>
            <p className="font-roboto text-lg text-gray-700 leading-relaxed">
              Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem
              Ipsum has been the industry's standard dummy text ever since the 1500s, when an
              unknown printer took a galley of type and scrambled it to make a type specimen book.
              It has survived not only five centuries, but also the leap into electronic
              typesetting, remaining essentially unchanged.
            </p>
          </div>

          <div className="bg-white rounded-lg shadow-xl p-12">
            <h2 className="font-roboto text-3xl font-bold mb-6">Our Vision</h2>
            <p className="font-roboto text-lg text-gray-700 leading-relaxed">
              Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem
              Ipsum has been the industry's standard dummy text ever since the 1500s, when an
              unknown printer took a galley of type and scrambled it to make a type specimen book.
            </p>
          </div>

          <div className="bg-white rounded-lg shadow-xl p-12">
            <h2 className="font-roboto text-3xl font-bold mb-6">Our Team</h2>
            <p className="font-roboto text-lg text-gray-700 leading-relaxed">
              Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem
              Ipsum has been the industry's standard dummy text ever since the 1500s.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
