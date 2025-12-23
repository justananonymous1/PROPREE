import { CheckCircle, ArrowRight, Mail, Phone } from 'lucide-react';

const keyPoints = [
  'Comprehensive two-day programme addressing identified organizational challenges',
  'Evidence-based approach combining wellness, leadership, and team development',
  'Experienced team with complementary expertise and proven track record',
  'Robust risk management and contingency planning',
  'Clear success criteria and measurement framework',
  'Alignment with Eagle Corporation strategic objectives',
];

export default function Conclusion() {
  return (
    <section id="conclusion" className="py-24 bg-gradient-to-br from-gray-800 to-gray-900 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold mb-4">
            Conclusion & Next Steps
          </h2>
          <div className="w-20 h-1 bg-gray-600 mx-auto"></div>
        </div>

        <div className="max-w-4xl mx-auto">
          <div className="bg-gray-800 rounded-xl p-8 lg:p-12 mb-12 border border-gray-700">
            <h3 className="text-2xl font-bold mb-6 text-center">Proposal Summary</h3>
            <p className="text-gray-300 text-lg leading-relaxed mb-8 text-center">
              This Health and Wellness Retreat represents a strategic investment in Eagle Corporation's
              most valuable asset: its people. The programme directly addresses identified challenges through
              a structured, evidence-based approach designed to deliver measurable improvements in employee
              well-being, team cohesion, and organizational performance.
            </p>

            <div className="space-y-3">
              {keyPoints.map((point, index) => (
                <div key={index} className="flex items-start space-x-3">
                  <CheckCircle className="text-white flex-shrink-0 mt-1" size={20} />
                  <p className="text-gray-300">{point}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-white text-gray-900 rounded-xl p-8 lg:p-12 mb-12">
            <h3 className="text-2xl font-bold mb-6 text-center">Strategic Value</h3>
            <p className="text-gray-700 text-lg leading-relaxed text-center">
              Beyond immediate outcomes, this retreat establishes foundations for sustained cultural
              transformation. By creating space for genuine restoration, meaningful connection, and
              strategic skill development, Eagle Corporation invests in long-term organizational resilience
              and competitive advantage.
            </p>
          </div>

          <div className="bg-gradient-to-br from-white to-gray-50 rounded-xl p-8 lg:p-16 text-center border border-gray-200 shadow-sm">
            <h3 className="text-5xl lg:text-6xl font-bold text-gray-900 mb-6">
              Thanks for listening
            </h3>
            <p className="text-xl lg:text-2xl font-light text-gray-600 mb-12">
              Any questions?
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-12">
              <a
                href="mailto:contact@wedoconferences.com"
                className="inline-flex items-center px-8 py-3 bg-gray-900 text-white font-medium rounded-lg hover:bg-gray-800 transition-all duration-300 hover:shadow-lg"
              >
                <Mail size={20} className="mr-2" />
                Email Us
              </a>
              <a
                href="tel:+441234567890"
                className="inline-flex items-center px-8 py-3 border-2 border-gray-900 text-gray-900 font-medium rounded-lg hover:bg-gray-50 transition-all duration-300"
              >
                <Phone size={20} className="mr-2" />
                Call Us
              </a>
            </div>

            <div className="pt-8 border-t border-gray-200">
              <div className="flex items-center justify-center space-x-3 text-gray-600">
                <span className="font-medium">Intelligent Stupid</span>
                <ArrowRight size={20} />
                <span className="font-medium">Creating Impact Through Connection</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
