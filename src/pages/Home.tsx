// Home.jsx - Updated with color system
import { Shield, Award, Globe, TrendingUp } from 'lucide-react';

export default function Home() {
  return (
    <div className="bg-white">
      <section className="relative bg-gradient-to-br from-primary-50 to-white py-24 md:py-32">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-4xl mx-auto">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-secondary-900 mb-6">
              Convergence of Safety, Engineering, and Innovation
            </h1>
            <p className="text-lg md:text-xl text-secondary-700 mb-8 leading-relaxed">
              Mach Global Technologies represents the convergence of safety, engineering, and innovation.
              Unlike short-lived consumer products, aerospace systems demand decades of reliability,
              zero tolerance for defects, and demonstrable compliance.
            </p>
          </div>
        </div>
      </section>

      <section className="py-16 md:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl md:text-4xl font-bold text-center text-secondary-900 mb-12">
            Why Choose Mach Global
          </h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="text-center p-6">
              <div className="inline-flex items-center justify-center w-16 h-16 bg-primary-100 rounded-full mb-4">
                <Shield className="h-8 w-8 text-primary-500" />
              </div>
              <h3 className="text-xl font-semibold text-secondary-900 mb-3">Safety First</h3>
              <p className="text-secondary-600">
                Zero tolerance for defects with certification-ready outcomes at every stage
              </p>
            </div>
            <div className="text-center p-6">
              <div className="inline-flex items-center justify-center w-16 h-16 bg-primary-100 rounded-full mb-4">
                <Award className="h-8 w-8 text-primary-500" />
              </div>
              <h3 className="text-xl font-semibold text-secondary-900 mb-3">Audit-Proven</h3>
              <p className="text-secondary-600">
                Audit-ready deliverables that accelerate program approvals and reduce rework
              </p>
            </div>
            <div className="text-center p-6">
              <div className="inline-flex items-center justify-center w-16 h-16 bg-primary-100 rounded-full mb-4">
                <Globe className="h-8 w-8 text-primary-500" />
              </div>
              <h3 className="text-xl font-semibold text-secondary-900 mb-3">Global Reach</h3>
              <p className="text-secondary-600">
                Engineering hubs in India and Australia with seamless 24/7 collaboration
              </p>
            </div>
            <div className="text-center p-6">
              <div className="inline-flex items-center justify-center w-16 h-16 bg-primary-100 rounded-full mb-4">
                <TrendingUp className="h-8 w-8 text-primary-500" />
              </div>
              <h3 className="text-xl font-semibold text-secondary-900 mb-3">Innovation Driven</h3>
              <p className="text-secondary-600">
                Cutting-edge solutions that combine technology excellence with regulatory assurance
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 md:py-24 bg-secondary-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-bold text-center text-secondary-900 mb-8">
              Our Mission
            </h2>
            <p className="text-lg text-secondary-700 leading-relaxed mb-6">
              Mach Global Technologies is a trusted partner for organizations that design, build, and operate
              the most complex aerospace and defense systems in the world. From commercial aircraft avionics
              to mission-critical defense helicopters, our work ensures that safety is never compromised,
              compliance is never delayed, and innovation is never slowed.
            </p>
            <p className="text-lg text-secondary-700 leading-relaxed">
              We specialize in bridging the gap between engineering ambition and regulatory approval, helping
              our clients move from concept to certified reality with speed, efficiency, and confidence.
            </p>
          </div>
        </div>
      </section>

      <section className="py-16 md:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl md:text-4xl font-bold text-center text-secondary-900 mb-12">
            Our Approach
          </h2>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-primary-50 p-8 rounded-lg">
              <h3 className="text-xl font-semibold text-secondary-900 mb-4">Solutions, Not Resources</h3>
              <p className="text-secondary-700">
                Unlike traditional engineering service vendors, we provide solutions, accountability,
                and certification-ready outcomes, not just people or resources.
              </p>
            </div>
            <div className="bg-primary-50 p-8 rounded-lg">
              <h3 className="text-xl font-semibold text-secondary-900 mb-4">End-to-End Partnership</h3>
              <p className="text-secondary-700">
                From the earliest planning stages to the final FAA or EASA audit, we ensure every
                deliverable stands up to scrutiny.
              </p>
            </div>
            <div className="bg-primary-50 p-8 rounded-lg">
              <h3 className="text-xl font-semibold text-secondary-900 mb-4">Certification Expertise</h3>
              <p className="text-secondary-700">
                DO-178C software artifacts, DO-254 hardware documentation, or automated test systems
                built for structural coverage.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}