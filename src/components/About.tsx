import { Award, Heart, Shield, Users } from 'lucide-react';

export default function About() {
  return (
    <section id="about" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-2 gap-16 items-center">
          <div className="relative">
            <div className="relative rounded-3xl overflow-hidden shadow-xl">
              <div className="aspect-[4/5] bg-gradient-to-br from-blue-100 to-teal-100 flex items-center justify-center">
                <div className="text-center text-gray-600">
                  <svg className="w-40 h-40 mx-auto mb-4 text-teal-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                  </svg>
                  <p className="text-lg font-medium">Dr. Sarah Johnson</p>
                  <p className="text-sm">DDS, Cosmetic Dentistry</p>
                </div>
              </div>
            </div>
            <div className="absolute -bottom-8 -right-8 w-40 h-40 bg-gradient-to-br from-teal-400 to-blue-400 rounded-full opacity-10 blur-3xl"></div>
          </div>

          <div className="space-y-8">
            <div>
              <span className="text-teal-600 font-semibold text-sm uppercase tracking-wider">About Us</span>
              <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mt-3 mb-6">
                Meet Your Dentist
              </h2>
              <p className="text-lg text-gray-600 leading-relaxed">
                With years of experience and a gentle approach, we provide personalized dental care to make every visit stress-free. From routine check-ups to advanced treatments, our focus is always on your comfort and smile.
              </p>
            </div>

            <div className="grid grid-cols-2 gap-6">
              <div className="bg-gradient-to-br from-teal-50 to-blue-50 p-6 rounded-2xl">
                <div className="w-12 h-12 bg-teal-500 rounded-full flex items-center justify-center mb-4">
                  <Award className="text-white" size={24} />
                </div>
                <h3 className="font-semibold text-gray-900 mb-2">Certified Excellence</h3>
                <p className="text-sm text-gray-600">Board-certified professionals</p>
              </div>

              <div className="bg-gradient-to-br from-blue-50 to-teal-50 p-6 rounded-2xl">
                <div className="w-12 h-12 bg-blue-500 rounded-full flex items-center justify-center mb-4">
                  <Heart className="text-white" size={24} />
                </div>
                <h3 className="font-semibold text-gray-900 mb-2">Patient-Centered</h3>
                <p className="text-sm text-gray-600">Your comfort is our priority</p>
              </div>

              <div className="bg-gradient-to-br from-blue-50 to-teal-50 p-6 rounded-2xl">
                <div className="w-12 h-12 bg-blue-500 rounded-full flex items-center justify-center mb-4">
                  <Shield className="text-white" size={24} />
                </div>
                <h3 className="font-semibold text-gray-900 mb-2">Safety First</h3>
                <p className="text-sm text-gray-600">Highest hygiene standards</p>
              </div>

              <div className="bg-gradient-to-br from-teal-50 to-blue-50 p-6 rounded-2xl">
                <div className="w-12 h-12 bg-teal-500 rounded-full flex items-center justify-center mb-4">
                  <Users className="text-white" size={24} />
                </div>
                <h3 className="font-semibold text-gray-900 mb-2">Family Care</h3>
                <p className="text-sm text-gray-600">All ages welcome</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
