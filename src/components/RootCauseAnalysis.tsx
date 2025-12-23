import { Zap, Clock, MessageSquare, Battery, Network } from 'lucide-react';

const causes = [
  {
    icon: Zap,
    title: 'Unrelenting Pace & Pressure',
    description: 'Sustained high-intensity operational demands create chronic stress without adequate recovery windows, driving both physical and mental health deterioration.',
  },
  {
    icon: Battery,
    title: 'Absence of Restorative Space',
    description: 'Continuous work cycles leave insufficient time for meaningful recovery and self-care, exhausting psychological and physiological reserves.',
  },
  {
    icon: MessageSquare,
    title: 'Fragmented Communication',
    description: 'Disconnected information flows and siloed departments create misunderstandings, eroding trust and psychological safety within teams.',
  },
  {
    icon: Network,
    title: 'Weakened Relational Bonds',
    description: 'Limited genuine connection opportunities result in superficial interactions, reducing the interpersonal foundation needed for collaboration and support.',
  },
  {
    icon: Clock,
    title: 'Disconnected Support Systems',
    description: 'Existing wellness programs operate in isolation from daily work realities, failing to create systemic change or sustainable behavioral shifts.',
  },
];

export default function RootCauseAnalysis() {
  return (
    <section id="analysis" className="py-24 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">
            Root Cause Analysis
          </h2>
          <div className="w-20 h-1 bg-gray-300 mx-auto mb-6"></div>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto">
            Understanding the interconnected factors driving burnout, health decline, and eroded team dynamics at Eagle Corporation
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {causes.map((cause, index) => {
            const Icon = cause.icon;
            return (
              <div
                key={index}
                className="bg-white rounded-lg p-6 shadow-sm hover:shadow-md transition-shadow duration-200"
              >
                <div className="flex items-start space-x-4">
                  <div className="flex-shrink-0">
                    <div className="w-12 h-12 bg-gray-100 rounded-lg flex items-center justify-center">
                      <Icon className="text-gray-700" size={24} />
                    </div>
                  </div>
                  <div className="flex-1 min-w-0">
                    <h3 className="text-lg font-semibold text-gray-900 mb-2">
                      {cause.title}
                    </h3>
                    <p className="text-gray-600 text-sm leading-relaxed">
                      {cause.description}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}

          <div className="bg-white rounded-lg p-6 shadow-sm hover:shadow-md transition-shadow duration-200 md:col-span-2 lg:col-span-1 flex flex-col justify-center">
            <h3 className="text-lg font-semibold text-gray-900 mb-3">The Interconnected Cycle</h3>
            <p className="text-gray-600 text-sm leading-relaxed">
              These factors create a reinforcing cycle: unrelenting pressure depletes well-being, weakened individuals struggle to communicate effectively, fractured relationships reduce support capacity, and disconnected systems fail to interrupt the cycle. Breaking this pattern requires simultaneous intervention across all dimensions.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
