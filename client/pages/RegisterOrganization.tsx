import { useState } from "react";
import { CheckCircle } from "lucide-react";

export default function RegisterOrganization() {
  const [formData, setFormData] = useState({
    organizationName: "",
    address: "",
    headOfOrganization: "",
    phoneNumber: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log("Form submitted:", formData);
  };

  return (
    <div className="min-h-screen">
      <div className="relative bg-blood-gradient py-20">
        <div className="max-w-[1440px] mx-auto px-16">
          <h1 className="font-roboto text-4xl font-medium text-white">
            Register As Organization
          </h1>
        </div>
      </div>

      <div className="max-w-[1440px] mx-auto px-8 -mt-12">
        <div className="bg-white rounded-lg shadow-2xl p-16">
          <form onSubmit={handleSubmit} className="space-y-8 max-w-4xl">
            {/* Organization Name */}
            <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
              <label className="md:col-span-4 font-roboto text-2xl text-gray-600">
                Organization Name
              </label>
              <input
                type="text"
                placeholder="Name"
                className="md:col-span-8 px-6 py-4 border border-gray-300 rounded-lg text-2xl placeholder-gray-400"
                value={formData.organizationName}
                onChange={(e) =>
                  setFormData({ ...formData, organizationName: e.target.value })
                }
              />
            </div>

            {/* Address */}
            <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-start">
              <label className="md:col-span-4 font-roboto text-2xl text-gray-600 pt-4">
                Address
              </label>
              <textarea
                placeholder="Type Here"
                rows={10}
                className="md:col-span-8 px-6 py-4 border border-gray-300 rounded-lg text-2xl placeholder-gray-400"
                value={formData.address}
                onChange={(e) => setFormData({ ...formData, address: e.target.value })}
              />
            </div>

            {/* Head of Organization */}
            <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
              <label className="md:col-span-4 font-roboto text-2xl text-gray-600">
                Head of Organization
              </label>
              <input
                type="text"
                placeholder="Name"
                className="md:col-span-8 px-6 py-4 border border-gray-300 rounded-lg text-2xl placeholder-gray-400"
                value={formData.headOfOrganization}
                onChange={(e) =>
                  setFormData({ ...formData, headOfOrganization: e.target.value })
                }
              />
            </div>

            {/* Phone Number */}
            <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
              <label className="md:col-span-4 font-roboto text-2xl text-gray-600">
                Phone Number
              </label>
              <input
                type="tel"
                placeholder="Number"
                className="md:col-span-8 px-6 py-4 border border-gray-300 rounded-lg text-2xl placeholder-gray-400"
                value={formData.phoneNumber}
                onChange={(e) => setFormData({ ...formData, phoneNumber: e.target.value })}
              />
            </div>

            {/* Submit Button */}
            <div className="flex justify-end pt-8">
              <button
                type="submit"
                className="bg-black hover:bg-gray-900 text-white px-12 py-6 rounded-lg font-roboto text-2xl font-black flex items-center gap-4 shadow-xl transition-colors"
              >
                Submit
                <CheckCircle className="w-10 h-10" />
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}
