// pages/Industries.jsx
import { Plane, Shield, Building, Wrench } from 'lucide-react';

export default function Industries() {
  const industries = [
    {
      icon: Plane,
      title: 'Commercial Aviation',
      description: 'Comprehensive avionics systems, displays, and navigation modules for commercial aircraft programs. Our expertise spans primary flight displays, flight management systems, and cockpit integration solutions that meet the highest certification standards.',
      services: [
        'Avionics systems development',
        'Primary and multifunction displays',
        'Navigation and flight management',
        'Environmental qualification (DO-160G)',
        'System integration and certification'
      ],
      examples: 'Airbus cockpit displays, Boeing navigation systems, flight management modules'
    },
    {
      icon: Shield,
      title: 'Defense & Military Aerospace',
      description: 'Mission-critical avionics for military helicopters and aircraft systems designed for battlefield conditions. We deliver certified solutions for platforms like UH-60 Black Hawk and CH-47 Chinook, ensuring operational readiness and mission success.',
      services: [
        'Military avionics certification',
        'Mission-critical systems',
        'Rugged hardware design',
        'Tactical system integration',
        'Battlefield-ready solutions'
      ],
      examples: 'UH-60 Black Hawk avionics, CH-47 systems, tactical displays, mission computers'
    },
    {
      icon: Building,
      title: 'OEMs & Tier-1 Suppliers',
      description: 'Full lifecycle engineering and certification support for aerospace manufacturers and suppliers. We serve as an extension of your engineering team, providing expertise from concept through certification and sustainment.',
      services: [
        'System-to-software lifecycle',
        'Certification program management',
        'ODC and dedicated teams',
        'Obsolescence management',
        'Long-term sustainment support'
      ],
      examples: 'Major OEM partnerships, Tier-1 supplier programs, lifecycle management'
    },
    {
      icon: Wrench,
      title: 'Tool Vendors',
      description: 'Qualification and deployment services for certification tools. We help tool vendors achieve DO-330 qualification and enable their platforms to be used in certified aerospace programs.',
      services: [
        'DO-330 tool qualification',
        'Tool deployment support',
        'Integration with development pipelines',
        'Certification evidence generation',
        'Vendor partnership programs'
      ],
      examples: 'Test automation tools, static analysis platforms, requirements management systems'
    }
  ];

  return (
    <div className="bg-white">
      <section className="relative bg-gradient-to-br from-primary-50 to-white py-24 md:py-32">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-4xl mx-auto">
            <h1 className="text-4xl md:text-5xl font-bold text-secondary-900 mb-6">
              Industries We Serve
            </h1>
            <p className="text-lg md:text-xl text-secondary-700 leading-relaxed">
              Our reach spans the aerospace ecosystem, making us a versatile and trusted partner
              across civil, defense, and industrial programs.
            </p>
          </div>
        </div>
      </section>

      <section className="py-16 md:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="space-y-12">
            {industries.map((industry, index) => (
              <div
                key={index}
                className="bg-white border border-secondary-200 rounded-lg overflow-hidden hover:shadow-lg transition-shadow"
              >
                <div className="md:flex">
                  <div className="md:w-1/3 bg-primary-50 p-8 flex flex-col items-center justify-center text-center">
                    <div className="inline-flex items-center justify-center w-20 h-20 bg-white rounded-full shadow-sm mb-4">
                      <industry.icon className="h-10 w-10 text-primary-500" />
                    </div>
                    <h2 className="text-2xl font-bold text-secondary-900">{industry.title}</h2>
                  </div>

                  <div className="md:w-2/3 p-8">
                    <p className="text-secondary-700 leading-relaxed mb-6">
                      {industry.description}
                    </p>

                    <div className="mb-6">
                      <h3 className="text-lg font-semibold text-secondary-900 mb-3">Key Services</h3>
                      <div className="grid md:grid-cols-2 gap-3">
                        {industry.services.map((service, idx) => (
                          <div key={idx} className="flex items-start space-x-2">
                            <div className="w-1.5 h-1.5 bg-primary-500 rounded-full mt-2 flex-shrink-0"></div>
                            <span className="text-secondary-600">{service}</span>
                          </div>
                        ))}
                      </div>
                    </div>

                    <div className="bg-secondary-50 p-4 rounded-lg">
                      <p className="text-sm font-medium text-secondary-700 mb-1">Representative Programs</p>
                      <p className="text-secondary-600">{industry.examples}</p>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 md:py-24 bg-secondary-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl md:text-4xl font-bold text-center text-secondary-900 mb-12">
            Multi-Domain Excellence
          </h2>
          <div className="max-w-4xl mx-auto">
            <div className="grid md:grid-cols-2 gap-8">
              <div className="bg-white p-8 rounded-lg shadow-sm">
                <h3 className="text-xl font-semibold text-secondary-900 mb-4">
                  Commercial Aviation
                </h3>
                <p className="text-secondary-700 leading-relaxed">
                  We provide flight management systems, cockpit displays, and compliance support for
                  environmental qualification. Our work powers the avionics that millions of passengers
                  depend on every day.
                </p>
              </div>
              <div className="bg-white p-8 rounded-lg shadow-sm">
                <h3 className="text-xl font-semibold text-secondary-900 mb-4">
                  Defense Programs
                </h3>
                <p className="text-secondary-700 leading-relaxed">
                  We deliver mission-critical avionics for helicopters like UH-60 and CH-47, ensuring
                  readiness for battlefield conditions. Our systems support national security and
                  military operational excellence.
                </p>
              </div>
              <div className="bg-white p-8 rounded-lg shadow-sm">
                <h3 className="text-xl font-semibold text-secondary-900 mb-4">
                  OEM Partnerships
                </h3>
                <p className="text-secondary-700 leading-relaxed">
                  For OEMs and Tier-1 suppliers, we provide system-to-software lifecycle engineering.
                  Our teams integrate seamlessly, becoming an extension of your engineering organization.
                </p>
              </div>
              <div className="bg-white p-8 rounded-lg shadow-sm">
                <h3 className="text-xl font-semibold text-secondary-900 mb-4">
                  Tool Qualification
                </h3>
                <p className="text-secondary-700 leading-relaxed">
                  For tool vendors, we deliver qualification services, making their platforms certifiable
                  under DO-330 and related frameworks. We help tools become trusted assets in aerospace
                  development.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 md:py-24 bg-primary-500 text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">
            Versatile Partner Across Aerospace
          </h2>
          <p className="text-lg mb-8 opacity-90">
            This multi-domain reach enables us to be a versatile partner across the aerospace spectrum.
          </p>
        </div>
      </section>
    </div>
  );
}