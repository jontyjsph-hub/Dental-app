import { useState } from 'react';
import { ChevronDown } from 'lucide-react';

const faqs = [
  {
    question: 'How often should I visit the dentist?',
    answer: 'Every 6 months for routine check-ups and professional cleanings. Regular visits help prevent dental issues and maintain optimal oral health.',
  },
  {
    question: 'Do dental treatments hurt?',
    answer: 'We ensure treatments are as comfortable and pain-free as possible. We use modern anesthetics and sedation options, and our gentle approach prioritizes your comfort throughout every procedure.',
  },
  {
    question: 'Do you offer emergency services?',
    answer: 'Yes, we provide emergency dental care for urgent needs. If you experience severe pain, trauma, or other dental emergencies, contact us immediately for same-day care.',
  },
  {
    question: 'What payment options do you accept?',
    answer: 'We accept most major insurance plans, credit cards, and offer flexible payment plans. Our team will work with you to find the best payment solution for your needs.',
  },
  {
    question: 'How long does teeth whitening last?',
    answer: 'Professional teeth whitening typically lasts 1-3 years, depending on your lifestyle and oral hygiene habits. Avoiding staining foods and maintaining good dental care helps extend results.',
  },
  {
    question: 'Are dental implants worth it?',
    answer: 'Yes, dental implants are a long-term solution for missing teeth. They look and function like natural teeth, help preserve jawbone health, and can last a lifetime with proper care.',
  },
];

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const toggle = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section className="py-24 bg-white">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <span className="text-teal-600 font-semibold text-sm uppercase tracking-wider">FAQ</span>
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mt-3 mb-6">
            Frequently Asked Questions
          </h2>
          <p className="text-xl text-gray-600">
            Got questions? We've got answers.
          </p>
        </div>

        <div className="space-y-4">
          {faqs.map((faq, index) => (
            <div
              key={index}
              className="bg-gradient-to-br from-gray-50 to-white border-2 border-gray-100 rounded-2xl overflow-hidden transition-all duration-300 hover:shadow-lg"
            >
              <button
                onClick={() => toggle(index)}
                className="w-full px-8 py-6 flex items-center justify-between text-left"
              >
                <span className="text-lg font-semibold text-gray-900 pr-8">{faq.question}</span>
                <ChevronDown
                  className={`text-teal-500 flex-shrink-0 transition-transform duration-300 ${
                    openIndex === index ? 'rotate-180' : ''
                  }`}
                  size={24}
                />
              </button>
              <div
                className={`overflow-hidden transition-all duration-300 ${
                  openIndex === index ? 'max-h-96' : 'max-h-0'
                }`}
              >
                <div className="px-8 pb-6 pt-2 text-gray-600 leading-relaxed">
                  {faq.answer}
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-16 text-center bg-gradient-to-br from-teal-50 to-blue-50 rounded-3xl p-8">
          <h3 className="text-2xl font-bold text-gray-900 mb-3">Still have questions?</h3>
          <p className="text-gray-600 mb-6">Our friendly team is here to help!</p>
          <button
            onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
            className="bg-gradient-to-r from-teal-500 to-blue-500 text-white px-8 py-3 rounded-full hover:shadow-lg transform hover:scale-105 transition-all duration-300 font-semibold"
          >
            Contact Us
          </button>
        </div>
      </div>
    </section>
  );
}
