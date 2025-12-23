import { Calendar, Sun, Moon } from 'lucide-react';

export default function ProgrammeOverview() {
  return (
    <section id="programme" className="py-24 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">
            Two-Day Programme Overview
          </h2>
          <div className="w-20 h-1 bg-gray-300 mx-auto"></div>
        </div>

        <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">
          <div className="bg-white rounded-xl shadow-sm overflow-hidden">
            <div className="bg-gradient-to-br from-gray-800 to-gray-900 text-white px-8 py-6">
              <div className="flex items-center space-x-3 mb-2">
                <Sun size={28} />
                <h3 className="text-2xl font-bold">Day 1</h3>
              </div>
              <p className="text-gray-300">Foundation & Connection</p>
            </div>
            <div className="p-8 space-y-4">
              <div>
                <h4 className="font-semibold text-gray-900 mb-2">Primary Focus</h4>
                <ul className="space-y-2 text-gray-600">
                  <li className="flex items-start space-x-2">
                    <Calendar className="flex-shrink-0 mt-1" size={16} />
                    <span>Decompression from workplace stress</span>
                  </li>
                  <li className="flex items-start space-x-2">
                    <Calendar className="flex-shrink-0 mt-1" size={16} />
                    <span>Building trust and psychological safety</span>
                  </li>
                  <li className="flex items-start space-x-2">
                    <Calendar className="flex-shrink-0 mt-1" size={16} />
                    <span>Leadership development workshops</span>
                  </li>
                  <li className="flex items-start space-x-2">
                    <Calendar className="flex-shrink-0 mt-1" size={16} />
                    <span>Understanding team dynamics</span>
                  </li>
                </ul>
              </div>
              <div className="pt-4 border-t border-gray-200">
                <p className="text-sm text-gray-500">
                  Establishing foundations for deeper engagement and collaborative problem-solving
                </p>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-xl shadow-sm overflow-hidden">
            <div className="bg-gradient-to-br from-gray-700 to-gray-800 text-white px-8 py-6">
              <div className="flex items-center space-x-3 mb-2">
                <Moon size={28} />
                <h3 className="text-2xl font-bold">Day 2</h3>
              </div>
              <p className="text-gray-300">Application & Integration</p>
            </div>
            <div className="p-8 space-y-4">
              <div>
                <h4 className="font-semibold text-gray-900 mb-2">Primary Focus</h4>
                <ul className="space-y-2 text-gray-600">
                  <li className="flex items-start space-x-2">
                    <Calendar className="flex-shrink-0 mt-1" size={16} />
                    <span>Communication skills development</span>
                  </li>
                  <li className="flex items-start space-x-2">
                    <Calendar className="flex-shrink-0 mt-1" size={16} />
                    <span>Practical collaboration exercises</span>
                  </li>
                  <li className="flex items-start space-x-2">
                    <Calendar className="flex-shrink-0 mt-1" size={16} />
                    <span>Action planning for sustained change</span>
                  </li>
                  <li className="flex items-start space-x-2">
                    <Calendar className="flex-shrink-0 mt-1" size={16} />
                    <span>Commitment to ongoing development</span>
                  </li>
                </ul>
              </div>
              <div className="pt-4 border-t border-gray-200">
                <p className="text-sm text-gray-500">
                  Translating insights into actionable strategies for workplace implementation
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
