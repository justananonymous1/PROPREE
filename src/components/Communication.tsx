import { MessageCircle, Users, Zap, Shield, TrendingUp } from 'lucide-react';

const benefits = [
  {
    icon: MessageCircle,
    title: 'Clear Communication',
    description: 'Reduced misunderstandings and improved information flow across teams and departments.',
  },
  {
    icon: Users,
    title: 'Accountability and Coordination',
    description: 'Enhanced role clarity and seamless collaboration through transparent processes.',
  },
  {
    icon: Zap,
    title: 'Faster Decision-Making',
    description: 'Streamlined communication channels enable rapid response to challenges and opportunities.',
  },
  {
    icon: Shield,
    title: 'Reduced Risk and Errors',
    description: 'Comprehensive documentation and clear protocols minimize operational vulnerabilities.',
  },
  {
    icon: TrendingUp,
    title: 'Stronger Trust and Engagement',
    description: 'Open communication fosters psychological safety and organizational commitment.',
  },
];

export default function Communication() {
  return (
    <section id="communication" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">
            Communication & Collaboration Reflection
          </h2>
          <div className="w-20 h-1 bg-gray-300 mx-auto mb-6"></div>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto">
            The critical role of effective communication in organizational success
          </p>
        </div>

        <div className="mb-12 bg-gray-50 rounded-xl p-8 lg:p-12">
          <p className="text-lg text-gray-700 leading-relaxed text-center max-w-4xl mx-auto">
            Clear, consistent communication forms the foundation of high-performing organizations.
            Throughout this project, strategic communication has enabled effective stakeholder alignment,
            risk management, and collaborative problem-solving. These principles directly inform the
            retreat programme design, which prioritizes communication skill development as a core objective.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {benefits.slice(0, 3).map((benefit, index) => {
            const Icon = benefit.icon;
            return (
              <div
                key={index}
                className="bg-white border border-gray-200 rounded-xl p-6 hover:shadow-md transition-shadow"
              >
                <div className="flex items-start space-x-4">
                  <div className="flex-shrink-0">
                    <div className="w-12 h-12 bg-gray-900 text-white rounded-lg flex items-center justify-center">
                      <Icon size={24} />
                    </div>
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-gray-900 mb-2">
                      {benefit.title}
                    </h3>
                    <p className="text-gray-600 text-sm leading-relaxed">
                      {benefit.description}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        <div className="grid md:grid-cols-2 gap-6 mt-6">
          {benefits.slice(3).map((benefit, index) => {
            const Icon = benefit.icon;
            return (
              <div
                key={index}
                className="bg-white border border-gray-200 rounded-xl p-6 hover:shadow-md transition-shadow"
              >
                <div className="flex items-start space-x-4">
                  <div className="flex-shrink-0">
                    <div className="w-12 h-12 bg-gray-900 text-white rounded-lg flex items-center justify-center">
                      <Icon size={24} />
                    </div>
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-gray-900 mb-2">
                      {benefit.title}
                    </h3>
                    <p className="text-gray-600 text-sm leading-relaxed">
                      {benefit.description}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
