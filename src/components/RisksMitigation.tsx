import { AlertTriangle, Shield } from 'lucide-react';

const risks = [
  {
    risk: 'Weather Dependency',
    impact: 'Outdoor activities may be compromised by adverse conditions',
    mitigation: 'Indoor alternative activities prepared for all outdoor sessions. Venue selected for covered spaces and flexible room configurations.',
  },
  {
    risk: 'Dietary Requirements',
    impact: 'Participant health and satisfaction affected by inadequate catering',
    mitigation: 'Advanced dietary requirement collection. Coordination with venue catering team. Multiple menu options and allergen protocols.',
  },
  {
    risk: 'Tight Scheduling',
    impact: 'Insufficient time for activities or transitions reduces programme effectiveness',
    mitigation: 'Resource checklists and setup protocols. Buffer time between sessions. Prioritized activity sequencing with optional elements.',
  },
  {
    risk: 'Variable Engagement',
    impact: 'Participants with different comfort levels may not engage equally',
    mitigation: 'Inclusive activity design accommodating different participation styles. Multiple engagement formats. Facilitator training in adaptive approaches.',
  },
  {
    risk: 'Short Feedback Window',
    impact: 'Limited time for comprehensive evaluation and reflection',
    mitigation: 'Mixed feedback collection methods throughout retreat. Digital tools for efficient data gathering. Post-retreat follow-up surveys.',
  },
];

export default function RisksMitigation() {
  return (
    <section id="risks" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">
            Risks & Mitigation Strategies
          </h2>
          <div className="w-20 h-1 bg-gray-300 mx-auto mb-6"></div>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto">
            Comprehensive risk assessment with proactive mitigation approaches
          </p>
        </div>

        <div className="space-y-6">
          {risks.map((item, index) => (
            <div
              key={index}
              className="bg-gray-50 rounded-xl overflow-hidden border border-gray-200 hover:border-gray-300 transition-colors"
            >
              <div className="grid md:grid-cols-2 divide-y md:divide-y-0 md:divide-x divide-gray-200">
                <div className="p-6">
                  <div className="flex items-start space-x-3 mb-3">
                    <AlertTriangle className="text-gray-700 flex-shrink-0 mt-1" size={20} />
                    <div>
                      <h3 className="text-lg font-semibold text-gray-900 mb-2">
                        {item.risk}
                      </h3>
                      <p className="text-gray-600 text-sm">
                        {item.impact}
                      </p>
                    </div>
                  </div>
                </div>

                <div className="p-6 bg-white">
                  <div className="flex items-start space-x-3">
                    <Shield className="text-gray-700 flex-shrink-0 mt-1" size={20} />
                    <div>
                      <h4 className="text-sm font-semibold text-gray-700 mb-2">
                        Mitigation Strategy
                      </h4>
                      <p className="text-gray-600 text-sm leading-relaxed">
                        {item.mitigation}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-12 bg-gray-900 text-white rounded-xl p-8 text-center">
          <h3 className="text-xl font-bold mb-3">Risk Management Approach</h3>
          <p className="text-gray-300 leading-relaxed max-w-3xl mx-auto">
            All identified risks have been assessed for likelihood and impact. Mitigation strategies are
            integrated into planning and delivery processes to minimize disruption and ensure programme success.
          </p>
        </div>
      </div>
    </section>
  );
}
