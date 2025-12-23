import { Plus, Minus, Sparkles, AlertTriangle } from 'lucide-react';

const swotItems = [
  {
    category: 'Strengths',
    icon: Plus,
    color: 'bg-gray-900',
    items: [
      'Quiet, distraction-free environment',
      'Natural surroundings promote restoration',
      'Complete focus without workplace interruptions',
      'Residential format enables deep immersion',
    ],
  },
  {
    category: 'Opportunities',
    icon: Sparkles,
    color: 'bg-gray-700',
    items: [
      'Culture reset through shared experience',
      'Deep engagement with programme content',
      'Relationship building in informal settings',
      'Long-term behavioural change foundations',
    ],
  },
  {
    category: 'Weaknesses',
    icon: Minus,
    color: 'bg-gray-500',
    items: [
      'Weather-dependent outdoor activities',
      'Travel time reduces available programme hours',
      'Accommodation variability impacts comfort',
      'Limited access to standard office resources',
    ],
  },
  {
    category: 'Threats',
    icon: AlertTriangle,
    color: 'bg-gray-400',
    items: [
      'Logistical complexity increases risk',
      'Time constraints limit schedule flexibility',
      'Participant availability may vary',
      'Cost considerations relative to outcomes',
    ],
  },
];

export default function Venue() {
  return (
    <section id="venue" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">
            Venue Overview & Strategic Justification
          </h2>
          <div className="w-20 h-1 bg-gray-300 mx-auto mb-6"></div>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto">
            A residential, nature-based retreat environment selected for optimal participant outcomes
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-6 mb-12">
          {swotItems.map((section, index) => {
            const Icon = section.icon;
            return (
              <div
                key={index}
                className="bg-gray-50 rounded-xl overflow-hidden border border-gray-200"
              >
                <div className={`${section.color} text-white px-6 py-4 flex items-center space-x-3`}>
                  <Icon size={24} />
                  <h3 className="text-xl font-semibold">{section.category}</h3>
                </div>
                <div className="p-6">
                  <ul className="space-y-3">
                    {section.items.map((item, itemIndex) => (
                      <li key={itemIndex} className="flex items-start space-x-2">
                        <span className="text-gray-400 mt-1.5">•</span>
                        <span className="text-gray-700">{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            );
          })}
        </div>

        <div className="bg-gray-900 text-white rounded-xl p-8 lg:p-12 text-center">
          <h3 className="text-2xl font-bold mb-4">Strategic Assessment</h3>
          <p className="text-gray-300 text-lg leading-relaxed max-w-3xl mx-auto">
            The residential nature-based format presents optimal conditions for achieving retreat objectives.
            Strengths and opportunities significantly outweigh weaknesses and threats, which can be effectively
            mitigated through comprehensive planning and contingency protocols.
          </p>
        </div>
      </div>
    </section>
  );
}
