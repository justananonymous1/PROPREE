import { useState } from 'react';
import { Briefcase, Target } from 'lucide-react';

interface TeamMember {
  id: number;
  name: string;
  role: string;
  responsibilities: string[];
  focus: string;
  specialty: string;
  image: string;
}

const teamMembers: TeamMember[] = [
  {
    id: 1,
    name: 'Bhone Myat Htut',
    role: 'Project Manager',
    responsibilities: [
      'Overall project oversight, timeline adherence, and milestone tracking',
      'Development and management of all presentation materials (PowerPoint)',
      'Scheduling, facilitating, and documenting all team and client meetings',
      'Resource coordination and quality assurance for all project deliverables',
    ],
    focus: 'Integrated Project Leadership & Fidelity',
    specialty: 'Complex event orchestration',
    image: '/images/BhoneMyatHtut.png',
  },
  {
    id: 2,
    name: 'Zay Yar Htet',
    role: 'Assistant Project Manager',
    responsibilities: [
      'Direct support to the Project Manager and acting lead in their absence',
      'Proactive identification and collaborative discussion of project challenges',
      'Development and presentation of practical, timely solutions to keep deliverables on track',
      'Continuous monitoring of progress against project objectives and timelines',
    ],
    focus: 'Operational Continuity & Proactive Resolution',
    specialty: 'Corporate wellness strategy',
    image: '/images/ZayYarHtet.png',
  },
  {
    id: 3,
    name: 'Bhone Pyae Htut',
    role: 'Document Manager',
    responsibilities: [
      'Primary writer and recorder for all project documentation, meeting minutes, and progress reports',
      'Systematically tracks project strengths, challenges, and milestones',
      'Provides structured support and drafts for team members\' individual evaluative reports (Activity 2 & 3)',
      'Authors and compiles the core group proposal pack (Activity 1)',
    ],
    focus: 'Narrative Development & Knowledge Synthesis',
    specialty: 'Residential event logistics',
    image: '/images/BhonePyaeHtut.png',
  },
  {
    id: 4,
    name: 'Hlaing Sit Khaing',
    role: 'Advisor',
    responsibilities: [
      'Provides strategic advice, critical questions, and expert insights to guide team decision-making',
      'Challenges assumptions and stimulates deeper analysis to uncover optimal solutions',
      'Acts as a sounding board for ideas, ensuring thorough vetting and innovative problem-solving',
    ],
    focus: 'Strategic Foresight & Critical Inquiry',
    specialty: 'Organizational psychology',
    image: '/images/HlaingSitKhaing.png',
  },
];

export default function TeamSelection() {
  const [selectedMember, setSelectedMember] = useState<number | null>(null);

  return (
    <section id="team" className="py-24 bg-gray-900 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold mb-4">
            Meet Our Team
          </h2>
          <div className="w-20 h-1 bg-gray-600 mx-auto mb-6"></div>
          <p className="text-lg text-gray-400 max-w-3xl mx-auto">
            Select a team member to view their expertise and contribution
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          {teamMembers.map((member) => (
            <button
              key={member.id}
              onClick={() => setSelectedMember(member.id)}
              className={`relative bg-gray-800 rounded-xl p-6 border-2 transition-all duration-300 text-left ${
                selectedMember === member.id
                  ? 'border-white shadow-xl scale-105'
                  : 'border-gray-700 hover:border-gray-600 hover:shadow-lg'
              }`}
            >
              <div className="flex flex-col items-center text-center space-y-4">
                <img
                  src={member.image}
                  alt={member.name}
                  className={`w-20 h-20 rounded-full object-cover border-2 transition-colors ${
                    selectedMember === member.id
                      ? 'border-white'
                      : 'border-gray-700'
                  }`}
                />
                <div>
                  <h3 className="text-lg font-bold mb-1">{member.name}</h3>
                  <p className="text-sm text-gray-400">{member.role}</p>
                </div>
              </div>
              {selectedMember === member.id && (
                <div className="absolute top-2 right-2">
                  <div className="w-3 h-3 bg-white rounded-full animate-pulse"></div>
                </div>
              )}
            </button>
          ))}
        </div>

        {selectedMember !== null && (
          <div className="bg-gray-800 rounded-xl p-8 lg:p-12 border-2 border-white animate-fade-in">
            {teamMembers
              .filter((member) => member.id === selectedMember)
              .map((member) => (
                <div key={member.id} className="grid lg:grid-cols-3 gap-8">
                  <div className="lg:col-span-1 flex flex-col items-center text-center space-y-4">
                    <img
                      src={member.image}
                      alt={member.name}
                      className="w-32 h-32 rounded-full object-cover border-4 border-white"
                    />
                    <div>
                      <h3 className="text-2xl font-bold mb-2">{member.name}</h3>
                      <p className="text-gray-400 mb-4">{member.role}</p>
                      <div className="inline-flex items-center px-4 py-2 bg-gray-700 rounded-lg text-sm">
                        {member.specialty}
                      </div>
                    </div>
                  </div>

                  <div className="lg:col-span-2 space-y-6">
                    <div>
                      <div className="flex items-center space-x-2 mb-4">
                        <Briefcase size={20} className="text-gray-400" />
                        <h4 className="text-lg font-semibold">Key Responsibilities</h4>
                      </div>
                      <ul className="space-y-2">
                        {member.responsibilities.map((responsibility, index) => (
                          <li key={index} className="flex items-start space-x-3">
                            <span className="text-gray-500 mt-1.5">•</span>
                            <span className="text-gray-300">{responsibility}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div>
                      <div className="flex items-center space-x-2 mb-4">
                        <Target size={20} className="text-gray-400" />
                        <h4 className="text-lg font-semibold">Contribution Focus</h4>
                      </div>
                      <p className="text-gray-300 leading-relaxed">
                        {member.focus}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
          </div>
        )}

        {selectedMember === null && (
          <div className="text-center py-12 text-gray-500">
            Select a team member above to view their detailed profile
          </div>
        )}
      </div>
    </section>
  );
}
