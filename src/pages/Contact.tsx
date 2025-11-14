// pages/Contact.jsx
import { MapPin, Mail, Globe, Phone } from 'lucide-react';

export default function Contact() {
  const locations = [
    {
      region: 'India',
      type: 'Engineering & Certification Hub',
      description: 'Large ODC capacity, specialized labs, and certification infrastructure. Our primary engineering center delivering scale and certification-grade excellence.',
      icon: MapPin,
      details: 'Engineering, Certification, and Development Center'
    },
    {
      region: 'Australia',
      type: 'Client Interface & Expansion Hub',
      description: 'Business interface for Asia-Pacific and Europe, enabling cultural alignment and strategic expansion. Direct client engagement and program management.',
      icon: Globe,
      details: 'Business Development and Client Relations'
    }
  ];

  return (
    <div className="bg-white">
      <section className="relative bg-gradient-to-br from-primary-50 to-white py-24 md:py-32">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-4xl mx-auto">
            <h1 className="text-4xl md:text-5xl font-bold text-secondary-900 mb-6">
              Contact Us
            </h1>
            <p className="text-lg md:text-xl text-secondary-700 leading-relaxed">
              Ready to accelerate your aerospace certification journey? Connect with our team
              to discuss how we can deliver audit-ready results for your program.
            </p>
          </div>
        </div>
      </section>

      <section className="py-16 md:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl md:text-4xl font-bold text-center text-secondary-900 mb-12">
            Our Global Presence
          </h2>
          <div className="grid md:grid-cols-2 gap-8 mb-12">
            {locations.map((location, index) => (
              <div
                key={index}
                className="bg-white border border-secondary-200 rounded-lg p-8 hover:shadow-lg transition-shadow"
              >
                <div className="flex items-start space-x-4 mb-4">
                  <div className="flex-shrink-0">
                    <div className="inline-flex items-center justify-center w-12 h-12 bg-primary-100 rounded-lg">
                      <location.icon className="h-6 w-6 text-primary-500" />
                    </div>
                  </div>
                  <div>
                    <h3 className="text-2xl font-bold text-secondary-900">{location.region}</h3>
                    <p className="text-primary-600 font-medium">{location.type}</p>
                  </div>
                </div>
                <p className="text-secondary-700 leading-relaxed mb-4">{location.description}</p>
                <div className="bg-primary-50 p-4 rounded-lg">
                  <p className="text-sm text-secondary-600">{location.details}</p>
                </div>
              </div>
            ))}
          </div>

          <div className="bg-primary-50 border border-primary-100 rounded-lg p-8 text-center">
            <h3 className="text-xl font-semibold text-secondary-900 mb-4">
              Europe Expansion Coming Soon
            </h3>
            <p className="text-secondary-700">
              We are planning to establish a European presence in 2025 to better serve our clients
              in the region with local support and engagement.
            </p>
          </div>
        </div>
      </section>

      <section className="py-16 md:py-24 bg-secondary-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-12">
            <div>
              <h2 className="text-3xl font-bold text-secondary-900 mb-8">Get in Touch</h2>
              <div className="space-y-6">
                <div className="flex items-start space-x-4">
                  <div className="flex-shrink-0">
                    <div className="inline-flex items-center justify-center w-10 h-10 bg-primary-100 rounded-lg">
                      <Mail className="h-5 w-5 text-primary-500" />
                    </div>
                  </div>
                  <div>
                    <h3 className="font-semibold text-secondary-900 mb-1">Email</h3>
                    <a
                      href="mailto:info@machglobaltech.com"
                      className="text-primary-600 hover:text-primary-700"
                    >
                      info@machglobaltech.com
                    </a>
                  </div>
                </div>

                <div className="flex items-start space-x-4">
                  <div className="flex-shrink-0">
                    <div className="inline-flex items-center justify-center w-10 h-10 bg-primary-100 rounded-lg">
                      <Globe className="h-5 w-5 text-primary-500" />
                    </div>
                  </div>
                  <div>
                    <h3 className="font-semibold text-secondary-900 mb-1">Website</h3>
                    <a
                      href="https://www.machglobaltech.com"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-primary-600 hover:text-primary-700"
                    >
                      www.machglobaltech.com
                    </a>
                  </div>
                </div>

                <div className="flex items-start space-x-4">
                  <div className="flex-shrink-0">
                    <div className="inline-flex items-center justify-center w-10 h-10 bg-primary-100 rounded-lg">
                      <Phone className="h-5 w-5 text-primary-500" />
                    </div>
                  </div>
                  <div>
                    <h3 className="font-semibold text-secondary-900 mb-1">Support</h3>
                    <p className="text-secondary-600">
                      Dedicated account managers available for all client programs
                    </p>
                  </div>
                </div>
              </div>

              <div className="mt-8 bg-white p-6 rounded-lg shadow-sm">
                <h3 className="font-semibold text-secondary-900 mb-3">What You Can Expect</h3>
                <ul className="space-y-2 text-secondary-700">
                  <li className="flex items-start space-x-2">
                    <span className="text-primary-500 mt-1">•</span>
                    <span>Response within 24 hours</span>
                  </li>
                  <li className="flex items-start space-x-2">
                    <span className="text-primary-500 mt-1">•</span>
                    <span>Direct connection to technical experts</span>
                  </li>
                  <li className="flex items-start space-x-2">
                    <span className="text-primary-500 mt-1">•</span>
                    <span>NDA-protected discussions</span>
                  </li>
                  <li className="flex items-start space-x-2">
                    <span className="text-primary-500 mt-1">•</span>
                    <span>Customized solutions aligned to your program</span>
                  </li>
                </ul>
              </div>
            </div>

            <div>
              <div className="bg-white rounded-lg shadow-md p-8">
                <h3 className="text-2xl font-bold text-secondary-900 mb-6">Send Us a Message</h3>
                <form className="space-y-6">
                  <div>
                    <label className="block text-sm font-medium text-secondary-700 mb-2">
                      Full Name *
                    </label>
                    <input
                      type="text"
                      required
                      className="w-full px-4 py-3 border border-secondary-300 rounded-md focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                      placeholder="John Doe"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-secondary-700 mb-2">
                      Email Address *
                    </label>
                    <input
                      type="email"
                      required
                      className="w-full px-4 py-3 border border-secondary-300 rounded-md focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                      placeholder="john@example.com"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-secondary-700 mb-2">
                      Company
                    </label>
                    <input
                      type="text"
                      className="w-full px-4 py-3 border border-secondary-300 rounded-md focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                      placeholder="Your Company"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-secondary-700 mb-2">
                      Subject *
                    </label>
                    <input
                      type="text"
                      required
                      className="w-full px-4 py-3 border border-secondary-300 rounded-md focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                      placeholder="How can we help?"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-secondary-700 mb-2">
                      Message *
                    </label>
                    <textarea
                      required
                      rows={5}
                      className="w-full px-4 py-3 border border-secondary-300 rounded-md focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                      placeholder="Tell us about your project or inquiry..."
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full bg-primary-500 text-white px-8 py-3 rounded-md hover:bg-primary-600 transition-colors font-medium"
                  >
                    Send Message
                  </button>
                </form>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 md:py-24 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-secondary-900 mb-6">
            Trusted Global Partnership
          </h2>
          <p className="text-lg text-secondary-700 leading-relaxed">
            Our global presence is structured for client proximity and delivery depth. Contact is
            facilitated through secure communication pipelines, with dedicated account managers,
            DER leads, and engineering coordinators ensuring smooth engagement. Clients can rely
            on us not only for engineering outcomes but for trusted global partnership.
          </p>
        </div>
      </section>
    </div>
  );
}