import { BookOpen, Users, Wrench, FileText, CheckCircle } from 'lucide-react';

const goals = [
  {
    icon: BookOpen,
    title: 'Professional Education',
    goal: 'Complete short course in event or project management',
    timeline: 'Months 1-4',
    description: 'Formal qualification to strengthen theoretical foundation and industry best practices.',
  },
  {
    icon: Users,
    title: 'Facilitation Practice',
    goal: 'Facilitate multiple small workshops',
    timeline: 'Months 3-9',
    description: 'Hands-on experience developing facilitation skills and group dynamics management.',
  },
  {
    icon: Wrench,
    title: 'Technical Competency',
    goal: 'Learn basic audiovisual and technical setup',
    timeline: 'Months 4-8',
    description: 'Reduce dependency on external support and increase operational autonomy.',
  },
  {
    icon: FileText,
    title: 'Documentation Practice',
    goal: 'Maintain monthly CPD log',
    timeline: 'Ongoing',
    description: 'Systematic recording of learning activities, reflections, and skill development.',
  },
  {
    icon: CheckCircle,
    title: 'Peer Review',
    goal: 'Conduct end-of-year peer review',
    timeline: 'Month 12',
    description: 'External validation of progress and identification of further development needs.',
  },
];

export default function CPDGoals() {
  return (
    <section id="cpd" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">
            CPD Goals: Next 12 Months
          </h2>
          <div className="w-20 h-1 bg-gray-300 mx-auto mb-6"></div>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto">
            Structured professional development plan aligned with career progression objectives
          </p>
        </div>

        <div className="space-y-6">
          {goals.map((goal, index) => {
            const Icon = goal.icon;
            return (
              <div
                key={index}
                className="bg-gray-50 rounded-xl overflow-hidden border border-gray-200 hover:border-gray-300 transition-colors"
              >
                <div className="grid lg:grid-cols-4 divide-y lg:divide-y-0 lg:divide-x divide-gray-200">
                  <div className="p-6 flex items-center space-x-4">
                    <div className="flex-shrink-0">
                      <div className="w-14 h-14 bg-gray-900 text-white rounded-lg flex items-center justify-center">
                        <Icon size={28} />
                      </div>
                    </div>
                    <div>
                      <h3 className="text-lg font-semibold text-gray-900">
                        {goal.title}
                      </h3>
                      <p className="text-sm text-gray-500 mt-1">{goal.timeline}</p>
                    </div>
                  </div>

                  <div className="p-6 lg:col-span-2 bg-white">
                    <h4 className="text-sm font-semibold text-gray-700 mb-2">Objective</h4>
                    <p className="text-gray-900 font-medium">{goal.goal}</p>
                  </div>

                  <div className="p-6 bg-white">
                    <h4 className="text-sm font-semibold text-gray-700 mb-2">Rationale</h4>
                    <p className="text-gray-600 text-sm leading-relaxed">{goal.description}</p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        <div className="mt-12 grid md:grid-cols-3 gap-6">
          <div className="bg-gray-900 text-white rounded-xl p-6 text-center">
            <div className="text-4xl font-bold mb-2">5</div>
            <div className="text-gray-400">Core Objectives</div>
          </div>
          <div className="bg-gray-900 text-white rounded-xl p-6 text-center">
            <div className="text-4xl font-bold mb-2">12</div>
            <div className="text-gray-400">Month Timeline</div>
          </div>
          <div className="bg-gray-900 text-white rounded-xl p-6 text-center">
            <div className="text-4xl font-bold mb-2">100%</div>
            <div className="text-gray-400">Commitment Level</div>
          </div>
        </div>
      </div>
    </section>
  );
}
