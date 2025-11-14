// pages/CaseStudies.jsx
import { CheckCircle, FileCheck, Zap } from 'lucide-react';

export default function CaseStudies() {
  const caseStudies = [
    {
      title: 'UH-60 Black Hawk Avionics Suite',
      icon: CheckCircle,
      challenge: 'Deliver DO-178C DAL A compliance for multiple Line Replaceable Units (LRUs) in a mission-critical military helicopter avionics system, while meeting aggressive FAA/EASA audit timelines.',
      solution: 'Developed comprehensive certification artifacts including software requirements, design documentation, and test procedures. Implemented automated test equipment to accelerate verification and validation processes. Established complete traceability from requirements through to test results.',
      results: [
        'DO-178C DAL A compliance achieved for all LRUs',
        'Cleared FAA/EASA audits on first attempt',
        'Automated test equipment reduced testing time by 65%',
        'Zero audit findings requiring major corrective action'
      ],
      impact: 'The successful certification enabled the client to deploy upgraded avionics systems across their UH-60 fleet on schedule, enhancing mission capabilities while maintaining the highest safety standards.'
    },
    {
      title: 'Airbus Flight Display Systems',
      icon: FileCheck,
      challenge: 'Achieve DAL B compliance for primary flight display systems in commercial aircraft, requiring precision traceability across thousands of artifacts and seamless integration with navigation and radar subsystems.',
      solution: 'Implemented DOORS-based requirements management with automated traceability to design and test artifacts. Developed LDRA-integrated test frameworks ensuring structural coverage requirements were met. Created comprehensive integration test suites validating display interactions with FMS, GPS, and radar systems.',
      results: [
        'DAL B certification achieved for primary flight displays',
        'Complete traceability across 5,000+ requirements',
        'Seamless integration with navigation and radar subsystems',
        'Audit-ready documentation delivered ahead of schedule'
      ],
      impact: 'The project demonstrated our ability to handle complex commercial aviation programs with stringent certification requirements, establishing Mach Global as a trusted Airbus partner.'
    },
    {
      title: 'Data Acquisition Systems',
      icon: Zap,
      challenge: 'Develop real-time embedded software for data acquisition systems requiring FAA approval, with zero tolerance for data loss or timing errors in critical flight test scenarios.',
      solution: 'Engineered robust real-time software pipelines connecting DOORS requirements directly to LDRA test cases. Implemented automated coverage analysis that flagged gaps before audits. Developed comprehensive HIL test environments simulating flight test conditions.',
      results: [
        'FAA approval secured without rework',
        'Real-time performance verified under all operational conditions',
        'Automated pipeline reduced manual verification effort by 70%',
        'Complete structural coverage achieved (MC/DC)'
      ],
      impact: 'The system has been deployed across multiple flight test programs, providing reliable data acquisition that has supported critical certification activities for new aircraft designs.'
    }
  ];

  return (
    <div className="bg-white">
      <section className="relative bg-gradient-to-br from-primary-50 to-white py-24 md:py-32">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-4xl mx-auto">
            <h1 className="text-4xl md:text-5xl font-bold text-secondary-900 mb-6">
              Case Studies
            </h1>
            <p className="text-lg md:text-xl text-secondary-700 leading-relaxed">
              Real-world examples of how Mach Global delivers certification-ready engineering
              that combines technical rigor, certification discipline, and process clarity.
            </p>
          </div>
        </div>
      </section>

      <section className="py-16 md:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="space-y-16">
            {caseStudies.map((study, index) => (
              <div key={index} className="bg-white border border-secondary-200 rounded-lg overflow-hidden hover:shadow-xl transition-shadow">
                <div className="bg-primary-50 p-8 border-b border-secondary-200">
                  <div className="flex items-center space-x-4">
                    <div className="flex-shrink-0">
                      <div className="inline-flex items-center justify-center w-16 h-16 bg-white rounded-lg shadow-sm">
                        <study.icon className="h-8 w-8 text-primary-500" />
                      </div>
                    </div>
                    <h2 className="text-2xl md:text-3xl font-bold text-secondary-900">
                      {study.title}
                    </h2>
                  </div>
                </div>

                <div className="p-8">
                  <div className="mb-8">
                    <h3 className="text-xl font-semibold text-secondary-900 mb-3">Challenge</h3>
                    <p className="text-secondary-700 leading-relaxed">{study.challenge}</p>
                  </div>

                  <div className="mb-8">
                    <h3 className="text-xl font-semibold text-secondary-900 mb-3">Solution</h3>
                    <p className="text-secondary-700 leading-relaxed">{study.solution}</p>
                  </div>

                  <div className="mb-8">
                    <h3 className="text-xl font-semibold text-secondary-900 mb-4">Results</h3>
                    <div className="grid md:grid-cols-2 gap-4">
                      {study.results.map((result, idx) => (
                        <div key={idx} className="flex items-start space-x-3 bg-primary-50 p-4 rounded-lg">
                          <CheckCircle className="h-5 w-5 text-primary-500 flex-shrink-0 mt-0.5" />
                          <span className="text-secondary-700">{result}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="bg-secondary-50 p-6 rounded-lg">
                    <h3 className="text-xl font-semibold text-secondary-900 mb-3">Impact</h3>
                    <p className="text-secondary-700 leading-relaxed">{study.impact}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 md:py-24 bg-secondary-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-secondary-900 mb-6">
            Proven Track Record
          </h2>
          <p className="text-lg text-secondary-700 leading-relaxed mb-8">
            Each case demonstrates our ability to combine engineering excellence with certification
            clarity. From UH-60 helicopter avionics to Airbus commercial displays, we deliver results
            that meet the most demanding aerospace standards.
          </p>
        </div>
      </section>
    </div>
  );
}