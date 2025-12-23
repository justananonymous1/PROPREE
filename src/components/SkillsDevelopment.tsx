import { Award, TrendingUp } from 'lucide-react';

const skillsDeveloped = [
  'Strategic problem-solving in complex organizational contexts',
  'Comprehensive time and resource management',
  'Inclusive planning that accommodates diverse participant needs',
  'Adaptability and contingency planning under constraints',
  'Stakeholder communication and expectation management',
  'Evidence-based programme design and evaluation',
];

const improvements = [
  'Agenda pacing to optimize engagement and avoid fatigue',
  'Techniques for engaging quieter participants effectively',
  'Deeper qualitative feedback collection methods',
  'Technical independence in audiovisual setup and troubleshooting',
  'Real-time facilitation adaptation based on group dynamics',
  'Post-retreat integration and follow-up strategies',
];

export default function SkillsDevelopment() {
  return (
    <section id="skills" className="py-24 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">
            Skills Developed & Areas for Improvement
          </h2>
          <div className="w-20 h-1 bg-gray-300 mx-auto"></div>
        </div>

        <div className="grid lg:grid-cols-2 gap-8">
          <div className="bg-white rounded-xl p-8 shadow-sm border border-gray-200">
            <div className="flex items-center space-x-3 mb-6">
              <div className="w-12 h-12 bg-gray-900 text-white rounded-lg flex items-center justify-center">
                <Award size={24} />
              </div>
              <h3 className="text-2xl font-bold text-gray-900">
                Skills Developed
              </h3>
            </div>
            <ul className="space-y-4">
              {skillsDeveloped.map((skill, index) => (
                <li key={index} className="flex items-start space-x-3">
                  <span className="text-gray-900 font-bold mt-1">✓</span>
                  <span className="text-gray-700 leading-relaxed">{skill}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="bg-white rounded-xl p-8 shadow-sm border border-gray-200">
            <div className="flex items-center space-x-3 mb-6">
              <div className="w-12 h-12 bg-gray-700 text-white rounded-lg flex items-center justify-center">
                <TrendingUp size={24} />
              </div>
              <h3 className="text-2xl font-bold text-gray-900">
                Areas for Improvement
              </h3>
            </div>
            <ul className="space-y-4">
              {improvements.map((improvement, index) => (
                <li key={index} className="flex items-start space-x-3">
                  <span className="text-gray-400 mt-1">→</span>
                  <span className="text-gray-700 leading-relaxed">{improvement}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-12 bg-gray-900 text-white rounded-xl p-8 lg:p-12 text-center">
          <h3 className="text-2xl font-bold mb-4">Continuous Development Commitment</h3>
          <p className="text-gray-300 text-lg leading-relaxed max-w-4xl mx-auto">
            Professional growth requires honest self-assessment and structured development planning.
            These identified skills and improvement areas inform targeted learning objectives and
            guide ongoing professional development activities.
          </p>
        </div>
      </div>
    </section>
  );
}
