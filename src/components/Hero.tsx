import { Calendar } from 'lucide-react';

export default function Hero() {
  const scrollToBooking = () => {
    const element = document.getElementById('booking');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="home" className="relative min-h-screen flex items-center pt-20">
      <div className="absolute inset-0 bg-gradient-to-br from-teal-50 via-blue-50 to-white"></div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 grid md:grid-cols-2 gap-12 items-center">
        <div className="space-y-8 animate-fade-in">
          <div className="inline-block">
            <span className="bg-teal-100 text-teal-700 px-4 py-2 rounded-full text-sm font-medium">
              Your Trusted Dental Care Partner
            </span>
          </div>

          <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold text-gray-900 leading-tight">
            Bright Smiles
            <span className="block bg-gradient-to-r from-teal-600 to-blue-600 bg-clip-text text-transparent">
              Start Here
            </span>
          </h1>

          <p className="text-xl text-gray-600 leading-relaxed">
            Trusted dental care for a healthier, more confident smile.
          </p>

          <div className="flex flex-col sm:flex-row gap-4">
            <button
              onClick={scrollToBooking}
              className="bg-gradient-to-r from-teal-500 to-blue-500 text-white px-8 py-4 rounded-full hover:shadow-xl transform hover:scale-105 transition-all duration-300 font-semibold flex items-center justify-center space-x-2 text-lg"
            >
              <Calendar size={22} />
              <span>Book Appointment</span>
            </button>
            <button
              onClick={() => document.getElementById('services')?.scrollIntoView({ behavior: 'smooth' })}
              className="border-2 border-teal-500 text-teal-600 px-8 py-4 rounded-full hover:bg-teal-50 transition-all duration-300 font-semibold text-lg"
            >
              Our Services
            </button>
          </div>

          <div className="flex items-center space-x-8 pt-8">
            <div>
              <p className="text-3xl font-bold text-gray-900">15+</p>
              <p className="text-gray-600">Years Experience</p>
            </div>
            <div className="h-12 w-px bg-gray-300"></div>
            <div>
              <p className="text-3xl font-bold text-gray-900">5000+</p>
              <p className="text-gray-600">Happy Patients</p>
            </div>
            <div className="h-12 w-px bg-gray-300"></div>
            <div>
              <p className="text-3xl font-bold text-gray-900">98%</p>
              <p className="text-gray-600">Satisfaction Rate</p>
            </div>
          </div>
        </div>

        <div className="relative hidden md:block">
          <div className="relative rounded-3xl overflow-hidden shadow-2xl transform hover:scale-105 transition-transform duration-500">
            <div className="aspect-[4/5] bg-gradient-to-br from-teal-200 to-blue-200 flex items-center justify-center">
              <div className="text-center text-gray-600">
                <svg className="w-32 h-32 mx-auto mb-4 text-teal-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M14.828 14.828a4 4 0 01-5.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                <p className="text-lg font-medium">Professional Dental Care</p>
              </div>
            </div>
          </div>
          <div className="absolute -bottom-6 -right-6 w-32 h-32 bg-gradient-to-br from-blue-400 to-teal-400 rounded-full opacity-20 blur-2xl"></div>
          <div className="absolute -top-6 -left-6 w-32 h-32 bg-gradient-to-br from-teal-400 to-blue-400 rounded-full opacity-20 blur-2xl"></div>
        </div>
      </div>
    </section>
  );
}
