import { CheckCircle2 } from 'lucide-react';

const phases = [
  {
    phase: 'Planning',
    duration: '4-6 weeks before',
    activities: [
      'Venue selection and booking',
      'Programme design and refinement',
      'Facilitator and resource coordination',
      'Logistics planning and risk assessment',
    ],
  },
  {
    phase: 'Preparation',
    duration: '2-4 weeks before',
    activities: [
      'Participant communication and briefing',
      'Dietary and accessibility requirements',
      'Materials preparation and distribution',
      'Final venue and supplier confirmation',
    ],
  },
  {
    phase: 'Delivery',
    duration: '2 days',
    activities: [
      'On-site coordination and setup',
      'Programme facilitation and support',
      'Real-time adaptation as needed',
      'Participant engagement monitoring',
    ],
  },
  {
    phase: 'Evaluation',
    duration: '1-2 weeks after',
    activities: [
      'Feedback analysis and reporting',
      'Outcomes assessment against criteria',
      'Recommendations for follow-up',
      'Documentation and knowledge capture',
    ],
  },
];

export default function ProjectTimeline() {
  return (
    <section id="timeline" className="py-24 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">
            Project Planning & Timeline
          </h2>
          <div className="w-20 h-1 bg-gray-300 mx-auto mb-6"></div>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto">
            Structured approach with comprehensive contingency awareness
          </p>
        </div>

        <div className="relative">
          <div className="hidden md:block absolute left-1/2 transform -translate-x-px h-full w-0.5 bg-gray-300"></div>

          <div className="space-y-12">
            {phases.map((phase, index) => (
              <div
                key={index}
                className={`relative flex items-center ${
                  index % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'
                }`}
              >
                <div className={`w-full md:w-1/2 ${index % 2 === 0 ? 'md:pr-12' : 'md:pl-12'}`}>
                  <div className="bg-white rounded-xl p-8 shadow-sm border border-gray-200">
                    <div className="flex items-center justify-between mb-4">
                      <h3 className="text-2xl font-bold text-gray-900">{phase.phase}</h3>
                      <span className="text-sm font-medium text-gray-500 bg-gray-100 px-3 py-1 rounded">
                        {phase.duration}
                      </span>
                    </div>
                    <ul className="space-y-3">
                      {phase.activities.map((activity, actIndex) => (
                        <li key={actIndex} className="flex items-start space-x-3">
                          <CheckCircle2 className="text-gray-400 flex-shrink-0 mt-0.5" size={18} />
                          <span className="text-gray-600">{activity}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="hidden md:flex absolute left-1/2 transform -translate-x-1/2 w-8 h-8 bg-gray-900 rounded-full items-center justify-center border-4 border-gray-50 z-10">
                  <span className="text-white text-xs font-bold">{index + 1}</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-16 bg-gray-900 text-white rounded-xl p-8 text-center">
          <h3 className="text-xl font-bold mb-3">Contingency Awareness</h3>
          <p className="text-gray-300 leading-relaxed max-w-3xl mx-auto">
            All phases incorporate buffer time and alternative strategies to accommodate unforeseen challenges
            while maintaining programme quality and participant experience.
          </p>
        </div>
      </div>
    </section>
  );
}
