import { useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';

const transformations = [
  { id: 1, title: 'Teeth Whitening Transformation', category: 'Whitening' },
  { id: 2, title: 'Smile Makeover with Veneers', category: 'Cosmetic' },
  { id: 3, title: 'Orthodontic Treatment Results', category: 'Orthodontics' },
  { id: 4, title: 'Dental Implant Restoration', category: 'Implants' },
  { id: 5, title: 'Complete Smile Restoration', category: 'Full Treatment' },
];

export default function Gallery() {
  const [currentIndex, setCurrentIndex] = useState(0);

  const next = () => {
    setCurrentIndex((prev) => (prev + 1) % transformations.length);
  };

  const prev = () => {
    setCurrentIndex((prev) => (prev - 1 + transformations.length) % transformations.length);
  };

  return (
    <section id="gallery" className="py-24 bg-gradient-to-b from-gray-50 to-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <span className="text-teal-600 font-semibold text-sm uppercase tracking-wider">Results That Speak</span>
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mt-3 mb-6">
            Smile Transformations
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            See the life-changing results we've achieved for our patients
          </p>
        </div>

        <div className="relative max-w-5xl mx-auto">
          <div className="relative bg-white rounded-3xl shadow-2xl overflow-hidden">
            <div className="grid md:grid-cols-2 gap-8 p-8">
              <div className="space-y-4">
                <div className="bg-gray-100 text-gray-500 font-semibold text-sm px-3 py-1 rounded-full inline-block">
                  Before
                </div>
                <div className="aspect-[4/3] bg-gradient-to-br from-gray-200 to-gray-300 rounded-2xl flex items-center justify-center">
                  <svg className="w-20 h-20 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                  </svg>
                </div>
              </div>

              <div className="space-y-4">
                <div className="bg-gradient-to-r from-teal-500 to-blue-500 text-white font-semibold text-sm px-3 py-1 rounded-full inline-block">
                  After
                </div>
                <div className="aspect-[4/3] bg-gradient-to-br from-teal-100 to-blue-100 rounded-2xl flex items-center justify-center">
                  <svg className="w-20 h-20 text-teal-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M14.828 14.828a4 4 0 01-5.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
              </div>
            </div>

            <div className="bg-gradient-to-br from-teal-50 to-blue-50 p-8 border-t border-gray-100">
              <div className="flex items-center justify-between mb-4">
                <div>
                  <h3 className="text-2xl font-bold text-gray-900">{transformations[currentIndex].title}</h3>
                  <p className="text-teal-600 font-medium">{transformations[currentIndex].category}</p>
                </div>
                <div className="flex items-center space-x-2">
                  <button
                    onClick={prev}
                    className="w-12 h-12 bg-white rounded-full flex items-center justify-center hover:bg-teal-500 hover:text-white transition-all duration-300 shadow-md"
                  >
                    <ChevronLeft size={24} />
                  </button>
                  <button
                    onClick={next}
                    className="w-12 h-12 bg-white rounded-full flex items-center justify-center hover:bg-teal-500 hover:text-white transition-all duration-300 shadow-md"
                  >
                    <ChevronRight size={24} />
                  </button>
                </div>
              </div>
              <div className="flex justify-center space-x-2">
                {transformations.map((_, index) => (
                  <button
                    key={index}
                    onClick={() => setCurrentIndex(index)}
                    className={`h-2 rounded-full transition-all duration-300 ${
                      index === currentIndex ? 'w-8 bg-teal-500' : 'w-2 bg-gray-300'
                    }`}
                  />
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
