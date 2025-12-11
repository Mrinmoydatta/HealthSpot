// client/pages/FindBlood.tsx
import { Link } from "react-router-dom";
import { Edit,FileCheck, Droplet } from "lucide-react";
import { Color } from "three/src/Three.Core.js";

export default function FindBlood() {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative min-h-[600px] lg:min-h-[800px] overflow-hidden">
        <div className="absolute inset-0 bg-blood-gradient">
          <svg
            className="absolute left-0 top-0 h-full w-auto"
            viewBox="0 0 946 968"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            preserveAspectRatio="xMinYMin slice"
          >
            <path
              d="M897 811.5C731.274 699.342 302.232 960 22.5 960C-257.232 960 -484 733.232 -484 453.5C-484 173.768 -257.232 -53 22.5 -53C302.232 -53 1144.5 979 897 811.5Z"
              fill="url(#paint0_linear)"
            />
            <defs>
              <linearGradient
                id="paint0_linear"
                x1="-169.5"
                y1="26.9997"
                x2="330.5"
                y2="874.999"
                gradientUnits="userSpaceOnUse"
              >
                <stop offset="0.221679" stopColor="#B32346" />
                <stop offset="0.66922" stopColor="#6A0B37" />
              </linearGradient>
            </defs>
          </svg>
        </div>

        <div className="relative max-w-[1440px] mx-auto px-16 pt-32 pb-16">
          <div className="flex justify-end items-center min-h-[500px]">
            <div className="max-w-xl text-right">
              <h1 className="font-roboto text-5xl lg:text-6xl font-bold text-blood-dark leading-tight mb-6">
                Save Life Donate
                <br />
                <p style={{color: "maroon"}}>Blood</p>
              </h1>
              <p className="font-roboto text-sm text-black leading-relaxed mb-8">
                Millions are in need of safe blood every year.
                Your donation can support patients during emergencies, surgeries, and treatments.
                Together, we can save more lives.
              </p>
              <Link
                to="/find-blood"
                className="inline-block bg-black text-white px-12 py-5 rounded-2xl font-roboto text-3xl font-black shadow-xl hover:bg-gray-900 transition-colors"
              >
                Get Blood Now
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Our Mission */}
      <section className="max-w-[1440px] mx-auto px-16 py-16">
        <div className="bg-white rounded-lg shadow-xl p-12">
          <h2 className="font-roboto text-4xl font-bold mb-6">Our Mission</h2>
          <p className="font-roboto text-lg text-blood-dark leading-relaxed tracking-wide">
            Our mission is to create a reliable, safe, and compassionate blood donation ecosystem that saves lives every day. We strive to ensure that no patient suffers due to the unavailability of blood by building a strong network of voluntary donors, healthcare partners, and community organizations. Through awareness programs, regular donation drives, and transparent practices, we promote the importance of consistent blood donation. We are committed to using advanced screening and storage methods to maintain the highest standards of safety and quality. Our mission is to inspire hope, support medical needs, and make life-saving blood accessible to everyone in need.
          </p>
        </div>
      </section>

      {/* Our Collaborators */}
      <section className="max-w-[1440px] mx-auto px-16 py-16">
        <h2 className="font-manrope text-4xl font-bold mb-12">Our Collaborators</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
          {["NCC", "NSS", "YMCA"].map((org) => (
            <div
              key={org}
              className="bg-white rounded-lg shadow-xl h-80 flex items-center justify-center"
            >
              <h3 className="font-roboto text-5xl font-bold text-gray-300">{org}</h3>
            </div>
          ))}
        </div>
        <div className="flex justify-center gap-4">
          <div className="w-2 h-2 rounded-full bg-gray-300"></div>
          <div className="w-2 h-2 rounded-full bg-black"></div>
          <div className="w-2 h-2 rounded-full bg-gray-300"></div>
        </div>
      </section>

      {/* How to Get Blood */}
      <section className="max-w-[1440px] mx-auto px-16 py-16">
        <h2 className="font-manrope text-4xl font-bold mb-16">How to get Blood?</h2>

        <div className="relative">
          <div className="flex justify-center mb-16">
            <svg width="620" height="413" viewBox="0 0 620 413" fill="none" className="w-full max-w-2xl">
              <path d="M310 200 Q 250 100, 190 150 Q 130 200, 190 280 L 310 400 L 430 280 Q 490 200, 430 150 Q 370 100, 310 200 Z" fill="#8B1538" opacity="0.8"/>
              <path d="M 50 300 L 150 300 L 180 250 L 210 350 L 240 280 L 270 300 L 570 300" stroke="#8B1538" strokeWidth="4" fill="none"/>
            </svg>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-16 relative">
            {/* Step 1 */}
            <div className="relative">
              <div className="absolute -top-8 left-8 w-32 h-32 rounded-full bg-white shadow-xl flex items-center justify-center border-8 border-black">
                <span className="font-manrope text-6xl font-bold drop-shadow-lg">1</span>
              </div>
              <div className="bg-white rounded-full shadow-2xl p-12 pt-24">
                <div className="flex justify-center mb-6">
                  <Edit className="w-24 h-24" />
                </div>
                <p className="text-center font-manrope text-lg text-gray-600">
                  <p style={{color: "#363636", fontSize:"20px",fontWeight: "bold"}}>Submit a Request</p> <br />
Fill out the online blood request form or contact our helpline. Provide patient details such as blood group, hospital name, and urgency level so we can process your request quickly.
                </p>
              </div>
            </div>

            {/* Step 2 */}
            <div className="relative mt-24">
              <div className="absolute -top-8 left-8 w-32 h-32 rounded-full bg-white shadow-xl flex items-center justify-center border-8 border-black">
                <span className="font-manrope text-6xl font-bold drop-shadow-lg">2</span>
              </div>
              <div className="bg-white rounded-full shadow-2xl p-12 pt-24">
                <div className="flex justify-center mb-6">
                  <FileCheck className="w-24 h-24" />
                </div>
                <p className="text-center font-manrope text-lg text-gray-600">
                  <p style={{color: "#363636", fontSize:"20px", fontWeight:"bold"}}>Verification & Availability Check</p> <br />
Our team verifies the request and checks the availability of the required blood type. If needed, we coordinate with partner blood banks to ensure timely access.
                </p>
              </div>
            </div>

            {/* Step 3 */}
            <div className="relative">
              <div className="absolute -top-8 left-8 w-32 h-32 rounded-full bg-white shadow-xl flex items-center justify-center border-8 border-black">
                <span className="font-manrope text-6xl font-bold drop-shadow-lg">3</span>
              </div>
              <div className="bg-white rounded-full shadow-2xl p-12 pt-24">
                <div className="flex justify-center mb-6">
                  <Droplet className="w-24 h-24" />
                </div>
                <p className="text-center font-manrope text-lg text-gray-600">
                 <p style={{color: "#363636", fontSize:"20px", fontWeight:"bold"}}>Collect or Receive Blood</p> <br/>
Once confirmed, you can collect the blood from our center or have it delivered to the hospital, based on service availability. We ensure safe, screened, and ready-to-use blood for every patient.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
