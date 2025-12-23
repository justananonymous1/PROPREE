import { Target, TrendingUp, Users, Building2, CheckCircle } from 'lucide-react';

const objectives = [
  {
    icon: Target,
    title: 'Promote Physical and Mental Well-being',
    description: 'Provide structured activities and environments that support holistic health restoration.',
  },
  {
    icon: TrendingUp,
    title: 'Rejuvenate Employees',
    description: 'Create space for genuine rest, reflection, and recovery away from operational pressures.',
  },
  {
    icon: Users,
    title: 'Improve Communication and Trust',
    description: 'Strengthen interpersonal connections and build psychological safety across teams.',
  },
  {
    icon: Building2,
    title: 'Support Sustainable Workplace Culture',
    description: 'Establish foundations for long-term organizational resilience and employee engagement.',
  },
];

const successCriteria = [
  'Participant satisfaction ratings above 85%',
  'Engagement levels maintained throughout programme',
  'Qualitative feedback demonstrating value perception',
  'Observable improvement in team collaboration post-retreat',
  'Commitment to action plans and follow-through',
];

export default function Objectives() {
  return (
    <section id="objectives" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">
            Retreat Objectives & Success Criteria
          </h2>
          <div className="w-20 h-1 bg-gray-300 mx-auto"></div>
        </div>

        <div className="grid lg:grid-cols-2 gap-8 mb-16">
          {objectives.map((objective, index) => {
            const Icon = objective.icon;
            return (
              <div
                key={index}
                className="flex items-start space-x-4 p-6 rounded-lg border border-gray-200 hover:border-gray-300 transition-colors"
              >
                <div className="flex-shrink-0">
                  <div className="w-14 h-14 bg-gray-900 text-white rounded-lg flex items-center justify-center">
                    <Icon size={28} />
                  </div>
                </div>
                <div>
                  <h3 className="text-xl font-semibold text-gray-900 mb-2">
                    {objective.title}
                  </h3>
                  <p className="text-gray-600 leading-relaxed">
                    {objective.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>

        <div className="bg-gray-50 rounded-xl p-8 lg:p-12">
          <h3 className="text-2xl font-bold text-gray-900 mb-8 text-center">
            Success Criteria
          </h3>
          <div className="grid md:grid-cols-2 gap-4 max-w-4xl mx-auto">
            {successCriteria.map((criterion, index) => (
              <div key={index} className="flex items-start space-x-3">
                <CheckCircle className="text-gray-700 flex-shrink-0 mt-0.5" size={20} />
                <p className="text-gray-700 leading-relaxed">
                  {criterion}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
