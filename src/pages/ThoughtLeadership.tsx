// pages/ThoughtLeadership.jsx
import { BookOpen, Zap, Cog, Clock } from 'lucide-react';

export default function ThoughtLeadership() {
  const articles = [
    {
      icon: BookOpen,
      title: 'DO-178C Demystified',
      category: 'Certification Standards',
      excerpt: 'A comprehensive guide to understanding DO-178C certification requirements, from DAL assignment to audit readiness. Learn how to structure your development process for certification success from day one.',
      topics: [
        'Understanding Design Assurance Levels',
        'Requirements-based testing strategies',
        'Structural coverage objectives',
        'Common audit pitfalls and how to avoid them'
      ]
    },
    {
      icon: Zap,
      title: 'How Automation Reduces Audit Delays',
      category: 'Best Practices',
      excerpt: 'Discover how automated verification frameworks can reduce audit cycles by up to 70%. Explore real-world case studies demonstrating the power of test automation in aerospace certification.',
      topics: [
        'Automated requirements traceability',
        'Continuous integration for safety-critical systems',
        'Regression testing at scale',
        'Automated coverage analysis'
      ]
    },
    {
      icon: Cog,
      title: 'DevOps for Aerospace',
      category: 'Innovation',
      excerpt: 'Adapting modern DevOps practices for safety-critical aerospace development. Learn how to balance agility with regulatory compliance in DO-178C certified software development.',
      topics: [
        'Version control strategies for certified software',
        'Continuous integration without compromising traceability',
        'Automated testing in regulated environments',
        'Tool qualification considerations'
      ]
    },
    {
      icon: Clock,
      title: 'Obsolescence Management for Long-Term Programs',
      category: 'Lifecycle Management',
      excerpt: 'Aerospace systems often outlast their components. Explore strategies for managing obsolescence risk, planning redesigns, and maintaining certification compliance across decades of operation.',
      topics: [
        'Proactive obsolescence monitoring',
        'Form-fit-function replacement strategies',
        'Re-qualification vs. new certification',
        'Documentation management for legacy systems'
      ]
    }
  ];

  const insights = [
    {
      title: 'The Certification Challenge',
      content: 'Aerospace certification is not just about passing an audit—it\'s about building confidence through rigorous engineering discipline. Every artifact, every test, every requirement must tell a coherent story of safety and reliability.'
    },
    {
      title: 'Automation as an Enabler',
      content: 'Modern automation tools don\'t replace engineering judgment—they amplify it. By automating repetitive verification tasks, engineers can focus on complex safety analysis and innovative solutions.'
    },
    {
      title: 'The Future of Aerospace Engineering',
      content: 'As aircraft become more software-intensive, the intersection of traditional aerospace discipline and modern software practices becomes critical. Companies that master this balance will lead the next generation of aviation innovation.'
    }
  ];

  return (
    <div className="bg-white">
      <section className="relative bg-gradient-to-br from-primary-50 to-white py-24 md:py-32">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-4xl mx-auto">
            <h1 className="text-4xl md:text-5xl font-bold text-secondary-900 mb-6">
              Thought Leadership
            </h1>
            <p className="text-lg md:text-xl text-secondary-700 leading-relaxed">
              Insights into aerospace compliance, engineering excellence, and industry innovation.
              We share knowledge to shape the future of aerospace engineering.
            </p>
          </div>
        </div>
      </section>

      <section className="py-16 md:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl md:text-4xl font-bold text-center text-secondary-900 mb-12">
            Featured Articles
          </h2>
          <div className="grid md:grid-cols-2 gap-8">
            {articles.map((article, index) => (
              <div
                key={index}
                className="bg-white border border-secondary-200 rounded-lg overflow-hidden hover:shadow-xl transition-shadow"
              >
                <div className="bg-primary-50 p-6 border-b border-secondary-200">
                  <div className="flex items-center space-x-4 mb-4">
                    <div className="flex-shrink-0">
                      <div className="inline-flex items-center justify-center w-12 h-12 bg-white rounded-lg shadow-sm">
                        <article.icon className="h-6 w-6 text-primary-500" />
                      </div>
                    </div>
                    <div>
                      <span className="text-sm text-primary-600 font-medium">{article.category}</span>
                      <h3 className="text-xl font-bold text-secondary-900">{article.title}</h3>
                    </div>
                  </div>
                  <p className="text-secondary-700 leading-relaxed">{article.excerpt}</p>
                </div>
                <div className="p-6">
                  <h4 className="text-sm font-semibold text-secondary-900 mb-3">Key Topics Covered</h4>
                  <ul className="space-y-2">
                    {article.topics.map((topic, idx) => (
                      <li key={idx} className="flex items-start space-x-2">
                        <div className="w-1.5 h-1.5 bg-primary-500 rounded-full mt-2 flex-shrink-0"></div>
                        <span className="text-secondary-600">{topic}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 md:py-24 bg-secondary-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl md:text-4xl font-bold text-center text-secondary-900 mb-12">
            Industry Insights
          </h2>
          <div className="grid md:grid-cols-3 gap-8">
            {insights.map((insight, index) => (
              <div key={index} className="bg-white p-8 rounded-lg shadow-sm">
                <h3 className="text-xl font-semibold text-secondary-900 mb-4">{insight.title}</h3>
                <p className="text-secondary-700 leading-relaxed">{insight.content}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 md:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-bold text-center text-secondary-900 mb-8">
              Our Commitment to Knowledge Sharing
            </h2>
            <div className="space-y-6 text-lg text-secondary-700 leading-relaxed">
              <p>
                Our whitepapers on DO-178C demystification, DevOps adoption in aerospace, and
                obsolescence management provide industry stakeholders with actionable insights.
                Our blogs explore how automation reduces audit cycles, how AI can accelerate
                structural coverage, and how offshore development centers provide not just cost
                benefits but certification-grade reliability.
              </p>
              <p>
                By contributing to the knowledge base of aerospace engineering, we ensure Mach
                Global is not just a service provider but a thought partner. We actively participate
                in industry conferences, collaborate with regulatory bodies, and publish research
                that advances the state of aerospace certification.
              </p>
              <p>
                Our thought leadership extends beyond written content. We conduct workshops, host
                webinars, and provide training programs that help the broader aerospace community
                elevate their certification practices. When our clients succeed, the entire industry
                benefits from safer, more reliable aircraft systems.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 md:py-24 bg-primary-500 text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">
            Stay Updated with Industry Insights
          </h2>
        </div>
      </section>
    </div>
  );
}