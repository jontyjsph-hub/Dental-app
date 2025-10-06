import { Phone, Mail, MapPin, Clock, Shield, CreditCard } from 'lucide-react';

export default function Contact() {
  return (
    <section id="contact" className="py-24 bg-gradient-to-b from-gray-50 to-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <span className="text-teal-600 font-semibold text-sm uppercase tracking-wider">Contact Us</span>
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mt-3 mb-6">
            Get in Touch
          </h2>
          <p className="text-xl text-gray-600">
            We're here to answer your questions and care for your smile.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12">
          <div className="space-y-8">
            <div className="bg-white rounded-2xl p-6 shadow-lg hover:shadow-xl transition-shadow duration-300 flex items-start space-x-4">
              <div className="w-14 h-14 bg-gradient-to-br from-teal-500 to-blue-500 rounded-xl flex items-center justify-center flex-shrink-0">
                <Phone className="text-white" size={24} />
              </div>
              <div>
                <h3 className="font-semibold text-gray-900 mb-2 text-lg">Phone</h3>
                <p className="text-gray-600">Call us for immediate assistance</p>
                <a href="tel:+15551234567" className="text-teal-600 font-semibold hover:text-teal-700 transition-colors">
                  (555) 123-4567
                </a>
              </div>
            </div>

            <div className="bg-white rounded-2xl p-6 shadow-lg hover:shadow-xl transition-shadow duration-300 flex items-start space-x-4">
              <div className="w-14 h-14 bg-gradient-to-br from-blue-500 to-teal-500 rounded-xl flex items-center justify-center flex-shrink-0">
                <Mail className="text-white" size={24} />
              </div>
              <div>
                <h3 className="font-semibold text-gray-900 mb-2 text-lg">Email</h3>
                <p className="text-gray-600">Send us your questions</p>
                <a href="mailto:info@dentacare.com" className="text-teal-600 font-semibold hover:text-teal-700 transition-colors">
                  info@dentacare.com
                </a>
              </div>
            </div>

            <div className="bg-white rounded-2xl p-6 shadow-lg hover:shadow-xl transition-shadow duration-300 flex items-start space-x-4">
              <div className="w-14 h-14 bg-gradient-to-br from-teal-500 to-blue-500 rounded-xl flex items-center justify-center flex-shrink-0">
                <MapPin className="text-white" size={24} />
              </div>
              <div>
                <h3 className="font-semibold text-gray-900 mb-2 text-lg">Address</h3>
                <p className="text-gray-600">Visit our modern clinic</p>
                <p className="text-teal-600 font-semibold">
                  123 Dental Street, Suite 100<br />
                  San Francisco, CA 94102
                </p>
              </div>
            </div>

            <div className="bg-white rounded-2xl p-6 shadow-lg hover:shadow-xl transition-shadow duration-300 flex items-start space-x-4">
              <div className="w-14 h-14 bg-gradient-to-br from-blue-500 to-teal-500 rounded-xl flex items-center justify-center flex-shrink-0">
                <Clock className="text-white" size={24} />
              </div>
              <div>
                <h3 className="font-semibold text-gray-900 mb-2 text-lg">Office Hours</h3>
                <div className="text-gray-600 space-y-1">
                  <p>Monday - Friday: 8:00 AM - 6:00 PM</p>
                  <p>Saturday: 9:00 AM - 3:00 PM</p>
                  <p>Sunday: Closed</p>
                </div>
              </div>
            </div>
          </div>

          <div>
            <div className="bg-gradient-to-br from-gray-100 to-gray-200 rounded-3xl overflow-hidden shadow-xl h-[500px] flex items-center justify-center">
              <div className="text-center text-gray-500">
                <MapPin size={64} className="mx-auto mb-4" />
                <p className="text-lg font-medium">Interactive Map</p>
                <p className="text-sm">123 Dental Street, San Francisco, CA</p>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-16 bg-white rounded-3xl p-8 md:p-12 shadow-xl">
          <h3 className="text-2xl font-bold text-gray-900 mb-8 text-center">We Accept</h3>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="flex items-center justify-center space-x-3 bg-gradient-to-br from-teal-50 to-blue-50 p-6 rounded-2xl">
              <Shield className="text-teal-600" size={32} />
              <div>
                <p className="font-semibold text-gray-900">Certified & Insured</p>
                <p className="text-sm text-gray-600">Licensed professionals</p>
              </div>
            </div>
            <div className="flex items-center justify-center space-x-3 bg-gradient-to-br from-blue-50 to-teal-50 p-6 rounded-2xl">
              <CreditCard className="text-blue-600" size={32} />
              <div>
                <p className="font-semibold text-gray-900">All Major Insurance</p>
                <p className="text-sm text-gray-600">Plus flexible payments</p>
              </div>
            </div>
            <div className="flex items-center justify-center space-x-3 bg-gradient-to-br from-teal-50 to-blue-50 p-6 rounded-2xl">
              <Phone className="text-teal-600" size={32} />
              <div>
                <p className="font-semibold text-gray-900">24/7 Emergency</p>
                <p className="text-sm text-gray-600">Urgent care available</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <footer className="mt-24 border-t border-gray-200 pt-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            <div className="flex items-center space-x-2">
              <div className="w-10 h-10 bg-gradient-to-br from-teal-400 to-blue-500 rounded-full flex items-center justify-center">
                <span className="text-white font-bold text-xl">D</span>
              </div>
              <span className="text-xl font-bold text-gray-800">DentaCare</span>
            </div>
            <p className="text-gray-600">© 2025 DentaCare. All rights reserved.</p>
            <div className="flex space-x-6">
              <a href="#" className="text-gray-600 hover:text-teal-600 transition-colors">Privacy Policy</a>
              <a href="#" className="text-gray-600 hover:text-teal-600 transition-colors">Terms of Service</a>
            </div>
          </div>
        </div>
      </footer>
    </section>
  );
}
