import { TrendingDown, Users, AlertCircle } from 'lucide-react';

export default function ClientContext() {
  return (
    <section id="context" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">
            Eagle Corporation Problem Overview
          </h2>
          <div className="w-20 h-1 bg-gray-300 mx-auto"></div>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-6">
            <div>
              <h3 className="text-2xl font-semibold text-gray-900 mb-4">
                Eagle Corporation
              </h3>
              <p className="text-lg text-gray-600 leading-relaxed">
                Eagle Corporation operates as a fast-paced technology company in a highly competitive market.
                The organization has experienced rapid growth, driving innovation and market expansion.
              </p>
            </div>

            <div className="space-y-4">
              <h4 className="text-xl font-semibold text-gray-900">
                Core Challenges
              </h4>
              <div className="space-y-4">
                <div>
                  <p className="font-medium text-gray-900 mb-2">Persistent Decline in Holistic Employee Well-being</p>
                  <div className="space-y-2 ml-4">
                    <div className="flex items-start space-x-3">
                      <AlertCircle className="text-gray-400 flex-shrink-0 mt-0.5" size={16} />
                      <p className="text-sm text-gray-600">Deteriorating physical and mental health metrics among staff</p>
                    </div>
                    <div className="flex items-start space-x-3">
                      <AlertCircle className="text-gray-400 flex-shrink-0 mt-0.5" size={16} />
                      <p className="text-sm text-gray-600">Lack of effective mechanisms for sustained wellness support</p>
                    </div>
                  </div>
                </div>

                <div>
                  <p className="font-medium text-gray-900 mb-2">Escalating Workplace Stress & Burnout Risk</p>
                  <div className="space-y-2 ml-4">
                    <div className="flex items-start space-x-3">
                      <TrendingDown className="text-gray-400 flex-shrink-0 mt-0.5" size={16} />
                      <p className="text-sm text-gray-600">Chronic high-pressure environment leading to exhaustion</p>
                    </div>
                    <div className="flex items-start space-x-3">
                      <TrendingDown className="text-gray-400 flex-shrink-0 mt-0.5" size={16} />
                      <p className="text-sm text-gray-600">Inadequate stress management resources within current work structure</p>
                    </div>
                  </div>
                </div>

                <div>
                  <p className="font-medium text-gray-900 mb-2">Erosion of Team Cohesion & Communication</p>
                  <div className="space-y-2 ml-4">
                    <div className="flex items-start space-x-3">
                      <Users className="text-gray-400 flex-shrink-0 mt-0.5" size={16} />
                      <p className="text-sm text-gray-600">Fragmented collaboration and diminishing interpersonal trust</p>
                    </div>
                    <div className="flex items-start space-x-3">
                      <Users className="text-gray-400 flex-shrink-0 mt-0.5" size={16} />
                      <p className="text-sm text-gray-600">Reduced psychological safety for open dialogue and innovation</p>
                    </div>
                  </div>
                </div>

                <div>
                  <p className="font-medium text-gray-900 mb-2">Limitations of Conventional Workplace Solutions</p>
                  <div className="space-y-2 ml-4">
                    <div className="flex items-start space-x-3">
                      <AlertCircle className="text-gray-400 flex-shrink-0 mt-0.5" size={16} />
                      <p className="text-sm text-gray-600">Existing wellness initiatives failing to address root causes</p>
                    </div>
                    <div className="flex items-start space-x-3">
                      <AlertCircle className="text-gray-400 flex-shrink-0 mt-0.5" size={16} />
                      <p className="text-sm text-gray-600">Disconnected programs lacking immersive, transformative impact</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="pt-4">
              <p className="text-gray-600 leading-relaxed">
                Standard wellness offerings have failed to create lasting change. What's needed is a purposeful reset—an immersive retreat designed to directly counter burnout and rebuild team dynamics in a setting conducive to genuine recovery and growth.
              </p>
            </div>
          </div>

          <div className="bg-gray-50 rounded-xl p-8 space-y-6">
            <div className="text-center pb-4 border-b border-gray-200">
              <h4 className="text-lg font-semibold text-gray-900 mb-2">
                Impact Assessment
              </h4>
            </div>

            <div className="space-y-4">
              <div className="bg-white rounded-lg p-6">
                <div className="text-3xl font-bold text-gray-900 mb-1">72%</div>
                <div className="text-sm text-gray-600">Report declining mental health</div>
              </div>

              <div className="bg-white rounded-lg p-6">
                <div className="text-3xl font-bold text-gray-900 mb-1">68%</div>
                <div className="text-sm text-gray-600">Experience burnout symptoms</div>
              </div>

              <div className="bg-white rounded-lg p-6">
                <div className="text-3xl font-bold text-gray-900 mb-1">54%</div>
                <div className="text-sm text-gray-600">Note eroded team trust</div>
              </div>
            </div>

            <p className="text-xs text-gray-500 text-center pt-4">
              Based on Eagle Corporation internal surveys, Q4 2024
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
