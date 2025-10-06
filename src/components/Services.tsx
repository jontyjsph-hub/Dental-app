import { Smile, Sparkles, Ruler, Drill, Zap } from 'lucide-react';

const services = [
  {
    icon: Smile,
    title: 'General Dentistry',
    description: 'Routine check-ups and preventive care.',
    color: 'from-teal-400 to-teal-500',
  },
  {
    icon: Sparkles,
    title: 'Cosmetic Dentistry',
    description: 'Enhance your smile with veneers, bonding, and more.',
    color: 'from-blue-400 to-blue-500',
  },
  {
    icon: Ruler,
    title: 'Orthodontics',
    description: 'Braces and aligners for perfectly aligned teeth.',
    color: 'from-teal-500 to-blue-500',
  },
  {
    icon: Drill,
    title: 'Dental Implants',
    description: 'Natural-looking solutions for missing teeth.',
    color: 'from-blue-500 to-teal-500',
  },
  {
    icon: Zap,
    title: 'Teeth Whitening',
    description: 'Professional whitening for a bright, confident smile.',
    color: 'from-teal-400 to-blue-400',
  },
];

export default function Services() {
  return (
    <section id="services" className="py-24 bg-gradient-to-b from-white to-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <span className="text-teal-600 font-semibold text-sm uppercase tracking-wider">Our Services</span>
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mt-3 mb-6">
            Our Dental Services
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Comprehensive dental care tailored to your needs
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => {
            const Icon = service.icon;
            return (
              <div
                key={index}
                className="group bg-white rounded-3xl p-8 shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2"
              >
                <div className={`w-16 h-16 bg-gradient-to-br ${service.color} rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300`}>
                  <Icon className="text-white" size={32} />
                </div>
                <h3 className="text-2xl font-bold text-gray-900 mb-3">{service.title}</h3>
                <p className="text-gray-600 leading-relaxed">{service.description}</p>
              </div>
            );
          })}
        </div>

        <div className="mt-16 bg-gradient-to-r from-teal-500 to-blue-500 rounded-3xl p-12 text-center text-white">
          <h3 className="text-3xl font-bold mb-4">Not Sure Which Service You Need?</h3>
          <p className="text-lg mb-8 opacity-90">Schedule a consultation and we'll help you find the perfect treatment plan.</p>
          <button
            onClick={() => document.getElementById('booking')?.scrollIntoView({ behavior: 'smooth' })}
            className="bg-white text-teal-600 px-8 py-4 rounded-full hover:shadow-xl transform hover:scale-105 transition-all duration-300 font-semibold"
          >
            Schedule Consultation
          </button>
        </div>
      </div>
    </section>
  );
}
