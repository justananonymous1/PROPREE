import { Heart, Users, TrendingUp, Lightbulb } from 'lucide-react';

const outcomes = [
  {
    icon: Heart,
    title: 'Reduced Stress and Improved Well-being',
    description: 'Measurable decrease in stress indicators. Enhanced physical and mental health awareness. Sustainable self-care strategies.',
    metrics: ['Participant satisfaction scores', 'Self-reported stress levels', 'Wellness practice adoption'],
  },
  {
    icon: Users,
    title: 'Stronger Teamwork and Communication',
    description: 'Improved interpersonal trust and psychological safety. Enhanced communication effectiveness. Reduced team friction.',
    metrics: ['Team cohesion ratings', 'Communication quality feedback', 'Cross-departmental collaboration'],
  },
  {
    icon: TrendingUp,
    title: 'Higher Morale and Motivation',
    description: 'Increased job satisfaction and organizational commitment. Renewed sense of purpose. Positive workplace culture indicators.',
    metrics: ['Employee engagement scores', 'Retention intentions', 'Cultural sentiment analysis'],
  },
  {
    icon: Lightbulb,
    title: 'Improved Productivity and Problem-Solving',
    description: 'Enhanced cognitive performance and decision-making. Better resource utilization. Innovative approach adoption.',
    metrics: ['Project completion rates', 'Decision cycle times', 'Innovation initiatives'],
  },
];

export default function ExpectedOutcomes() {
  return (
    <section id="outcomes" className="py-24 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">
            Expected Outcomes & Impact
          </h2>
          <div className="w-20 h-1 bg-gray-300 mx-auto mb-6"></div>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto">
            Anticipated benefits aligned with organizational objectives
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {outcomes.map((outcome, index) => {
            const Icon = outcome.icon;
            return (
              <div
                key={index}
                className="bg-white rounded-xl p-8 shadow-sm border border-gray-200 hover:shadow-md transition-shadow"
              >
                <div className="flex items-start space-x-4 mb-6">
                  <div className="flex-shrink-0">
                    <div className="w-14 h-14 bg-gray-900 text-white rounded-lg flex items-center justify-center">
                      <Icon size={28} />
                    </div>
                  </div>
                  <div className="flex-1 min-w-0">
                    <h3 className="text-xl font-semibold text-gray-900 mb-3">
                      {outcome.title}
                    </h3>
                    <p className="text-gray-600 leading-relaxed">
                      {outcome.description}
                    </p>
                  </div>
                </div>

                <div className="pt-6 border-t border-gray-200">
                  <h4 className="text-sm font-semibold text-gray-700 mb-3">
                    Measurement Indicators
                  </h4>
                  <ul className="space-y-2">
                    {outcome.metrics.map((metric, metricIndex) => (
                      <li key={metricIndex} className="flex items-start space-x-2 text-sm text-gray-600">
                        <span className="text-gray-400 mt-0.5">•</span>
                        <span>{metric}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            );
          })}
        </div>

        <div className="mt-12 bg-gradient-to-br from-gray-800 to-gray-900 text-white rounded-xl p-8 lg:p-12 text-center">
          <h3 className="text-2xl font-bold mb-4">Long-Term Impact</h3>
          <p className="text-gray-300 text-lg leading-relaxed max-w-4xl mx-auto">
            These outcomes create a foundation for sustained organizational improvement. When employees
            experience genuine well-being and strong team dynamics, performance improvements naturally follow.
            The retreat serves as a catalyst for cultural transformation that extends far beyond the two-day programme.
          </p>
        </div>
      </div>
    </section>
  );
}
