// pages/Capabilities.jsx
import { BookOpen, Settings, Radio } from 'lucide-react';

export default function Capabilities() {
  const certificationStandards = [
    'DO-178C (Software)',
    'DO-254 (Hardware)',
    'DO-160G (Environmental)',
    'DO-200 (Standards Processing)',
    'ARP-4754A (Development)',
    'ARP-4761 (Safety Assessment)'
  ];

  const tools = [
    { category: 'Requirements Management', items: ['DOORS', 'JIRA'] },
    { category: 'Version Control', items: ['Bitbucket', 'SVN'] },
    { category: 'Testing & Coverage', items: ['LDRA', 'VectorCast', 'RTRT', 'HTS'] },
    { category: 'Code Analysis', items: ['Understand C', 'Static Analysis Tools'] }
  ];

  const systemKnowledge = [
    { name: 'ADC', description: 'Air Data Computer' },
    { name: 'AHRS', description: 'Attitude & Heading Reference System' },
    { name: 'GPS', description: 'Global Positioning System' },
    { name: 'FMS', description: 'Flight Management System' },
    { name: 'TAWS/HTAWS', description: 'Terrain Awareness Warning System' },
    { name: 'ADS-B', description: 'Automatic Dependent Surveillance-Broadcast' },
    { name: 'Radar Systems', description: 'Weather & Navigation Radar' },
    { name: 'Flight Displays', description: 'Primary & Multifunction Displays' },
    { name: 'Engine Instruments', description: 'Monitoring & Control Systems' }
  ];

  return (
    <div className="bg-white">
      <section className="relative bg-gradient-to-br from-primary-50 to-white py-24 md:py-32">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-4xl mx-auto">
            <h1 className="text-4xl md:text-5xl font-bold text-secondary-900 mb-6">
              Our Capabilities
            </h1>
            <p className="text-lg md:text-xl text-secondary-700 leading-relaxed">
              Deep expertise across all major aerospace certification standards, industry-leading
              tools, and comprehensive system knowledge.
            </p>
          </div>
        </div>
      </section>

      <section className="py-16 md:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <div className="inline-flex items-center justify-center w-16 h-16 bg-primary-100 rounded-full mb-4">
              <BookOpen className="h-8 w-8 text-primary-500" />
            </div>
            <h2 className="text-3xl md:text-4xl font-bold text-secondary-900 mb-4">
              Certification Standards Expertise
            </h2>
            <p className="text-lg text-secondary-700 max-w-3xl mx-auto">
              Mastery across all major aerospace certification standards, ensuring your programs
              meet the highest regulatory requirements.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-5xl mx-auto">
            {certificationStandards.map((standard, index) => (
              <div
                key={index}
                className="bg-primary-50 border border-primary-100 rounded-lg p-6 text-center hover:shadow-md transition-shadow"
              >
                <p className="text-secondary-900 font-medium">{standard}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 md:py-24 bg-secondary-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <div className="inline-flex items-center justify-center w-16 h-16 bg-primary-100 rounded-full mb-4">
              <Settings className="h-8 w-8 text-primary-500" />
            </div>
            <h2 className="text-3xl md:text-4xl font-bold text-secondary-900 mb-4">
              Tool Proficiency
            </h2>
            <p className="text-lg text-secondary-700 max-w-3xl mx-auto">
              Expert knowledge in industry-standard tools, integrated into automated pipelines for
              complete traceability and audit readiness.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {tools.map((toolGroup, index) => (
              <div key={index} className="bg-white rounded-lg p-6 shadow-sm">
                <h3 className="text-lg font-semibold text-secondary-900 mb-4">
                  {toolGroup.category}
                </h3>
                <ul className="space-y-2">
                  {toolGroup.items.map((tool, idx) => (
                    <li key={idx} className="flex items-center space-x-2">
                      <div className="w-1.5 h-1.5 bg-primary-500 rounded-full"></div>
                      <span className="text-secondary-700">{tool}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 md:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <div className="inline-flex items-center justify-center w-16 h-16 bg-primary-100 rounded-full mb-4">
              <Radio className="h-8 w-8 text-primary-500" />
            </div>
            <h2 className="text-3xl md:text-4xl font-bold text-secondary-900 mb-4">
              System Knowledge
            </h2>
            <p className="text-lg text-secondary-700 max-w-3xl mx-auto">
              Comprehensive understanding of avionics systems enables us to engage across diverse
              programs and deliver certification-ready engineering.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {systemKnowledge.map((system, index) => (
              <div
                key={index}
                className="bg-white border border-secondary-200 rounded-lg p-6 hover:border-primary-300 transition-colors"
              >
                <h3 className="text-lg font-semibold text-secondary-900 mb-2">{system.name}</h3>
                <p className="text-secondary-600">{system.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 md:py-24 bg-primary-500 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-bold mb-6">
              Capabilities Built for Assurance
            </h2>
            <p className="text-lg leading-relaxed opacity-90 mb-6">
              Tool expertise in DOORS, JIRA, LDRA, and VectorCast is not simply about tool usage,
              but about integrating these into automated pipelines that ensure each requirement,
              each test, and each artifact can be traced forward and backward without manual
              intervention.
            </p>
            <p className="text-lg leading-relaxed opacity-90">
              Our certification mastery across DO-178C, DO-254, and DO-160G means clients can treat
              us as single-window partners for multi-domain compliance. We reinforce this with
              innovation labs focused on automation frameworks, AI-driven verification analytics,
              and DevOps adoption for aerospace.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}