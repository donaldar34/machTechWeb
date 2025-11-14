// About.jsx - Updated with color system
import { Target, Users, Lightbulb } from 'lucide-react';

export default function About() {
  return (
    <div className="bg-white">
      <section className="relative bg-gradient-to-br from-primary-50 to-white py-24 md:py-32">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-4xl mx-auto">
            <h1 className="text-4xl md:text-5xl font-bold text-secondary-900 mb-6">
              About Mach Global Technologies
            </h1>
            <p className="text-lg md:text-xl text-secondary-700 leading-relaxed">
              Founded with a singular vision: to help aerospace companies deliver safe, certified,
              and reliable systems that advance the future of flight.
            </p>
          </div>
        </div>
      </section>

      <section className="py-16 md:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-bold text-secondary-900 mb-8">Our Story</h2>
            <div className="space-y-6 text-lg text-secondary-700 leading-relaxed">
              <p>
                What began as a small consultancy focused on certification engineering has evolved into
                a global organization with deep expertise in software development, hardware design,
                mechanical systems, safety engineering, and automated testing.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 md:py-24 bg-secondary-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl md:text-4xl font-bold text-center text-secondary-900 mb-12">
            Our Core Values
          </h2>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-white p-8 rounded-lg shadow-sm">
              <div className="inline-flex items-center justify-center w-16 h-16 bg-primary-100 rounded-full mb-6">
                <Target className="h-8 w-8 text-primary-500" />
              </div>
              <h3 className="text-xl font-semibold text-secondary-900 mb-4">Mission</h3>
              <p className="text-secondary-700 leading-relaxed">
                To empower the aerospace industry with solutions that combine cutting-edge technology,
                engineering excellence, and regulatory assurance.
              </p>
            </div>
            <div className="bg-white p-8 rounded-lg shadow-sm">
              <div className="inline-flex items-center justify-center w-16 h-16 bg-primary-100 rounded-full mb-6">
                <Users className="h-8 w-8 text-primary-500" />
              </div>
              <h3 className="text-xl font-semibold text-secondary-900 mb-4">People</h3>
              <p className="text-secondary-700 leading-relaxed">
                Every engineer at Mach Global is trained not only in technical execution but also in
                regulatory awareness.
              </p>
            </div>
            <div className="bg-white p-8 rounded-lg shadow-sm">
              <div className="inline-flex items-center justify-center w-16 h-16 bg-primary-100 rounded-full mb-6">
                <Lightbulb className="h-8 w-8 text-primary-500" />
              </div>
              <h3 className="text-xl font-semibold text-secondary-900 mb-4">Innovation</h3>
              <p className="text-secondary-700 leading-relaxed">
                We continuously invest in innovation labs focused on automation frameworks and
                AI-driven verification analytics.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 md:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-bold text-center text-secondary-900 mb-12">
              Our Expertise
            </h2>
            <div className="grid md:grid-cols-2 gap-8">
              <div className="space-y-4">
                <h3 className="text-xl font-semibold text-secondary-900">Technical Mastery</h3>
                <ul className="space-y-3 text-secondary-700">
                  <li className="flex items-start">
                    <span className="text-primary-500 mr-2">•</span>
                    <span>DO-178C, DO-254, and DO-160G certification expertise</span>
                  </li>
                  <li className="flex items-start">
                    <span className="text-primary-500 mr-2">•</span>
                    <span>Real-time embedded systems development</span>
                  </li>
                </ul>
              </div>
              <div className="space-y-4">
                <h3 className="text-xl font-semibold text-secondary-900">Regulatory Knowledge</h3>
                <ul className="space-y-3 text-secondary-700">
                  <li className="flex items-start">
                    <span className="text-primary-500 mr-2">•</span>
                    <span>FAA and EASA audit readiness</span>
                  </li>
                  <li className="flex items-start">
                    <span className="text-primary-500 mr-2">•</span>
                    <span>DER-aligned certification processes</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}