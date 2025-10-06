import { useState, useEffect } from 'react';
import { Star, ChevronLeft, ChevronRight, Quote } from 'lucide-react';

const testimonials = [
  {
    name: 'Emily Rodriguez',
    text: 'The best dental experience I\'ve ever had. The staff is caring and professional.',
    rating: 5,
  },
  {
    name: 'Michael Chen',
    text: 'I was nervous, but the dentist made me feel completely at ease.',
    rating: 5,
  },
  {
    name: 'Sarah Thompson',
    text: 'My teeth look amazing after whitening. Highly recommend!',
    rating: 5,
  },
];

export default function Testimonials() {
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % testimonials.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  const next = () => {
    setCurrentIndex((prev) => (prev + 1) % testimonials.length);
  };

  const prev = () => {
    setCurrentIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  };

  return (
    <section className="py-24 bg-gradient-to-br from-teal-500 to-blue-500 relative overflow-hidden">
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-0 left-0 w-96 h-96 bg-white rounded-full blur-3xl"></div>
        <div className="absolute bottom-0 right-0 w-96 h-96 bg-white rounded-full blur-3xl"></div>
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <span className="text-teal-100 font-semibold text-sm uppercase tracking-wider">Testimonials</span>
          <h2 className="text-4xl md:text-5xl font-bold text-white mt-3 mb-6">
            What Our Patients Say
          </h2>
          <p className="text-xl text-teal-50 max-w-2xl mx-auto">
            Real experiences from real patients
          </p>
        </div>

        <div className="max-w-4xl mx-auto">
          <div className="bg-white rounded-3xl shadow-2xl p-8 md:p-12 relative">
            <Quote className="absolute top-8 left-8 text-teal-200" size={48} />

            <div className="relative z-10 text-center space-y-6">
              <div className="flex justify-center space-x-1 mb-6">
                {[...Array(testimonials[currentIndex].rating)].map((_, i) => (
                  <Star key={i} className="text-yellow-400 fill-current" size={28} />
                ))}
              </div>

              <p className="text-2xl text-gray-700 leading-relaxed italic">
                "{testimonials[currentIndex].text}"
              </p>

              <div className="pt-6">
                <p className="text-xl font-bold text-gray-900">{testimonials[currentIndex].name}</p>
                <p className="text-teal-600 font-medium">Verified Patient</p>
              </div>

              <div className="flex justify-center items-center space-x-4 pt-8">
                <button
                  onClick={prev}
                  className="w-12 h-12 bg-teal-100 rounded-full flex items-center justify-center hover:bg-teal-500 hover:text-white transition-all duration-300"
                >
                  <ChevronLeft size={24} />
                </button>

                <div className="flex space-x-2">
                  {testimonials.map((_, index) => (
                    <button
                      key={index}
                      onClick={() => setCurrentIndex(index)}
                      className={`h-2 rounded-full transition-all duration-300 ${
                        index === currentIndex ? 'w-8 bg-teal-500' : 'w-2 bg-gray-300'
                      }`}
                    />
                  ))}
                </div>

                <button
                  onClick={next}
                  className="w-12 h-12 bg-teal-100 rounded-full flex items-center justify-center hover:bg-teal-500 hover:text-white transition-all duration-300"
                >
                  <ChevronRight size={24} />
                </button>
              </div>
            </div>
          </div>
        </div>

        <div className="grid md:grid-cols-3 gap-8 mt-16 max-w-4xl mx-auto">
          <div className="text-center text-white">
            <p className="text-4xl font-bold mb-2">98%</p>
            <p className="text-teal-100">Satisfaction Rate</p>
          </div>
          <div className="text-center text-white">
            <p className="text-4xl font-bold mb-2">5000+</p>
            <p className="text-teal-100">Happy Patients</p>
          </div>
          <div className="text-center text-white">
            <p className="text-4xl font-bold mb-2">4.9/5</p>
            <p className="text-teal-100">Average Rating</p>
          </div>
        </div>
      </div>
    </section>
  );
}
