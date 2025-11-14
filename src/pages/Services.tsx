// pages/Services.jsx
import { CheckCircle, FileCheck, Code, Cpu, Wrench, FlaskConical, Clock, Microscope, Building2 } from 'lucide-react';

export default function Services() {
  const services = [
    {
      icon: FileCheck,
      title: 'Certification & Regulatory Engineering',
      description: 'Comprehensive certification services spanning DO-178C software certification (DAL A-E), DO-254 hardware assurance, DO-160G environmental qualification, and ARP-4754A/ARP-4761 safety analysis. We manage the lifecycle from planning and gap analysis to FAA/EASA audit readiness, with DER-aligned experts representing clients in SOI-1 to SOI-4 audits.',
      highlights: [
        'DO-178C (DAL A-E) compliance',
        'DO-254 hardware assurance',
        'FAA/EASA audit readiness',
        'DER-aligned representation'
      ]
    },
    {
      icon: CheckCircle,
      title: 'Systems Engineering & Architecture',
      description: 'Robust system engineering practices ensuring seamless integration of sensors, processors, and avionics subsystems. We capture and decompose requirements, design system architectures using MBSE, integrate avionics subsystems like FMS, GPS, TAWS, and radar, and ensure complete requirements-to-validation traceability.',
      highlights: [
        'MBSE architecture design',
        'Avionics subsystem integration',
        'Requirements traceability',
        'Safety-first design approach'
      ]
    },
    {
      icon: Code,
      title: 'Software Engineering',
      description: 'High-integrity embedded software for safety-critical aerospace applications. Our services include real-time software development, OS/RTOS integration, middleware design, and full V-cycle development from requirements to verification. We specialize in automation frameworks for regression and coverage testing.',
      highlights: [
        'Real-time embedded systems',
        'DO-178C DAL A-C compliance',
        'Automated testing frameworks',
        'Full V-cycle development'
      ]
    },
    {
      icon: Cpu,
      title: 'Hardware & Electronics Engineering',
      description: 'DO-254 certified avionics hardware designed for reliability in harsh conditions. Services include FPGA/ASIC design, PCB layout, EMI/EMC compliance, obsolescence mitigation, and integration with ATE systems for seamless verification.',
      highlights: [
        'FPGA/ASIC development',
        'DO-254 certification',
        'EMI/EMC compliance',
        'Obsolescence management'
      ]
    },
    {
      icon: Wrench,
      title: 'Mechanical Engineering',
      description: 'Comprehensive mechanical engineering support from lightweight enclosures to ergonomic cockpit interfaces. Services include CAD-based design, structural and thermal analysis (FEA/CFD), prototype development, and focus on manufacturability and lifecycle durability.',
      highlights: [
        'CAD-based design',
        'FEA/CFD analysis',
        'Prototype development',
        'Cockpit interface design'
      ]
    },
    {
      icon: FlaskConical,
      title: 'Automated Test Equipment (ATE)',
      description: 'Custom ATE platforms built on NI PXI, LabVIEW, and Python that accelerate testing and certification. We deliver SIL/HIL testing environments, automated regression frameworks, data logging, and audit-ready reports, reducing test effort by up to 70%.',
      highlights: [
        'NI PXI & LabVIEW platforms',
        'SIL/HIL testing',
        'Automated regression',
        '70% test effort reduction'
      ]
    },
    {
      icon: Clock,
      title: 'Lifecycle & Obsolescence Management',
      description: 'Ensure sustainability of aerospace systems that outlast component availability. Services include obsolescence risk analysis, form-fit-functional redesigns, lifecycle documentation continuity, and maintaining compliance readiness for future audits.',
      highlights: [
        'Obsolescence risk analysis',
        'Form-fit-functional redesign',
        'Documentation continuity',
        'Long-term compliance'
      ]
    },
    {
      icon: Microscope,
      title: 'Advanced Engineering & R&D',
      description: 'Innovation-driven solutions including AI/ML-driven verification tools, aerospace cybersecurity solutions, and DevOps adoption for safety-critical environments. We collaborate with global research labs to provide competitive advantages through innovation.',
      highlights: [
        'AI/ML verification tools',
        'Cybersecurity solutions',
        'DevOps for aerospace',
        'Research collaboration'
      ]
    },
    {
      icon: Building2,
      title: 'Offshore Development Centers (ODC)',
      description: 'Cost-efficient ODC model with certification-grade governance. Our India-based teams deliver 24/7 productivity, while our Australia hub provides client proximity. With secure pipelines and DER-friendly deliverables, achieve up to 60% cost savings versus onshore execution.',
      highlights: [
        '24/7 global coverage',
        'Secure development pipelines',
        'DER-friendly deliverables',
        'Up to 60% cost savings'
      ]
    }
  ];

  return (
    <div className="bg-white">
      <section className="relative bg-gradient-to-br from-primary-50 to-white py-24 md:py-32">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-4xl mx-auto">
            <h1 className="text-4xl md:text-5xl font-bold text-secondary-900 mb-6">
              Our Services
            </h1>
            <p className="text-lg md:text-xl text-secondary-700 leading-relaxed">
              Comprehensive solutions that ensure aerospace programs move efficiently from concept
              to certified reality.
            </p>
          </div>
        </div>
      </section>

      <section className="py-16 md:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="space-y-12">
            {services.map((service, index) => (
              <div
                key={index}
                className="bg-white border border-secondary-200 rounded-lg p-8 hover:shadow-lg transition-shadow"
              >
                <div className="flex items-start space-x-6">
                  <div className="flex-shrink-0">
                    <div className="inline-flex items-center justify-center w-16 h-16 bg-primary-100 rounded-lg">
                      <service.icon className="h-8 w-8 text-primary-500" />
                    </div>
                  </div>
                  <div className="flex-1">
                    <h3 className="text-2xl font-semibold text-secondary-900 mb-4">
                      {service.title}
                    </h3>
                    <p className="text-secondary-700 leading-relaxed mb-6">
                      {service.description}
                    </p>
                    <div className="grid md:grid-cols-2 gap-3">
                      {service.highlights.map((highlight, idx) => (
                        <div key={idx} className="flex items-center space-x-2">
                          <div className="w-1.5 h-1.5 bg-primary-500 rounded-full"></div>
                          <span className="text-secondary-600">{highlight}</span>
                        </div>
                      ))}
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
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="text-3xl md:text-4xl font-bold text-secondary-900 mb-6">
              End-to-End Solutions
            </h2>
            <p className="text-lg text-secondary-700 leading-relaxed mb-8">
              Unlike traditional engineering service vendors, Mach Global does not just provide people
              or resources. We provide solutions, accountability, and certification-ready outcomes.
              From the earliest planning stages of a project to the final FAA or EASA audit, we ensure
              that every deliverable stands up to scrutiny.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}