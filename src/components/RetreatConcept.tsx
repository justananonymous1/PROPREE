import { Leaf, Lightbulb, Link } from 'lucide-react';

export default function RetreatConcept() {
  return (
    <section id="concept" className="py-24 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">
            Retreat Concept & Theme
          </h2>
          <div className="w-20 h-1 bg-gray-300 mx-auto"></div>
        </div>

        <div className="max-w-4xl mx-auto">
          <div className="bg-gradient-to-br from-gray-800 to-gray-900 rounded-2xl p-12 text-white mb-12 text-center">
            <h3 className="text-3xl font-bold mb-6">
              Restore. Reflect. Reconnect.
            </h3>
            <p className="text-xl text-gray-300 leading-relaxed">
              A structured wellness experience designed to create space for genuine recovery,
              meaningful reflection, and authentic team connection.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            <div className="bg-white rounded-lg p-8 text-center shadow-sm">
              <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Leaf className="text-gray-700" size={32} />
              </div>
              <h4 className="text-lg font-semibold text-gray-900 mb-3">
                Nature Immersion
              </h4>
              <p className="text-gray-600">
                Residential setting away from urban environments to facilitate mental decompression and presence.
              </p>
            </div>

            <div className="bg-white rounded-lg p-8 text-center shadow-sm">
              <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Lightbulb className="text-gray-700" size={32} />
              </div>
              <h4 className="text-lg font-semibold text-gray-900 mb-3">
                Structured Wellness
              </h4>
              <p className="text-gray-600">
                Evidence-based activities combining physical movement, mindfulness, and strategic team development.
              </p>
            </div>

            <div className="bg-white rounded-lg p-8 text-center shadow-sm">
              <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Link className="text-gray-700" size={32} />
              </div>
              <h4 className="text-lg font-semibold text-gray-900 mb-3">
                Intentional Teamwork
              </h4>
              <p className="text-gray-600">
                Carefully designed interactions to rebuild trust, improve communication, and strengthen collaboration.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
