// pages/Careers.jsx
import { Rocket, Globe, TrendingUp, Heart } from 'lucide-react';

export default function Careers() {
  const careerTracks = [
    {
      title: 'Avionics Software Engineer',
      level: 'Junior to Senior',
      description: 'Develop high-integrity embedded software for safety-critical aerospace applications. Work on real-time systems, RTOS integration, and DO-178C certified software.'
    },
    {
      title: 'Certification Engineer',
      level: 'Mid to Senior',
      description: 'Lead certification activities for DO-178C, DO-254, and DO-160G programs. Interface with DERs and regulatory authorities to achieve audit-ready deliverables.'
    },
    {
      title: 'Hardware Engineer (FPGA/ASIC)',
      level: 'Junior to Senior',
      description: 'Design and develop DO-254 certified hardware for avionics systems. Work with FPGA, ASIC, PCB design, and hardware-software integration.'
    },
    {
      title: 'Safety Engineer',
      level: 'Mid to Senior',
      description: 'Conduct safety analysis using ARP-4754A and ARP-4761 frameworks. Perform fault tree analysis, FMEA, and develop safety cases for complex aerospace systems.'
    },
    {
      title: 'Test Automation Engineer',
      level: 'All Levels',
      description: 'Build automated test frameworks using NI PXI, LabVIEW, and Python. Develop SIL/HIL test environments and achieve structural coverage requirements.'
    },
    {
      title: 'Systems Engineer',
      level: 'Mid to Senior',
      description: 'Define system architectures using MBSE, manage requirements traceability, and ensure seamless integration of avionics subsystems.'
    }
  ];

  const benefits = [
    {
      icon: Rocket,
      title: 'Work on Prestigious Programs',
      description: 'Contribute to high-profile programs like Airbus displays, UH-60 avionics, and advanced aerospace systems used worldwide.'
    },
    {
      icon: Globe,
      title: 'Global Exposure',
      description: 'Collaborate with international teams across India, Australia, Europe, and the US. Experience diverse projects and cultures.'
    },
    {
      icon: TrendingUp,
      title: 'Career Growth',
      description: 'Structured career paths from junior engineer to domain expert or program manager, with mentorship from DERs and senior leaders.'
    },
    {
      icon: Heart,
      title: 'Learning Culture',
      description: 'Access to certification training programs, conference attendance, and continuous professional development opportunities.'
    }
  ];

  return (
    <div className="bg-white">
      <section className="relative bg-gradient-to-br from-primary-50 to-white py-24 md:py-32">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-4xl mx-auto">
            <h1 className="text-4xl md:text-5xl font-bold text-secondary-900 mb-6">
              Build Your Career at Mach Global
            </h1>
            <p className="text-lg md:text-xl text-secondary-700 leading-relaxed">
              Join a team where careers are built on innovation, safety, and global exposure.
              Work on systems that keep passengers safe, pilots empowered, and nations secure.
            </p>
          </div>
        </div>
      </section>

      <section className="py-16 md:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl md:text-4xl font-bold text-center text-secondary-900 mb-12">
            Why Mach Global?
          </h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {benefits.map((benefit, index) => (
              <div key={index} className="text-center">
                <div className="inline-flex items-center justify-center w-16 h-16 bg-primary-100 rounded-full mb-4">
                  <benefit.icon className="h-8 w-8 text-primary-500" />
                </div>
                <h3 className="text-xl font-semibold text-secondary-900 mb-3">{benefit.title}</h3>
                <p className="text-secondary-600">{benefit.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 md:py-24 bg-secondary-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl md:text-4xl font-bold text-center text-secondary-900 mb-4">
            Career Opportunities
          </h2>
          <p className="text-center text-lg text-secondary-700 mb-12 max-w-3xl mx-auto">
            We offer structured career paths across multiple disciplines. Whether you're starting
            your career or are an experienced professional, we have opportunities that challenge
            and inspire.
          </p>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {careerTracks.map((track, index) => (
              <div
                key={index}
                className="bg-white border border-secondary-200 rounded-lg p-6 hover:shadow-lg transition-shadow"
              >
                <div className="mb-4">
                  <h3 className="text-xl font-semibold text-secondary-900 mb-2">{track.title}</h3>
                  <span className="inline-block bg-primary-100 text-primary-700 text-sm px-3 py-1 rounded-full">
                    {track.level}
                  </span>
                </div>
                <p className="text-secondary-600 leading-relaxed">{track.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 md:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-bold text-center text-secondary-900 mb-12">
              Career Progression
            </h2>
            <div className="space-y-6">
              <div className="bg-primary-50 p-8 rounded-lg">
                <h3 className="text-xl font-semibold text-secondary-900 mb-3">
                  Junior Engineer (0-2 years)
                </h3>
                <p className="text-secondary-700">
                  Begin your journey working on components of larger systems. Learn DO-178C/DO-254
                  processes under mentorship of senior engineers. Contribute to test development,
                  requirements analysis, and design documentation.
                </p>
              </div>
              <div className="bg-primary-50 p-8 rounded-lg">
                <h3 className="text-xl font-semibold text-secondary-900 mb-3">
                  Mid-Level Engineer (3-5 years)
                </h3>
                <p className="text-secondary-700">
                  Take ownership of modules or subsystems. Lead certification activities for specific
                  components. Participate in DER audits and client interactions. Mentor junior engineers.
                </p>
              </div>
              <div className="bg-primary-50 p-8 rounded-lg">
                <h3 className="text-xl font-semibold text-secondary-900 mb-3">
                  Senior Engineer / Technical Lead (6-10 years)
                </h3>
                <p className="text-secondary-700">
                  Architect complete systems or lead certification programs. Interface directly with
                  regulatory authorities. Drive innovation initiatives and tool development. Represent
                  Mach Global at industry conferences.
                </p>
              </div>
              <div className="bg-primary-50 p-8 rounded-lg">
                <h3 className="text-xl font-semibold text-secondary-900 mb-3">
                  Program Manager / Domain Expert (10+ years)
                </h3>
                <p className="text-secondary-700">
                  Lead multi-million dollar programs with cross-functional teams. Establish partnerships
                  with major OEMs. Define company technical strategy and mentor the next generation of
                  aerospace engineers.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 md:py-24 bg-secondary-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-bold text-center text-secondary-900 mb-6">
              Our Culture
            </h2>
            <div className="space-y-4 text-lg text-secondary-700">
              <p className="leading-relaxed">
                Each engineer contributes to systems that keep passengers safe, pilots empowered,
                and nations secure. Employees gain exposure to high-profile programs such as Airbus
                displays and UH-60 avionics, while working under the mentorship of DERs and senior
                aerospace leaders.
              </p>
              <p className="leading-relaxed">
                Our culture emphasizes <strong>integrity</strong>, <strong>innovation</strong>, and
                <strong> learning</strong>, with structured programs for certification training,
                global exposure, and professional development.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 md:py-24 bg-primary-500 text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">
            Ready to Shape the Future of Aerospace?
          </h2>
          <p className="text-lg mb-8 opacity-90">
            Join a team where your work directly impacts the safety and reliability of aerospace
            systems used around the world.
          </p>
        </div>
      </section>
    </div>
  );
}